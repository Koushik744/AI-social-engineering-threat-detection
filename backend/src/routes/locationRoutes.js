const express = require('express');
const router = express.Router();
const { logLocation } = require('../controllers/locationController');

router.post('/log', logLocation);

module.exports = router;
