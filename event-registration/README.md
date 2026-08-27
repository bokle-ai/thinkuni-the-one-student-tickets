# The One registration integration

The landing page posts registrations to a Google Apps Script web-app URL. The URL is deliberately not committed to the client bundle.

Registration tracker: https://docs.google.com/spreadsheets/d/1PlVxx2pNyUDZXHDjh2Apos70UWHmfdoecqwtICTRG3Q

1. Open the imported Google Sheet and choose **Extensions → Apps Script**.
2. Replace the editor contents with `Code.gs` from this folder.
3. Choose **Deploy → New deployment → Web app**. Execute as yourself and allow access to anyone.
4. Copy the deployment URL into `frontend/.env.local`:

```env
VITE_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

5. Put the supplied payment QR screenshot at `frontend/public/events/the-one/payment-qr.png`.

The generated ticket remains marked **pending payment verification** until the Sheet status is manually changed to Verified.
