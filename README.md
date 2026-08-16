# Bhuvaneswari Tours & Travels

A mobile-first landing page for Bangalore–Hosur car and driver enquiries from Meta ads.

## Features
- Bangalore, Hosur, KIA airport, local, and outstation positioning
- Six-part trip qualification flow before WhatsApp
- Pre-filled WhatsApp enquiry with route, timing, passengers, and notes
- Standard Meta Pixel `Lead` event on completed enquiries
- Responsive NH 44-inspired visual system using the official business logo

## Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables
- `WHATSAPP_NUMBER`: WhatsApp number in international format without `+`
- `NEXT_PUBLIC_META_PIXEL_ID`: Meta Pixel ID (defaults to the supplied `998038906524193`)
- `NEXT_PUBLIC_SITE_URL`: canonical site URL for metadata

## Deploy
Works well on Vercel or any Node-capable host that supports Next.js 16.
