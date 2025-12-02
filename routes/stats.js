// routes/dashboardRoutes.js
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const User = require('../models/User');
const Package = require('../models/Package');

// 🔒 Middleware to validate ObjectId if needed (optional)
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

/* ====================== [1] USERS ====================== */

// Route: General user stats
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalDrivers = await User.countDocuments({ vehicleType: { $ne: null } });

    res.json({ totalUsers, totalDrivers, success: true });
  } catch (error) {
    console.error('Error fetching user stats:', error);
    res.status(500).json({ error: 'Server error', success: false });
  }
});

// Route: User creation stats by period
router.get('/users/creation-stats', async (req, res) => {
  try {
    const { period } = req.query;

    const format = period === 'week' ? '%Y-%m-%d' : '%Y-%m';

    const userStats = await User.aggregate([
      {
        $group: {
          _id: { $dateToString: { format, date: "$createdAt" } },
          users: {
            $sum: {
              $cond: [
                { $or: [{ $eq: ["$vehicleType", null] }, { $eq: ["$vehicleType", ""] }] },
                1,
                0
              ]
            }
          },
          drivers: {
            $sum: {
              $cond: [
                { $and: [{ $ne: ["$vehicleType", null] }, { $ne: ["$vehicleType", ""] }] },
                1,
                0
              ]
            }
          }
        }
      },
      { $sort: { _id: 1 } },
      { $limit: 12 }
    ]);

    res.json(
      userStats.map(stat => ({
        period: stat._id,
        users: stat.users,
        drivers: stat.drivers
      }))
    );
  } catch (error) {
    console.error('Error fetching user creation stats:', error);
    res.status(500).json({ error: 'Server error', success: false });
  }
});

/* ====================== [2] PACKAGES ====================== */

// Route: General package stats
router.get('/packages/stats', async (req, res) => {
  try {
    const { period } = req.query;
    const startDate = new Date();

    switch (period) {
      case 'week': startDate.setDate(startDate.getDate() - 7); break;
      case 'month': startDate.setMonth(startDate.getMonth() - 1); break;
      case 'quarter': startDate.setMonth(startDate.getMonth() - 3); break;
      case 'year': startDate.setFullYear(startDate.getFullYear() - 1); break;
      default: startDate.setMonth(startDate.getMonth() - 1); break;
    }

    const totalPackages = await Package.countDocuments({ createdAt: { $gte: startDate } });
    const deliveredPackages = await Package.countDocuments({ createdAt: { $gte: startDate }, status: 'delivered' });

    res.json({ totalPackages, deliveredPackages, period, success: true });
  } catch (error) {
    console.error('Error fetching package stats:', error);
    res.status(500).json({ error: 'Server error', success: false });
  }
});

// Route: Delivery stats by day
router.get('/packages/delivery-stats', async (req, res) => {
  try {
    const { period } = req.query;
    const startDate = new Date();
    let days = 7;

    switch (period) {
      case 'month': days = 30; break;
      case 'quarter': days = 90; break;
      case 'year': days = 365; break;
    }

    startDate.setDate(startDate.getDate() - days);

    const stats = await Package.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: "$createdAt" } },
          total: { $sum: 1 },
          delivered: { $sum: { $cond: [{ $eq: ["$status", "delivered"] }, 1, 0] } }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json(
      stats.map(stat => ({
        date: stat._id,
        total: stat.total,
        delivered: stat.delivered
      }))
    );
  } catch (error) {
    console.error('Error fetching delivery stats:', error);
    res.status(500).json({ error: 'Server error', success: false });
  }
});

// Route: Package status distribution
router.get('/packages/status-distribution', async (req, res) => {
  try {
    const stats = await Package.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const statusColors = {
      waiting: '#FF6B6B',
      confirmed: '#4ECDC4',
      'in progress': '#45B7D1',
      delivered: '#96CEB4',
      cancelled: '#FECA57'
    };

    res.json(
      stats.map(stat => ({
        status: stat._id || 'Undefined',
        count: stat.count,
        color: statusColors[stat._id] || '#DDD'
      }))
    );
  } catch (error) {
    console.error('Error fetching package status distribution:', error);
    res.status(500).json({ error: 'Server error', success: false });
  }
});

// NEW Route: Package distribution by name
router.get('/packages/name-distribution', async (req, res) => {
  try {
    const { limit = 10 } = req.query; // limite par défaut à 10 noms les plus fréquents
    
    const stats = await Package.aggregate([
      // Grouper par nom de package et compter
      { 
        $group: { 
          _id: "$name", // ou "$packageName" selon votre schéma
          count: { $sum: 1 } 
        } 
      },
      // Trier par nombre décroissant
      { $sort: { count: -1 } },
      // Limiter les résultats
      { $limit: parseInt(limit) },
      // Renommer le champ _id en name pour plus de clarté
      {
        $project: {
          _id: 0,
          name: "$_id",
          count: 1
        }
      }
    ]);

    // Filtrer les noms null ou vides et formater
    const formattedStats = stats
      .filter(stat => stat.name && stat.name.trim() !== '')
      .map(stat => ({
        name: stat.name,
        count: stat.count
      }));

    res.json(formattedStats);
  } catch (error) {
    console.error('Error fetching package name distribution:', error);
    res.status(500).json({ error: 'Server error', success: false });
  }
});

/* ====================== [3] DRIVER STATUS DISTRIBUTION ====================== */

// Route: Driver availability status distribution
router.get('/drivers/status-distribution', async (req, res) => {
  try {
    const stats = await User.aggregate([
      { $match: { role: 'driver' } }, // filter drivers only
      { $group: { _id: "$availabilityStatus", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const formattedStats = stats.map(stat => ({
      status: stat._id || 'Unknown',
      count: stat.count
    }));

    res.json(formattedStats);
  } catch (error) {
    console.error('Error fetching driver status distribution:', error);
    res.status(500).json({ error: 'Server error', success: false });
  }
});
router.get('/users/status-distribution', async (req, res) => {
  try {
    const stats = await Package.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const statusColors = {
      waiting: '#FF6B6B',
      confirmed: '#4ECDC4',
      'in progress': '#45B7D1',
      delivered: '#96CEB4',
      cancelled: '#FECA57'
    };

    res.json(
      stats.map(stat => ({
        status: stat._id || 'Undefined',
        count: stat.count,
        color: statusColors[stat._id] || '#DDD'
      }))
    );
  } catch (error) {
    console.error('Error fetching users status distribution:', error);
    res.status(500).json({ error: 'Server error', success: false });
  }
});


module.exports = router;