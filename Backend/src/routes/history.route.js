// src/routes/history.route.js
const express = require("express");
const { getHistory } = require("../controller/history.controller");
const auth = require("../middlewares/auth");
const router = express.Router();

router.get("/all", auth, getHistory);

module.exports = router;
