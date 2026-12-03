/**
 * I/O Tower — website enquiry handler (Google Apps Script web app).
 *
 * Receives enquiries from the Next.js API route (/api/enquiry), appends each one to a
 * Google Sheet and emails the sales team. Setup steps: see README.md in the project root.
 *
 * Script properties (Project Settings → Script properties):
 *   SHARED_SECRET  required  Long random string. Must equal GOOGLE_SCRIPT_SECRET in the website's env.
 *   NOTIFY_EMAILS  required  Comma-separated recipients, e.g. "sales@example.com, manager@example.com".
 *   SHEET_ID       optional  Spreadsheet ID. Only needed if this script is NOT bound to the sheet.
 *   SHEET_NAME     optional  Tab name. Defaults to "Enquiries".
 */

var DEFAULT_SHEET_NAME = 'Enquiries';
var TIMEZONE = 'Asia/Kolkata';
var HEADERS = [
  'Submitted at (IST)',
  'Name',
  'Mobile',
  'Email',
  'Interest',
  'Consent',
  'Source page',
  'User agent',
];

/** Web app entry point for enquiries. */
function doPost(e) {
  try {
    var props = PropertiesService.getScriptProperties();
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    var expectedSecret = props.getProperty('SHARED_SECRET');
    if (!expectedSecret || data.secret !== expectedSecret) {
      return json_({ ok: false, error: 'Unauthorized' });
    }

    var enquiry = {
      name: clean_(data.name, 100),
      mobile: clean_(data.mobile, 20),
      email: clean_(data.email, 255),
      interest: clean_(data.interest, 50),
      consent: clean_(data.consent, 10),
      sourcePage: clean_(data.sourcePage, 500),
      userAgent: clean_(data.userAgent, 500),
      submittedAt: Utilities.formatDate(new Date(), TIMEZONE, 'dd MMM yyyy, HH:mm:ss'),
    };
    if (!enquiry.name || !enquiry.mobile) {
      return json_({ ok: false, error: 'Missing name or mobile' });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      appendEnquiry_(enquiry);
    } finally {
      lock.releaseLock();
    }

    // The row is saved first, so a mail failure never loses an enquiry.
    try {
      sendNotification_(enquiry);
    } catch (mailError) {
      console.error('Notification email failed: ' + mailError);
    }

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Server error' });
  }
}

/** Health check: open the web app URL in a browser to confirm the deployment. */
function doGet() {
  return json_({ ok: true, service: 'io-tower-enquiry' });
}

/**
 * Run once from the editor (select "setup" → Run). It grants permissions,
 * creates the sheet tab with headers and sends a test email.
 */
function setup() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SHARED_SECRET')) throw new Error('Add the SHARED_SECRET script property first.');
  if (!getRecipients_().length) throw new Error('Add the NOTIFY_EMAILS script property first.');
  getSheet_();
  MailApp.sendEmail({
    to: getRecipients_().join(','),
    subject: 'I/O Tower enquiry form is connected',
    body: 'Website enquiries will be saved to the "' + getSheetName_() + '" sheet and emailed to this address.',
    name: 'I/O Tower Website',
  });
  console.log('Setup complete. Remaining daily email quota: ' + MailApp.getRemainingDailyQuota());
}

function appendEnquiry_(enquiry) {
  var sheet = getSheet_();
  sheet.appendRow([
    enquiry.submittedAt,
    asText_(enquiry.name),
    asText_(enquiry.mobile),
    asText_(enquiry.email),
    asText_(enquiry.interest),
    asText_(enquiry.consent),
    asText_(enquiry.sourcePage),
    asText_(enquiry.userAgent),
  ]);
}

function sendNotification_(enquiry) {
  var recipients = getRecipients_();
  if (!recipients.length) throw new Error('NOTIFY_EMAILS script property is empty');

  var rows = [
    ['Name', enquiry.name],
    ['Mobile', enquiry.mobile],
    ['Email', enquiry.email || '—'],
    ['Interest', enquiry.interest],
    ['Consent to contact', enquiry.consent],
    ['Submitted', enquiry.submittedAt + ' IST'],
    ['Page', enquiry.sourcePage || '—'],
  ];

  var htmlRows = rows
    .map(function (r) {
      return (
        '<tr><td style="padding:8px 16px 8px 0;color:#6b7280;white-space:nowrap;vertical-align:top">' +
        escapeHtml_(r[0]) +
        '</td><td style="padding:8px 0;color:#111827">' +
        escapeHtml_(r[1]) +
        '</td></tr>'
      );
    })
    .join('');

  var phoneDigits = enquiry.mobile.replace(/[^\d+]/g, '');
  var htmlBody =
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;max-width:560px">' +
    '<h2 style="margin:0 0 4px;font-size:18px;color:#111827">New I/O Tower enquiry</h2>' +
    '<p style="margin:0 0 16px;color:#6b7280">' + escapeHtml_(enquiry.interest) + ' · via website</p>' +
    '<table style="border-collapse:collapse">' + htmlRows + '</table>' +
    '<p style="margin:20px 0 0"><a href="tel:' + escapeHtml_(phoneDigits) + '" style="color:#b7791f">Call ' +
    escapeHtml_(enquiry.mobile) + '</a></p>' +
    '</div>';

  var textBody = rows
    .map(function (r) {
      return r[0] + ': ' + r[1];
    })
    .join('\n');

  var message = {
    to: recipients.join(','),
    subject: 'New I/O Tower enquiry: ' + enquiry.interest + ' — ' + enquiry.name,
    body: textBody,
    htmlBody: htmlBody,
    name: 'I/O Tower Website',
  };
  if (enquiry.email) message.replyTo = enquiry.email;
  MailApp.sendEmail(message);
}

function getSheet_() {
  var props = PropertiesService.getScriptProperties();
  var sheetId = props.getProperty('SHEET_ID');
  var spreadsheet = sheetId ? SpreadsheetApp.openById(sheetId) : SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('No spreadsheet: bind this script to a sheet or set the SHEET_ID property.');

  var name = getSheetName_();
  var sheet = spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getSheetName_() {
  return PropertiesService.getScriptProperties().getProperty('SHEET_NAME') || DEFAULT_SHEET_NAME;
}

function getRecipients_() {
  var raw = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAILS') || '';
  return raw
    .split(',')
    .map(function (s) {
      return s.trim();
    })
    .filter(String);
}

function clean_(value, maxLength) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/** Stops Sheets from treating input as a formula or number (e.g. "+91 ..." or "=HYPERLINK(...)"). */
function asText_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
