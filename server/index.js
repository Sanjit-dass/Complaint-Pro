const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoute = require('./routes/auth');
const complaintRoute = require('./routes/complaints');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is not defined in .env file");
} else {
    mongoose.connect(process.env.MONGODB_URI)
        .then(() => console.log('MongoDB connected'))
        .catch(err => console.log('MongoDB connection error:', err));
}

// Routes
app.use('/api/auth', authRoute);
app.use('/api/complaints', complaintRoute);

app.get('/', (req, res) => {
    res.send('ComplaintPro API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
