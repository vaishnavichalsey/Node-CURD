require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

// Connect Database
connectDB();

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Basic Route for testing
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Setup API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));

// Add Global Error Handler Middleware
const { errorHandler } = require('./middleware/errorMiddleware');
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
