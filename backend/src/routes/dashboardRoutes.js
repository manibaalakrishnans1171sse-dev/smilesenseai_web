const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getDashboardStats, getRecentAnalyses } = require('../controllers/dashboardController');

router.get('/stats', protect, getDashboardStats);
router.get('/analyses/recent', protect, getRecentAnalyses);

module.exports = router;
