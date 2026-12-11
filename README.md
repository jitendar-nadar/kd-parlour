# KD Parlour

A Next.js site for KD Parlour, a beauty studio in Bandra West.

Prices, address, phone, and the WhatsApp number live in `src/lib/content.ts`. Replace the sample contact details before publishing.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Bookings

The form checks the name, phone, service, and day (Monday is refused). It does not store the request. After a valid note, the visitor can email it, call the studio, or send it on WhatsApp once `whatsapp` is set to digits with the country code, for example `919000000000`.
