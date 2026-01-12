const express = require("express");
const { uploadMiddleware } = require("../../config/multer.config.js");
const { generateDocument } = require("./document.controller.js");
const { requireAuth } = require("../../middlewares/auth.middleware.js");

const router = express.Router();

const multiUpload = uploadMiddleware.fields([
  { name: 'image', maxCount: 1 },
  { name: 'attachments', maxCount: 1 }
]);

router.post(
  '/generate', 
  requireAuth,
  multiUpload, 
  generateDocument
);

module.exports = router;