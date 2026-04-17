const express = require('express');
const router = express.Router();
const { triggerSOS, getActiveAlerts } = require('../controllers/sosController');

router.post('/trigger', triggerSOS);
router.get('/active', getActiveAlerts);

module.exports = router;
