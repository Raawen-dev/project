const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const User = require('../models/User');

// ➤ Get all users (pagination + filtre par rôle)
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = {};
    if (req.query.role) query.role = req.query.role;

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      users,
      total,
      page,
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    console.error('Error getting users:', err);
    res.status(500).json({ success: false, message: 'Erreur serveur lors de la récupération des utilisateurs' });
  }
});

// ➤ Get a single user by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: 'ID utilisateur invalide' });
  }

  try {
    const user = await User.findById(id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });

    res.json({ success: true, user });
  } catch (err) {
    console.error('Error getting user:', err);
    res.status(500).json({ success: false, message: 'Erreur serveur lors de la récupération de l\'utilisateur' });
  }
});

// ➤ Create a new user
router.post('/', async (req, res) => {
  try {
    const { username, email, password, role = 'user', vehicleType, licenseNumber, phoneNumber, isAvailable } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Un utilisateur avec cet email ou nom d\'utilisateur existe déjà' });
    }

    const newUser = new User({
      username,
      email,
      password,
      role,
      ...(role === 'driver' && {
        vehicleType,
        licenseNumber,
        phoneNumber,
        isAvailable
      })
    });

    await newUser.save();

    const responseUser = {
      _id: newUser._id,
      username,
      email,
      role,
      createdAt: newUser.createdAt,
      ...(role === 'driver' && {
        vehicleType,
        licenseNumber,
        phoneNumber,
        isAvailable
      })
    };

    res.status(201).json({ success: true, user: responseUser });
  } catch (err) {
    console.error('Error creating user:', err);
    res.status(500).json({ success: false, message: 'Erreur serveur lors de la création de l\'utilisateur' });
  }
});

// ➤ Update user
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { username, email, password, role, vehicleType, licenseNumber, phoneNumber, isAvailable } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: 'ID utilisateur invalide' });
  }

  try {
    if (username || email) {
      const conflict = await User.findOne({
        $or: [
          ...(username ? [{ username }] : []),
          ...(email ? [{ email }] : [])
        ],
        _id: { $ne: id }
      });

      if (conflict) {
        return res.status(400).json({ success: false, message: 'Un autre utilisateur possède déjà cet email ou nom' });
      }
    }

    const updateFields = {
      ...(username && { username }),
      ...(email && { email }),
      ...(role && { role }),
      ...(password && { password }),
      ...(vehicleType !== undefined && { vehicleType }),
      ...(licenseNumber !== undefined && { licenseNumber }),
      ...(phoneNumber !== undefined && { phoneNumber }),
      ...(isAvailable !== undefined && { isAvailable })
    };

    const updatedUser = await User.findByIdAndUpdate(id, { $set: updateFields }, { new: true }).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
    }

    res.json({ success: true, user: updatedUser });
  } catch (err) {
    console.error('Error updating user:', err);
    res.status(500).json({ success: false, message: 'Erreur serveur lors de la mise à jour de l\'utilisateur' });
  }
});

// ➤ Delete user
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: 'ID utilisateur invalide' });
  }

  try {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
    }

    res.json({ success: true, message: 'Utilisateur supprimé' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ success: false, message: 'Erreur serveur lors de la suppression de l\'utilisateur' });
  }
});

module.exports = router;
