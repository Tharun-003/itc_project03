const express = require("express");
const router = express.Router();
const controller = require("../controllers/gstController");

router.post("/upload-purchase", controller.uploadPurchase);
router.get("/dashboard", controller.getDashboard);
router.get("/chatbot", controller.chatbot);

module.exports = router;
