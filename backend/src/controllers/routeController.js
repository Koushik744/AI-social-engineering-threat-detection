const express = require('express');

// @desc    Calculate safe route avoiding reported incident hotspots
// @route   POST /api/routes/safe
// @access  Public
const getSafeRoute = async (req, res) => {
  const { origin, destination } = req.body;

  if (!origin || !destination) {
    return res.status(400).json({ message: 'Origin and destination are required' });
  }

  // Simulated logic for Google Maps API and internal safety weighting
  // In a real application, you'd fetch alternative routes from Google Maps Directions API,
  // cross-reference each route's path coordinates with points in your LocationLog and SOSActivity DB
  // and return the route with the fewest incident reports and best lighting/CCTV coverage.
  
  const simulatedSafeRoute = {
    summary: 'Safest Route',
    distance: '2.4 miles',
    duration: '12 mins',
    warnings: ['Avoid dimly lit alley on 5th Street.'],
    path: [
      { lat: origin.lat, lng: origin.lng },
      { lat: origin.lat + 0.01, lng: origin.lng + 0.01 },
      { lat: destination.lat, lng: destination.lng }
    ],
    safetyScore: 92
  };

  res.status(200).json(simulatedSafeRoute);
};

module.exports = {
  getSafeRoute
};
