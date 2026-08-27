# ThinkUni — The One Student Tickets

Student-ticket landing page for Santhosh Narayanan's **The One** concert in Chennai.

## Features

- Mixed Gold and Premium quantities in one booking (up to 10 tickets)
- Student details and optional UPI transaction reference
- Supplied UPI payment QR
- Downloadable 1080 × 1350 ticket with a unique validation QR
- Google Apps Script registration endpoint and Google Sheets tracker
- Offline-safe registration queue when the Sheet webhook is not configured

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open `http://127.0.0.1:3000/the-one-student-tickets`.

## Google Sheets connection

1. Create or open the target Google Sheet.
2. Add the code from `event-registration/Code.gs` as a bound Apps Script.
3. Deploy it as a Web App that can receive public form submissions.
4. Create `frontend/.env.local`:

```env
VITE_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Never commit `.env.local` or account credentials.

## Verification

```bash
cd frontend
npm run build
npx eslint src/UserPanel/pages/TheOneStudentTickets.jsx
```

