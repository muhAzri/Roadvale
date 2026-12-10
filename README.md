# Roadvale website

Landing page, privacy policy and `app-ads.txt` for **Roadvale: Car Rental Tycoon**.

```bash
npm install
npm run dev
npm run build
```

- Alamat produksi: `https://roadvale.lambdainteractive.xyz`.
- `/` landing page, `/privacy/` privacy policy, `/app-ads.txt` AdMob authorisation.
- Names and store links are also in `src/config.ts`.
- The production address is set in `astro.config.mjs` (or `SITE_URL`).
- `app-ads.txt` lists only AdMob. Add partner lines if mediation is ever turned on.
- The privacy policy describes the SDKs the app ships with today. Update it, and the date,
  whenever an SDK is added or removed.
