const express = require('express');
const router = express.Router();
const { getHotspots, getSummary } = require('../controllers/analyticsController');

router.get('/hotspots', getHotspots);
router.get('/summary', getSummary);

module.exports = router;
