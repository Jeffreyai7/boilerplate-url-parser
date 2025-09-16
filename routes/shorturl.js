import express from "express";
import dns from "dns";
import { URL } from "url";

const router = express.Router();

// In-memory storage for URLs
let urlDatabase = [];
let counter = 1;

// POST: Create a new short URL
router.post("/", (req, res) => {
  const { url } = req.body;

  try {
    const validUrl = new URL(url);

    // Validate that protocol is http or https
    if (validUrl.protocol !== "http:" && validUrl.protocol !== "https:") {
      return res.json({ error: "invalid url" });
    }

    // Optional: Validate hostname using DNS
    dns.lookup(validUrl.hostname, (err) => {
      if (err) return res.json({ error: "invalid url" });

      // Check if URL already exists
      const existing = urlDatabase.find((entry) => entry.original_url === url);
      if (existing) {
        return res.json(existing);
      }

      // Create new short URL
      const newEntry = {
        original_url: url,
        short_url: counter++,
      };

      urlDatabase.push(newEntry);
      res.json(newEntry);
    });
  } catch (error) {
    return res.json({ error: "invalid url" });
  }
});

// GET: Redirect to original URL
router.get("/:short_url", (req, res) => {
  const shortUrl = parseInt(req.params.short_url, 10);

  const entry = urlDatabase.find((record) => record.short_url === shortUrl);

  if (!entry) {
    return res.json({ error: "No URL found" });
  }

  res.redirect(entry.original_url);
});

export default router;
