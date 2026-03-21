const express = require('express');
const cors = require('cors');
const path = require('path');
const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static storage folders securely
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/annotated', express.static(path.join(__dirname, '../../ai-service/annotated')));
app.use('/heatmaps', express.static(path.join(__dirname, '../../ai-service/heatmaps')));
app.use('/reports', express.static(path.join(__dirname, '../reports')));

// Base Route
app.get('/', (req, res) => {
    res.status(200).json({ status: 'success', message: 'SmileSense AI API is running' });
});

// Use Routes
const authRoutes = require('./routes/authRoutes');
const patientRoutes = require('./routes/patientRoutes');
const analysisRoutes = require('./routes/analysisRoutes');
const reportRoutes = require('./routes/reportRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/analysis', analysisRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
