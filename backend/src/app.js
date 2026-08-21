const express = require('express');
const cors = require('cors');

const app = express();

// Enable CORS for all origins (or specifically for your frontend)
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic Health Check Route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'success', message: 'API is running' });
});

// Mount Auth Routes
app.use('/api/auth', require('./routes/authRoutes'));

module.exports = app;