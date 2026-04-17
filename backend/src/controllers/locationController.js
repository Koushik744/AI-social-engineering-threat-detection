const LocationLog = require('../models/LocationLog');

// @desc    Log user location
// @route   POST /api/location/log
// @access  Public
const logLocation = async (req, res) => {
  const { userId, latitude, longitude } = req.body;

  if (!userId || !latitude || !longitude) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  try {
    const log = await LocationLog.create({
      userId,
      location: { latitude, longitude }
    });

    res.status(201).json(log);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  logLocation
};
