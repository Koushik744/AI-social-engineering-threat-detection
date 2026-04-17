const SOSAlert = require('../models/SOSAlert');
const User = require('../models/User');

// @desc    Get crime/incident hotspots (all SOS alerts locations)
// @route   GET /api/analytics/hotspots
// @access  Public
const getHotspots = async (req, res) => {
  try {
    const alerts = await SOSAlert.find({}).select('location status createdAt');
    res.status(200).json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get overall system summary statistics
// @route   GET /api/analytics/summary
// @access  Public
const getSummary = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAlerts = await SOSAlert.countDocuments();
    const activeAlerts = await SOSAlert.countDocuments({ status: 'active' });
    const resolvedAlerts = await SOSAlert.countDocuments({ status: 'resolved' });

    res.status(200).json({
      totalUsers,
      totalAlerts,
      activeAlerts,
      resolvedAlerts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getHotspots,
  getSummary
};
