const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Package = require('../models/Package');

// Get all products for a package
router.get('/package/:packageId', async (req, res) => {
    try {
        const products = await Product.find({ package: req.params.packageId });
        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Create a new product
router.post('/', async (req, res) => {
    try {
        const { name, description, quantity, price, packageId } = req.body;
        
        // Verify package exists
        const packageExists = await Package.findById(packageId);
        if (!packageExists) {
            return res.status(404).json({ message: 'Package not found' });
        }
        
        const newProduct = new Product({
            name,
            description,
            quantity,
            price,
            package: packageId
        });
        
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Update a product
router.put('/:id', async (req, res) => {
    try {
        const { name, description, quantity, price } = req.body;
        
        const product = await Product.findByIdAndUpdate(
            req.params.id, 
            { name, description, quantity, price },
            { new: true }
        );
        
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        
        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Delete a product
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router; 