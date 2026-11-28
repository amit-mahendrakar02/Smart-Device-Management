const express = require('express');

const protect = require('../middleware/authMiddleware');

const {
    addDevice,
    getDevices,
    getDevice,
    updateDevice,
    deleteDevice
} = require('../controllers/deviceController');

const router = express.Router();

router.use(protect);

router.post('/', addDevice);

router.get('/', getDevices);

router.get('/:id', getDevice);

router.put('/:id', updateDevice);

router.delete('/:id', deleteDevice);

module.exports = router;
