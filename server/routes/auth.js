const router = require('express').Router();
const User = require('../models/User');

// Register
router.post('/register', async (req, res) => {
    console.log("Register request received:", req.body);
    try {
        const newUser = new User(req.body);
        const user = await newUser.save();
        console.log("User registered successfully:", user.email);
        res.status(200).json(user);
    } catch (err) {
        console.error("Registration error:", err);
        res.status(500).json(err.message || err);
    }
});

// Login
router.post('/login', async (req, res) => {
    console.log("Login request received:", req.body.email);
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            console.log("User not found:", req.body.email);
            return res.status(404).json("User not found");
        }

        const validPassword = req.body.password === user.password;
        if (!validPassword) {
            console.log("Invalid password for user:", req.body.email);
            return res.status(400).json("Wrong password");
        }

        console.log("Login successful:", req.body.email);
        res.status(200).json(user);
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json(err.message || err);
    }
});

module.exports = router;
