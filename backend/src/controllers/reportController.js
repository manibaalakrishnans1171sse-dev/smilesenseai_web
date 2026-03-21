const prisma = require('../utils/prisma');
const path = require('path');
const { generatePDF } = require('../services/pdfService');
const { successResponse, errorResponse } = require('../utils/response');

// @desc    Generate PDF Report
// @route   POST /reports/generate/:analysisId
// @access  Private
const generateReport = async (req, res, next) => {
    try {
        const { analysisId } = req.params;

        // Fetch analysis and patient
        const analysis = await prisma.analysis.findUnique({
            where: { id: analysisId },
            include: { patient: true }
        });

        if (!analysis) return errorResponse(res, 'Analysis not found', 404);
        if (analysis.patient.userId !== req.user.id) return errorResponse(res, 'Not authorized', 401);

        // Check if report already exists
        let report = await prisma.report.findUnique({
            where: { analysisId }
        });

        // Generate PDF
        const filename = `report-${analysisId}-${Date.now()}.pdf`;
        const outputPath = path.join(__dirname, '../../reports', filename);
        const reportUrl = `/reports/${filename}`;

        await generatePDF(analysis.patient, analysis, outputPath);

        if (report) {
            // Update existing textual report with the PDF URL
            report = await prisma.report.update({
                where: { id: report.id },
                data: { reportUrl }
            });
            return successResponse(res, 'Report PDF generated successfully', report);
        }

        // Fallback: Save to DB if it somehow didn't exist
        report = await prisma.report.create({
            data: {
                analysisId,
                reportUrl
            }
        });

        return successResponse(res, 'Report generated successfully', report, 201);
    } catch (error) {
        next(error);
    }
};

// @desc    Get report details
// @route   GET /reports/:analysisId
// @access  Private
const getReport = async (req, res, next) => {
    try {
        const report = await prisma.report.findUnique({
            where: { analysisId: req.params.analysisId },
            include: {
                analysis: {
                    include: { patient: true }
                }
            }
        });

        if (!report) return errorResponse(res, 'Report not found', 404);
        if (report.analysis.patient.userId !== req.user.id) return errorResponse(res, 'Not authorized', 401);

        return successResponse(res, 'Report retrieved successfully', report);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all reports for the logged in user
// @route   GET /reports
// @access  Private
const getAllReports = async (req, res, next) => {
    try {
        const reports = await prisma.report.findMany({
            where: {
                analysis: {
                    patient: { userId: req.user.id }
                }
            },
            include: {
                analysis: { include: { patient: true } }
            },
            orderBy: { createdAt: 'desc' }
        });
        return successResponse(res, 'Reports retrieved successfully', reports);
    } catch (error) {
        next(error);
    }
};

// @desc    Get reports by patient ID
// @route   GET /reports/patient/:patientId
// @access  Private
const getReportsByPatient = async (req, res, next) => {
    try {
        const reports = await prisma.report.findMany({
            where: {
                analysis: {
                    patientId: req.params.patientId,
                    patient: { userId: req.user.id }
                }
            },
            include: {
                analysis: { include: { patient: true } }
            },
            orderBy: { createdAt: 'desc' }
        });
        return successResponse(res, 'Reports retrieved successfully', reports);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    generateReport,
    getReport,
    getAllReports,
    getReportsByPatient
};
