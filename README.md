# Dubai Nav

A fast, dependency-free directions app for Dubai and the UAE. Built with vanilla HTML/CSS/JS and Google Maps (Directions + Places), deployable on Vercel.

**Features:** Driving, transit, and walking directions; My location; quick chips for popular places; route alternatives and traffic; shareable URLs; Open in Google Maps / Apple Maps / Waze; last-route memory; PWA (installable, offline banner); light/dark theme; keyboard and screen-reader friendly.

## Setup

1. **Google Cloud**
   - Create a project at [Google Cloud Console](https://console.cloud.google.com/).
   - Enable **Maps JavaScript API**, **Directions API**, and **Places API**.
   - Create an API key (Credentials → Create credentials → API key).
   - Restrict the key: under “Application restrictions” choose **HTTP referrers** and add your site (e.g. `https://your-domain.vercel.app/*`, `http://localhost:*` for dev).

2. **Vercel**
   - Deploy this repo to Vercel.
   - In the project → Settings → Environment Variables, add:
     - **Name:** `GOOGLE_MAPS_KEY`
     - **Value:** your Google API key
   - Redeploy so the serverless `/api/config` returns the key.

Without `GOOGLE_MAPS_KEY` set, the app will show a setup message instead of loading the map.

## Run locally

- Use Vercel CLI: `vercel dev` (so `/api/config` works and can read env).
- Or run any static server and set the API key in `api/config.js` for local use only (do not commit it).

## PWA

The app includes a web app manifest and a service worker for caching and installability. Optional: add `icon-192.png` and `icon-512.png` to the project root and list them in `manifest.json` for better install icons on all devices.

## License

MIT.
