const express = require("express");
const path = require("path");
const fs = require("fs");
const documentModule = require("./src/modules/document/index.js");
const authModule = require("./src/modules/auth/index.js");
const adminModule = require("./src/modules/admin/index.js");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, "..", "..", "uploads");
const GENERATED_DIR = process.env.GENERATED_DIR || path.join(__dirname, "..", "..", "generated");

[UPLOAD_DIR, GENERATED_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: [
    "http://185.211.61.40"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));

app.use('/api/document', documentModule);
app.use("/api/auth", authModule);
app.use("/api/admin", adminModule);

app.use('/generated', express.static(GENERATED_DIR));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Server error' });
});

module.exports = { app };
