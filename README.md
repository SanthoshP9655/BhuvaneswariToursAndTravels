# Bhuvaneswari Tours and Travels

A conversion-focused landing page for a private car + driver service in Bangalore and Tamil Nadu.

## Features
- High-intent landing page copy for cab / chauffeur / outstation leads
- Trip selector form before WhatsApp to reduce accidental clicks
- WhatsApp message generation based on trip details
- Meta Pixel support via `NEXT_PUBLIC_META_PIXEL_ID`
- Clean CTA flow for airport, local, family, outstation, and multi-day trips

## Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp number in international format without `+`
- `NEXT_PUBLIC_META_PIXEL_ID`: optional Meta Pixel ID
- `NEXT_PUBLIC_SITE_URL`: canonical site URL for metadata

## Deploy
Works well on Vercel or any Node-capable host that supports Next.js 16.
