const Device = require('../models/Device');

// ADD DEVICE
exports.addDevice = async (req, res, next) => {
    try {

        const device = await Device.create({
            ...req.body,
            owner: req.user.id
        });

        res.status(201).json({
            message: 'Device added successfully',
            device
        });

    } catch (error) {
        next(error);
    }
};

// GET ALL DEVICES
exports.getDevices = async (req, res, next) => {
    try {

        const devices = await Device.find({
            owner: req.user.id
        });

        res.status(200).json({
            count: devices.length,
            devices
        });

    } catch (error) {
        next(error);
    }
};

// GET SINGLE DEVICE
exports.getDevice = async (req, res, next) => {
    try {

        const device = await Device.findOne({
            _id: req.params.id,
            owner: req.user.id
        });

        if (!device) {
            return res.status(404).json({
                message: 'Device not found'
            });
        }

        res.json(device);

    } catch (error) {
        next(error);
    }
};

// UPDATE DEVICE
exports.updateDevice = async (req, res, next) => {
    try {

        const device = await Device.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!device) {
            return res.status(404).json({
                message: 'Device not found'
            });
        }

        res.json({
            message: 'Device updated successfully',
            device
        });

    } catch (error) {
        next(error);
    }
};

// DELETE DEVICE
exports.deleteDevice = async (req, res, next) => {
    try {

        const device = await Device.findOneAndDelete({
            _id: req.params.id,
            owner: req.user.id
        });

        if (!device) {
            return res.status(404).json({
                message: 'Device not found'
            });
        }

        res.json({
            message: 'Device deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};
