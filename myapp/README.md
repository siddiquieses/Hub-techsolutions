# Hub Tech Solutions Payment Tracker

A responsive React dashboard prototype for viewing payment activity across Faysal Bank and Easypaisa.

## Run locally

```sh
npm install
npm run dev
```

## Demo features

- Filter and search payment entries by month and account.
- Add manual entries for money received or paid out.
- Attach a receipt image (up to 5 MB) and preview it from the transaction list.
- Generate a branded payment receipt or paid-out voucher; edit the company name (defaults to Nagarments), then print or save it as PDF.
- Share payment slip details through WhatsApp using a saved number or choose a recipient in WhatsApp.
- Edit or delete manual payment entries.
- Preview owner and view-only team access.

## Prototype limitations

Balances and existing transactions are sample data. New entries, receipt images, and the company name are saved in this browser on this device; clearing browser data removes them, and they are not shared with employees on other devices. The app has no real bank connection, server, sign-in, or secure production permissions. Do not use it as the source of truth for real financial data until those services are implemented.
