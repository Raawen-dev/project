const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    numberOfProducts: {
        type: Number,
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['waiting', 'confirmed', 'picked_up', 'in_progress', 'delivered', 'finished', 'cancelled'],
        default: 'waiting'
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    driver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Package', packageSchema); 