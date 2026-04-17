const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Basic Route for testing
app.get('/', (req, res) => {
  res.send('AI Women Safety System API is running...');
});

// Routes will be mounted here
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/sos', require('./routes/sosRoutes'));
app.use('/api/location', require('./routes/locationRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/routes', require('./routes/routeRoutes'));

module.exports = app;
