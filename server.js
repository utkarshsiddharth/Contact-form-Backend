const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection.  hjfghgf
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/formdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  mobileNumber: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

const User = mongoose.model('User', userSchema);

// Routes
app.post('/api/submit-form', async (req, res) => {
  try {
    const { name, email, mobileNumber } = req.body;

    // Basic validation
    if (!name || !email || !mobileNumber) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Create new user
    const newUser = new User({
      name,
      email,
      mobileNumber
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      message: 'Form submitted successfully',
      data: newUser
    });

  } catch (error) {
    console.error('Error saving user:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'Backend server is running!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});