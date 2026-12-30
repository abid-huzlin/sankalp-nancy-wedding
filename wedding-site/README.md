# Sankalp & Nancy — Wedding Invitation

A responsive React + TypeScript + Vite wedding invitation website based on the supplied PDF.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Upload this project to a GitHub repository (keep the folder structure intact).
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Vercel should detect Vite automatically. Build command: `npm run build`; output directory: `dist`.
4. Click **Deploy**.

## Before publishing

Open `src/App.tsx` and update:

- `MAP_URL` with the correct Google Maps or venue directions link.
- `WHATSAPP_NUMBER` with the RSVP contact number, including country code and digits only (example format: `919876543210`).

The PDF does not include the actual map URL, RSVP phone number, year, or couple photographs, so these are intentionally not invented. Event dates and venue labels follow the supplied invitation.
