const mongoose = require('mongoose');

const locationLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  location: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true }
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

// Create index for better query performance on timeseries/location
locationLogSchema.index({ userId: 1, timestamp: -1 });

module.exports = mongoose.model('LocationLog', locationLogSchema);
