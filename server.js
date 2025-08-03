// Import required modules
const express = require('express');           
const mongoose = require('mongoose');         
const cors = require('cors');                 
require('dotenv').config();                   

// Initialize the Express app
const app = express();
const PORT = process.env.PORT || 5000;

// MIDDLEWARE SETUP
app.use(cors());
app.use(express.json());

// ROUTE HANDLING
app.use('/memes', require('./routes/memes'));

// CONNECT TO MONGODB (no deprecated options needed)
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');

    // Start server after DB connection
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
  });
