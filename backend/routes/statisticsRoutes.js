const express = require("express");

const router = express.Router();

const {
    getStatistics
} = require("../controllers/statisticsController");

// GET statistics
router.get("/", getStatistics);

module.exports = router;
