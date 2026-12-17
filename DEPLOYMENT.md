# Ardium Deployment & Lead Delivery Setup

## Architecture
- **Frontend:** Vite + React + React Router (`dist/`)
- **Serverless Validation & Spam Protection (`POST /api/contact`):** Cloudflare Worker (`worker/index.ts`) serving static assets via `ASSETS`, validating required fields, checking the honeypot spam field, and generating an authoritative ISO `submittedAt` timestamp.
- **Email Delivery:** Web3Forms (`VITE_WEB3FORMS_ACCESS_KEY`) configured via environment variables (zero hardcoded keys in `src/`).

## Environment Variables
Set `VITE_WEB3FORMS_ACCESS_KEY` in Cloudflare Pages/Workers build environment variables (and in local `.env`, which is gitignored):
```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
```

## Build & Deploy (Only when approved)
```bash
npm run build
npx wrangler deploy
```
