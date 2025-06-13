const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register a new user
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create new user
        user = new User({
            username,
            email,
            password,
            role: 'user'
        });

        // Save user to database
        await user.save();

        // Return user data (excluding password)
        const userData = {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        };

        res.status(201).json(userData);
    } catch (err) {
        console.error('Registration error:', err);
        res.status(500).json({ message: 'Server error during registration' });
    }
});

// Login user
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Check password
        if (user.password !== password) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Return user data (excluding password)
        const userData = {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        };

        res.json(userData);
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ message: 'Server error during login' });
    }
});

// Create default admin user if it doesn't exist
const createDefaultAdmin = async () => {
    try {
        const adminExists = await User.findOne({ email: 'admin@example.com' });
        if (!adminExists) {
            const admin = new User({
                username: 'admin',
                email: 'admin@example.com',
                password: 'admin123',
                role: 'admin',
                createdAt: new Date(),
                updatedAt: new Date()
            });
            await admin.save();
            console.log('Default admin user created');
        } else if (!adminExists.createdAt) {
            // Update existing admin to add timestamps
            await User.updateOne(
                { email: 'admin@example.com' },
                { 
                    $set: { 
                        createdAt: new Date(),
                        updatedAt: new Date()
                    }
                }
            );
            console.log('Updated admin user with timestamps');
        }
    } catch (err) {
        console.error('Error creating default admin:', err);
    }
};

// Call the function when the server starts
createDefaultAdmin();

module.exports = router; 