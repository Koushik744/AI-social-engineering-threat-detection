const express = require('express');
const router = express.Router();
const { getSafeRoute } = require('../controllers/routeController');

router.post('/safe', getSafeRoute);

module.exports = router;
