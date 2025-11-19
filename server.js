const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper: detect platform
function detectPlatform(url) {
  if (!url || typeof url !== 'string') return null;
  if (url.includes('tiktok.com')) return 'tiktok';
  if (url.includes('instagram.com') || url.includes('instagr.am')) return 'instagram';
  return 'unknown';
}

app.post('/api/get', async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: 'Missing url' });

    const platform = detectPlatform(url);

    // If user configured an external downloader service, forward request to it
    const downloaderEndpoint = process.env.DOWNLOADER_API_ENDPOINT; // e.g. https://api.example.com/download
    const apiKey = process.env.DOWNLOADER_API_KEY;

    if (downloaderEndpoint) {
      try {
        const payload = { url, platform };
        const headers = {};
        if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

        const r = await axios.post(downloaderEndpoint, payload, { headers, timeout: 20000 });
        // Expect downloader API to return { download_url: "..." } or similar
        if (r.data && r.data.download_url) {
          return res.json({ platform, download_url: r.data.download_url });
        } else {
          return res.status(502).json({ error: 'Downloader API returned unexpected response', details: r.data });
        }
      } catch (err) {
        console.error('Downloader API error:', err.message || err);
        return res.status(502).json({ error: 'Failed to contact downloader API', details: err.message });
      }
    }

    // SAFE FALLBACK (no external API configured):
    // We do NOT perform scraping. Instead, return a helpful message and a placeholder.
    return res.json({
      platform,
      notice: 'NO_DOWNLOADER_CONFIGURED',
      message: 'No downloader API configured. Set DOWNLOADER_API_ENDPOINT in environment to enable real downloads. See README.' ,
      // placeholder file you can replace with your own hosted file for testing
      download_url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));