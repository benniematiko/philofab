const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
// 1. ADD THIS LINE: Import your auth routes
const authRoutes = require('./routes/authRoutes'); 

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// 2. ADD THIS LINE: Mount the auth routes under /api/auth
app.use('/api/auth', authRoutes); 

// Basic test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
