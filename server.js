const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Security middleware (relaxed in development for easier CDN/script usage)
const isDev = (process.env.NODE_ENV || 'development') === 'development';
app.use(helmet({
    contentSecurityPolicy: isDev ? false : undefined,
    crossOriginEmbedderPolicy: isDev ? false : undefined,
    crossOriginOpenerPolicy: isDev ? false : undefined,
}));

// Simple request logger for diagnostics
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
    next();
});

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// CORS configuration (dev-friendly)
const allowedOrigins = new Set([
    'http://localhost:5000',
    'http://127.0.0.1:5000',
    'http://localhost:5500',
    'http://127.0.0.1:5500'
]);
app.use(cors({
    origin: (origin, callback) => {
        // Allow non-browser tools and file:// pages (Origin: 'null') during development
        if (!origin || origin === 'null') return callback(null, true);
        // Allow any localhost/127.0.0.1 with any port in development
        const localHostRegex = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;
        if (localHostRegex.test(origin)) return callback(null, true);
        return callback(null, allowedOrigins.has(origin));
    },
    credentials: true
}));
app.options('*', cors());

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Static files (serve frontend) - always from this folder
app.use(express.static(path.join(__dirname), {
    index: 'index.html'
}));

// MongoDB connection
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rtrwh_assessment', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return true;
    } catch (error) {
        console.error('Database connection error:', error.message);
        console.log('Server will continue without database connection...');
        return false;
    }
};

// Connect to database (non-blocking)
connectDB();

// Routes
app.use('/auth', require('./routes/auth-temp'));
app.use('/assessments', require('./routes/assessments-temp'));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        database: 'in-memory (temp)'
    });
});

// Plain health for quick manual checks
app.get('/health', (req, res) => res.type('text').send('OK'));

// Simple debug page to help diagnose blank-page issues
app.get('/debug', (req, res) => {
    res.type('html').send(`
        <h1>RTRWH Debug</h1>
        <ul>
            <li>Time: ${new Date().toISOString()}</li>
            <li>Env: ${process.env.NODE_ENV || 'development'}</li>
            <li>Host/Port: ${req.headers.host}</li>
        </ul>
        <p><a href="/">Open App</a> | <a href="/health">Health</a> | <a href="/api/health">API Health</a></p>
    `);
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
    res.status(404).json({ message: 'API endpoint not found' });
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const HOST = process.env.HOST || '127.0.0.1';
const INITIAL_PORT = Number(process.env.PORT) || 5000;

// Global error handlers to prevent unexpected exits
process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Rejection:', reason);
});
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});

function startServer(ports, index = 0) {
    const port = ports[index];
    const server = app.listen(port, HOST, () => {
        const addr = server.address();
        const bind = typeof addr === 'string' ? addr : `${addr.address}:${addr.port}`;
        console.log(`Server listening on ${bind}`);
        console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
        console.log(`Open: http://${HOST}:${port}/`);
    });

    server.on('error', (err) => {
        if (err && err.code === 'EADDRINUSE' && index < ports.length - 1) {
            console.warn(`Port ${port} in use. Trying ${ports[index + 1]}...`);
            startServer(ports, index + 1);
        } else {
            console.error('Server listen error:', err && err.code ? `${err.code} - ${err.message}` : err);
        }
    });
}

startServer([INITIAL_PORT, 5001, 5002]);

module.exports = app;