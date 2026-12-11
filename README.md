# Code Vibes — React + Vite + Vercel

## Run locally
1. Install Node.js 18 or newer.
2. Open this folder in VS Code and run `npm install`.
3. Copy `.env.example` to `.env` and fill in the public contact values and Gmail settings.
4. Run `npm run dev`.

## Gmail SMTP setup
1. Use the Gmail account that should send the website notifications.
2. Turn on 2-Step Verification for that Google Account.
3. Create an App Password in Google Account security settings.
4. In Vercel → Project → Settings → Environment Variables, add:
   - `GMAIL_USER` = the sending Gmail address
   - `GMAIL_APP_PASSWORD` = the Google App Password (keep secret)
   - `EMAIL_TO` = the inbox that should receive project enquiries
5. Never put the App Password in a `VITE_` variable or commit it to GitHub.

Google may not show App Passwords for some account types or security configurations. Do not share the password with anyone.

## WhatsApp Click-to-Chat setup
Set `VITE_WHATSAPP_NUMBER` to the destination number with country code and digits only. For India, use `91` followed by the 10-digit mobile number. After the email is sent, the form shows an Open WhatsApp button with the request prefilled. The visitor must review and press Send in WhatsApp; the website cannot send it silently.

## Deploy to Vercel
1. Push the project folder to a GitHub repository.
2. In Vercel choose Add New → Project and import the repository.
3. Use build command `npm run build` and output directory `dist`.
4. Add all variables above in Vercel Environment Variables. Add the `VITE_` variables as well as the three Gmail server variables.
5. Deploy or redeploy after changing environment variables.

## Notes
- MongoDB is not used; this version does not store submissions in a database.
- Email is sent by a Vercel serverless API using Gmail SMTP.
- WhatsApp uses free Click-to-Chat and requires the user to press Send.
- The Gmail App Password is a secret. Keep it only in Vercel's server-side Environment Variables and local `.env` (which is gitignored).
