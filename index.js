import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import shortUrlRouter from "./routes/shorturl.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

// Fix for __dirname with ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use("/public", express.static(path.join(__dirname, "public")));

// Serve index.html for root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Use short URL routes
app.use("/api/shorturl", shortUrlRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
