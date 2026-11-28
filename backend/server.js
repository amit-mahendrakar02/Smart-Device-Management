const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

app.use(express.json());

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100
}));

app.get('/', (req, res) => {
    res.json({
        application: 'Smart Device Management',
        status: 'Running'
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        timestamp: new Date().toISOString()
    });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/devices', require('./routes/deviceRoutes'));

app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(err.status || 500).json({
        message: 'Internal server error'
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Application running on port ${PORT}`);
    });
};

if (require.main === module) {
    startServer().catch(() => process.exit(1));
}

module.exports = app;
