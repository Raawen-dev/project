const express = require('express');
const router = express.Router();
const Package = require('../models/Package');

// Create a new package
router.post('/', async (req, res) => {
    try {
        const { name, numberOfProducts, weight, userId, driverId } = req.body;
        const newPackage = new Package({
            name,
            numberOfProducts,
            weight,
            createdBy: userId,
            driver: driverId || null
        });
        const savedPackage = await newPackage.save();
        res.json(savedPackage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get all packages (for admin)
router.get('/admin', async (req, res) => {
    try {
        const packages = await Package.find()
            .populate('createdBy', 'username')
            .populate('driver', 'username vehicleType phoneNumber');
        res.json(packages);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get user's packages
router.get('/user/:userId', async (req, res) => {
    try {
        const packages = await Package.find({ createdBy: req.params.userId })
            .populate('driver', 'username vehicleType phoneNumber');
        res.json(packages);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get driver's assigned packages
router.get('/driver/:driverId', async (req, res) => {
    try {
        const packages = await Package.find({ driver: req.params.driverId })
            .populate('createdBy', 'username');
        res.json(packages);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Update package status (admin only)
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const package = await Package.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.json(package);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Assign driver to package
router.put('/:id/driver', async (req, res) => {
    try {
        const { driverId } = req.body;
        const package = await Package.findByIdAndUpdate(
            req.params.id,
            { driver: driverId },
            { new: true }
        ).populate('driver', 'username vehicleType phoneNumber');
        res.json(package);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Delete package (admin only)
router.delete('/:id', async (req, res) => {
    try {
        await Package.findByIdAndDelete(req.params.id);
        res.json({ message: 'Package deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Search packages (admin only)
router.get('/search', async (req, res) => {
    try {
        const { status, startDate, endDate, driverId } = req.query;
        let query = {};

        if (status) {
            query.status = status;
        }

        if (driverId) {
            query.driver = driverId;
        }

        if (startDate && endDate) {
            query.createdAt = {
                $gte: new Date(startDate),
                $lte: new Date(endDate)
            };
        }

        const packages = await Package.find(query)
            .populate('createdBy', 'username')
            .populate('driver', 'username vehicleType phoneNumber');
        res.json(packages);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get available drivers
router.get('/available-drivers', async (req, res) => {
    try {
        const User = require('../models/User');
        const availableDrivers = await User.find({ 
            role: 'driver',
            isAvailable: true 
        }).select('_id username vehicleType phoneNumber');
        
        res.json(availableDrivers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router; 