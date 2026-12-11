# Code Vibes — Localhost setup (Email + WhatsApp)

## Run on your computer
1. Install Node.js 18 or newer.
2. Open this project folder in VS Code (the folder containing `package.json`).
3. Run `npm install`.
4. Copy `.env.local.example` to `.env.local`.
5. Fill in the values in `.env.local` (see below).
6. Run `npm run dev` and open `http://localhost:5173`.

## Gmail email notifications (local)
- `GMAIL_USER`: Gmail address that sends notifications.
- `GMAIL_APP_PASSWORD`: Google App Password (not your normal Gmail password).
- `EMAIL_TO`: inbox that receives project requests.
- Google Account 2-Step Verification must be enabled to create an App Password.
- Keep `.env.local` private. Never paste secrets into chat or commit them to GitHub.
- The local Vite server handles `/api/project-request` and sends the email through Gmail SMTP. Your computer must be online.

## WhatsApp
- `VITE_WHATSAPP_NUMBER`: country code + phone digits only. India example format: `91` followed by your 10-digit number; no `+`, spaces or dashes.
- On project submission the site opens WhatsApp with a prepared message after the email succeeds. The user must press Send in WhatsApp; this is Click-to-Chat, not automatic WhatsApp sending.

## Start / stop
- Start: `npm run dev`
- Stop: press `Ctrl+C` in the terminal.

MongoDB is not used. Project requests are emailed; they are not stored in a database.
