const express = require("express");
const { signin, signup, logout, getMe } = require("./auth.controller.js");
const { requireAuth } = require("../../middlewares/auth.middleware.js");
const router = express.Router();

router.post("/signin", signin);
router.post("/signup", signup);
router.post("/logout", requireAuth, logout);
router.get("/me", requireAuth, getMe)

module.exports = router;