const express = require('express');
const router = express.Router();
const Package = require('../models/Package');

// Create a new package
router.post('/', async (req, res) => {
    try {
        const { name, numberOfProducts, weight, userId } = req.body;
        const newPackage = new Package({
            name,
            numberOfProducts,
            weight,
            createdBy: userId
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
        const packages = await Package.find().populate('createdBy', 'username');
        res.json(packages);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get user's packages
router.get('/user/:userId', async (req, res) => {
    try {
        const packages = await Package.find({ createdBy: req.params.userId });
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
        const { status, startDate, endDate } = req.query;
        let query = {};

        if (status) {
            query.status = status;
        }

        if (startDate && endDate) {
            query.createdAt = {
                $gte: new Date(startDate),
                $lte: new Date(endDate)
            };
        }

        const packages = await Package.find(query).populate('createdBy', 'username');
        res.json(packages);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router; 