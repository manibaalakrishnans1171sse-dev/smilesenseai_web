const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { uploadImage, runAnalysis, getAnalysisById, getAnalysesByPatient } = require('../controllers/analysisController');

router.post('/upload', protect, upload.single('image'), uploadImage);
router.post('/run', protect, runAnalysis);
router.get('/:id', protect, getAnalysisById);
router.get('/patient/:patientId', protect, getAnalysesByPatient);

module.exports = router;
