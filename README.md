# Video Downloader (TikTok + Instagram) - Template Project

⚠️ **Important legal note:** This project is a safe *template* that **does not** bypass
platform protections or perform unauthorized scraping of TikTok/Instagram. You **must**
only use downloader services/APIs that you have the right to use and that comply with
the target platform's Terms of Service and copyright law.

## What this package contains
- `public/index.html` — frontend UI (simple)
- `server.js` — Express backend that accepts a URL and returns a downloadable link
- `package.json` — Node.js dependencies & scripts
- `.gitignore`

## How it works (safe-by-default)
- The frontend sends a POST `/api/get` with the video page URL.
- If you configure a third-party downloader API (set `DOWNLOADER_API_ENDPOINT`), the server will forward the URL to that API and return the `download_url` from it.
- **If you do not configure an external downloader**, the server returns a placeholder and clear instructions so you won't accidentally use scraping code.

## Setup (Node.js)
1. Install Node.js (v16+ recommended)
2. Extract this zip and open terminal in the folder
3. Install deps:
   ```bash
   npm install
   ```
4. (Optional) Configure an external downloader API by setting an environment variable:
   ```bash
   export DOWNLOADER_API_ENDPOINT="https://your-downloader.example/api/download"
   export DOWNLOADER_API_KEY="your-api-key-if-needed"
   ```
   The server will POST `{"url":"<video page url>"}` to that endpoint and expects a response like:
   ```json
   { "download_url": "https://..." }
   ```
5. Run:
   ```bash
   npm start
   ```
6. Open `http://localhost:3000` in your browser.

## Integrating a downloader API
You can integrate a commercial downloader service (if you have one) or your own lawful backend.
Keep in mind:
- Don't violate terms of service.
- Respect copyright and rights of content owners.

## Want me to connect a specific API for you?
Tell me the API docs or the endpoint and I'll add the exact integration code.