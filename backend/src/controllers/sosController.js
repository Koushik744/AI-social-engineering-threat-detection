const SOSAlert = require('../models/SOSAlert');

// @desc    Trigger an SOS alert
// @route   POST /api/sos/trigger
// @access  Public (in real app, protected)
const triggerSOS = async (req, res) => {
  const { userId, latitude, longitude, triggeredBy } = req.body;

  if (!userId || !latitude || !longitude) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const newAlert = await SOSAlert.create({
      userId,
      location: { latitude, longitude },
      triggeredBy: triggeredBy || 'user_app'
    });

    // Emit real-time socket event
    const io = req.app.get('io');
    if (io) {
      io.emit('emergency_alert', newAlert);
    }

    res.status(201).json(newAlert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all active SOS alerts
// @route   GET /api/sos/active
// @access  Public
const getActiveAlerts = async (req, res) => {
  try {
    const alerts = await SOSAlert.find({ status: 'active' }).populate('userId', 'name phone');
    res.status(200).json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  triggerSOS,
  getActiveAlerts
};
