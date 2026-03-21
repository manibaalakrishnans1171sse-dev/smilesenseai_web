const prisma = require('../utils/prisma');
const axios = require('axios');
const path = require('path');
const { successResponse, errorResponse } = require('../utils/response');

// @desc    Upload smile image
// @route   POST /analysis/upload
// @access  Private
const uploadImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return errorResponse(res, 'No image file provided', 400);
        }
        const imageUrl = `/uploads/${req.file.filename}`;
        return successResponse(res, 'Image uploaded successfully', { imageUrl }, 201);
    } catch (error) {
        next(error);
    }
};

// @desc    Run AI Smile Analysis
// @route   POST /analysis/run
// @access  Private
const runAnalysis = async (req, res, next) => {
    try {
        const { patientId, imageUrl } = req.body;

        if (!patientId || !imageUrl) {
            return errorResponse(res, 'Please provide patientId and imageUrl', 400);
        }

        // Verify patient belongs to user
        const patient = await prisma.patient.findFirst({
            where: { id: patientId, userId: req.user.id }
        });

        if (!patient) return errorResponse(res, 'Patient not found or unauthorized', 404);

        // Call external Python AI Microservice
        let aiResult;
        try {
            // Production AI service call to local Python Flask app
            const response = await axios.post('http://localhost:5001/analyze-smile', { imagePath: imageUrl });
            aiResult = response.data;

        } catch (aiError) {
            console.error("AI Service Error:", aiError.message);
            return errorResponse(res, 'AI Service unavailable', 503);
        }

        // Save Analysis to Database
        const analysis = await prisma.analysis.create({
            data: {
                patientId,
                imageUrl,
                symmetryScore: parseFloat(aiResult.symmetryScore),
                midlineDeviation: parseFloat(aiResult.midlineDeviation),
                occlusalCant: parseFloat(aiResult.occlusalCant),
                lipDeviation: parseFloat(aiResult.lipDeviation),
                gumExposure: parseFloat(aiResult.gumExposure),
                toothExposure: parseFloat(aiResult.toothExposure),
                smileWidth: parseFloat(aiResult.smileWidth),
                smileArcAngle: parseFloat(aiResult.smileArcAngle),
                lipSymmetryRatio: parseFloat(aiResult.lipSymmetryRatio),
                gumExposureLevel: aiResult.gumExposureLevel,
                clinicalSmileScore: parseFloat(aiResult.clinicalSmileScore),
                annotatedImageUrl: aiResult.annotatedImageUrl,
                heatmapImageUrl: aiResult.heatmapImageUrl,
                aiInterpretation: aiResult.aiInterpretation
            }
        });

        // Automatically generate textual Report
        const report = await prisma.report.create({
            data: {
                analysisId: analysis.id,
                reportUrl: '',
                ai_summary: aiResult.aiInterpretation || "AI Analysis completed. Metrics are within normal ranges.",
                recommendations: "Review heatmap and facial landmarks to confirm automated diagnosis. Consider orthodontic alignment if metrics show severe deviation."
            }
        });

        return successResponse(res, 'Analysis completed successfully', { analysis, report }, 201);
    } catch (error) {
        next(error);
    }
};

// @desc    Get analysis details
// @route   GET /analysis/:id
// @access  Private
const getAnalysisById = async (req, res, next) => {
    try {
        const analysis = await prisma.analysis.findUnique({
            where: { id: req.params.id },
            include: { patient: true }
        });

        if (!analysis) return errorResponse(res, 'Analysis not found', 404);

        // Check patient ownership loosely
        if (analysis.patient.userId !== req.user.id) {
            return errorResponse(res, 'Not authorized to view this record', 401);
        }

        return successResponse(res, 'Analysis retrieved successfully', analysis);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all analyses for a patient
// @route   GET /analysis/patient/:patientId
// @access  Private
const getAnalysesByPatient = async (req, res, next) => {
    try {
        const patient = await prisma.patient.findFirst({
            where: { id: req.params.patientId, userId: req.user.id }
        });

        if (!patient) return errorResponse(res, 'Patient not found', 404);

        const analyses = await prisma.analysis.findMany({
            where: { patientId: req.params.patientId },
            orderBy: { createdAt: 'desc' }
        });

        return successResponse(res, 'Analyses retrieved successfully', analyses);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    uploadImage,
    runAnalysis,
    getAnalysisById,
    getAnalysesByPatient
};
