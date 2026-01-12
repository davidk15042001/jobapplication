const express = require("express");
const { getPrompt, updatePrompt } = require("./admin.controller.js");
const { requireAuth } = require("../../middlewares/auth.middleware.js");
const { checkRole } = require("../../middlewares/role.middleware.js");

const router = express.Router();

router.get("/prompt", requireAuth, checkRole(["ADMIN"]), getPrompt);
router.post("/prompt", requireAuth, checkRole(["ADMIN"]), updatePrompt);

module.exports = router;