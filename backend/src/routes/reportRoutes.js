const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { generateReport, getReport, getAllReports, getReportsByPatient } = require('../controllers/reportController');

router.get('/', protect, getAllReports);
router.get('/patient/:patientId', protect, getReportsByPatient);
router.post('/generate/:analysisId', protect, generateReport);
router.get('/:analysisId', protect, getReport);

module.exports = router;
