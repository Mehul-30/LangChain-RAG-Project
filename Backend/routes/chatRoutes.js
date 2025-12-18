const express = require("express");
const router = express.Router();
const { chatWithDocuments } = require("../controllers/chatController");


router.post("/", chatWithDocuments);


module.exports = router;
