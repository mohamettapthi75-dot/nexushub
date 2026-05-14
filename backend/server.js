require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Route
app.get('/', (req, res) => {
  res.json({
    message: '✅ nexushub Backend API is running',
    timestamp: new Date(),
    version: '1.0.0',
  });
});

// API Routes (will be added)
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/games', require('./routes/games'));
// app.use('/api/products', require('./routes/products'));
// app.use('/api/order', require('./routes/order'));
// app.use('/api/chat', require('./routes/chat'));
// app.use('/api/seller', require('./routes/seller'));

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: '❌ Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
