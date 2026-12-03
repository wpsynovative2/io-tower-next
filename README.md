# I/O Tower website

Marketing site for **I/O Tower** by Pranav Constructions (PCPL), Goregaon, Mumbai.
Built with Next.js 16 (App Router), Tailwind CSS v4 and a Google Apps Script backend for enquiries.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

`npm run build && npm start` runs the production build.

## Project layout

| Path | What it is |
| --- | --- |
| `app/page.tsx` | The one-page site, composed from sections |
| `app/globals.css` | Tailwind theme tokens + the site's custom styles (HUD, radar, scanner, films) |
| `app/api/enquiry/route.ts` | Validates enquiries and forwards them to Google Apps Script |
| `components/` | Sections and interactive pieces (header, hero, floor-plan viewer, radar, form …) |
| `lib/site.ts` | **All site copy, numbers, links and media paths.** Edit content here. |
| `lib/enquiry.ts` | Form validation shared by the browser and the API route |
| `public/images`, `public/videos`, `public/docs` | Renders, floor plans, the film and the brochure PDF |
| `google-apps-script/Code.gs` | The Apps Script that writes to Google Sheets and sends the email |

## Enquiry form setup (Google Sheet + email)

Flow: **form → `/api/enquiry` (validates) → Apps Script web app → new row in Google Sheet + email to sales.**
The Apps Script URL and secret stay on the server; they are never sent to the browser.

1. **Create the sheet.** Make a new Google Sheet (e.g. "I/O Tower Enquiries") with the account that should own the data.
2. **Add the script.** In the sheet: *Extensions → Apps Script*. Replace the contents of `Code.gs` with
   [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and save.
3. **Set script properties.** *Project Settings (gear icon) → Script properties → Add*:
   - `SHARED_SECRET`: a long random string (for example the output of `openssl rand -hex 32`)
   - `NOTIFY_EMAILS`: who receives enquiries, comma-separated
4. **Authorise.** Back in the editor, choose the `setup` function and click **Run**. Approve the permissions.
   It creates the `Enquiries` tab with headers and sends a test email.
5. **Deploy.** *Deploy → New deployment → Type: Web app*.
   Execute as **Me**, Who has access **Anyone**. Copy the **Web app URL** (ends in `/exec`).
6. **Configure the website** (`.env.local` locally, or your host's environment variables):
   ```
   GOOGLE_SCRIPT_URL=<the /exec URL>
   GOOGLE_SCRIPT_SECRET=<same value as SHARED_SECRET>
   NEXT_PUBLIC_SITE_URL=https://<your-domain>
   ```
   Restart / redeploy the site after changing env vars.

**Updating the script later:** *Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy*.
This keeps the same URL. Creating a *new* deployment instead gives a new URL that must go into `GOOGLE_SCRIPT_URL`.

Notes
- "Anyone" access is required for a server-to-server call; the shared secret is what stops others from writing to the sheet.
- Rows are saved before the email is sent, so an email failure never loses an enquiry.
- Gmail accounts can send about 100 emails/day from Apps Script (Google Workspace: 1,500).
- Open the `/exec` URL in a browser to check the deployment: it should show `{"ok":true,...}`.

## Content edits

Copy, phone number, RERA number, travel times, floor plans and image lists all live in [`lib/site.ts`](lib/site.ts).
Replace media by dropping new files into `public/` and updating the path (plus `width`/`height`) there.
