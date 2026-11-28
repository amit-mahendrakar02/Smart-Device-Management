const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({

    deviceName: {
        type: String,
        required: true,
        trim: true
    },

    deviceType: {
        type: String,
        required: true
    },

    modelNumber: {
        type: String,
        required: true
    },

    serialNumber: {
        type: String,
        required: true,
        unique: true
    },

    status: {
        type: String,
        enum: ['online', 'offline', 'maintenance'],
        default: 'offline'
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Device', deviceSchema);
