require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDatabase } = require('./db');

const portfolioRoutes = require('./routes/portfolio');
const contactRoutes = require('./routes/contact');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));
app.use(express.json({ limit: '4mb' }));

// Routes
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/auth', authRoutes);

// Base route for testing
app.get('/', (req, res) => {
    res.send('Portfolio Backend API Running with MongoDB support');
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

const server = app.listen(PORT, () => {
    console.log(`Server is running locally on port ${PORT}`);
});

initDatabase()
    .then(() => {
        console.log('MongoDB connected and indexes are ready');
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error.message);
    });

module.exports = server;
