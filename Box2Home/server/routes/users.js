const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get all users with pagination and optional role filter
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    // Build query object
    const query = {};
    
    // Filter by role if provided
    if (req.query.role) {
      query.role = req.query.role;
    }
    
    const users = await User.find(query)
      .select('-password') // Exclude password
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await User.countDocuments(query);
    
    res.json({ 
      users, 
      total,
      page,
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    console.error('Error getting users:', err);
    res.status(500).json({ message: 'Server error while retrieving users' });
  }
});

// Get single user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    console.error('Error getting user:', err);
    res.status(500).json({ message: 'Server error while retrieving user' });
  }
});

// Create new user
router.post('/', async (req, res) => {
  try {
    const { username, email, password, role, vehicleType, licenseNumber, phoneNumber, isAvailable } = req.body;
    
    // Check if user with email or username already exists
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });
    
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email or username already exists' });
    }
    
    const userData = {
      username,
      email,
      password,
      role: role || 'user'
    };
    
    // Add driver-specific fields if role is driver
    if (role === 'driver') {
      if (vehicleType) userData.vehicleType = vehicleType;
      if (licenseNumber) userData.licenseNumber = licenseNumber;
      if (phoneNumber) userData.phoneNumber = phoneNumber;
      if (isAvailable !== undefined) userData.isAvailable = isAvailable;
    }
    
    const newUser = new User(userData);
    await newUser.save();
    
    // Return the new user without password
    const responseData = {
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role,
      createdAt: newUser.createdAt
    };
    
    // Include driver fields in response if applicable
    if (role === 'driver') {
      responseData.vehicleType = newUser.vehicleType;
      responseData.licenseNumber = newUser.licenseNumber;
      responseData.phoneNumber = newUser.phoneNumber;
      responseData.isAvailable = newUser.isAvailable;
    }
    
    res.status(201).json(responseData);
  } catch (err) {
    console.error('Error creating user:', err);
    res.status(500).json({ message: 'Server error while creating user' });
  }
});

// Update user
router.put('/:id', async (req, res) => {
  try {
    const { username, email, password, role, vehicleType, licenseNumber, phoneNumber, isAvailable } = req.body;
    
    // Only check uniqueness if username or email is being updated
    if (username || email) {
      // Check if another user already has this email or username
      const existingUser = await User.findOne({ 
        $or: [
          ...(username ? [{ username }] : []),
          ...(email ? [{ email }] : [])
        ],
        _id: { $ne: req.params.id }
      });
      
      if (existingUser) {
        return res.status(400).json({ message: 'Another user with this email or username already exists' });
      }
    }
    
    // Build update data object with all possible fields
    const updateData = {};
    
    if (username) updateData.username = username;
    if (email) updateData.email = email;
    if (role) updateData.role = role;
    
    // Driver specific fields
    if (vehicleType !== undefined) updateData.vehicleType = vehicleType;
    if (licenseNumber !== undefined) updateData.licenseNumber = licenseNumber;
    if (phoneNumber !== undefined) updateData.phoneNumber = phoneNumber;
    if (isAvailable !== undefined) updateData.isAvailable = isAvailable;
    
    // Only update password if provided
    if (password) {
      updateData.password = password;
    }
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    console.error('Error updating user:', err);
    res.status(500).json({ message: 'Server error while updating user' });
  }
});

// Delete user
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ message: 'User removed' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ message: 'Server error while deleting user' });
  }
});

module.exports = router; 