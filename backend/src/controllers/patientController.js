const prisma = require('../utils/prisma');
const { successResponse, errorResponse } = require('../utils/response');

// @desc    Get all patients for logged in user
// @route   GET /patients
// @access  Private
const getPatients = async (req, res, next) => {
    try {
        const patients = await prisma.patient.findMany({
            where: { userId: req.user.id },
            orderBy: { createdAt: 'desc' }
        });
        return successResponse(res, 'Patients retrieved successfully', patients);
    } catch (error) {
        next(error);
    }
};

// @desc    Add new patient
// @route   POST /patients
// @access  Private
const createPatient = async (req, res, next) => {
    try {
        const { name, age, gender, notes } = req.body;

        if (!name || !age || !gender) {
            return errorResponse(res, 'Please provide name, age, and gender', 400);
        }

        const patient = await prisma.patient.create({
            data: {
                name,
                age: parseInt(age),
                gender,
                notes,
                userId: req.user.id
            }
        });

        return successResponse(res, 'Patient added successfully', patient, 201);
    } catch (error) {
        next(error);
    }
};

// @desc    Get patient details
// @route   GET /patients/:id
// @access  Private
const getPatientById = async (req, res, next) => {
    try {
        const patient = await prisma.patient.findFirst({
            where: {
                id: req.params.id,
                userId: req.user.id
            }
        });

        if (!patient) return errorResponse(res, 'Patient not found', 404);

        return successResponse(res, 'Patient retrieved successfully', patient);
    } catch (error) {
        next(error);
    }
};

// @desc    Update patient details
// @route   PUT /patients/:id
// @access  Private
const updatePatient = async (req, res, next) => {
    try {
        const { name, age, gender, notes } = req.body;

        const patient = await prisma.patient.findFirst({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (!patient) return errorResponse(res, 'Patient not found', 404);

        const updatedPatient = await prisma.patient.update({
            where: { id: req.params.id },
            data: {
                name: name || patient.name,
                age: age ? parseInt(age) : patient.age,
                gender: gender || patient.gender,
                notes: notes !== undefined ? notes : patient.notes
            }
        });

        return successResponse(res, 'Patient updated successfully', updatedPatient);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete patient
// @route   DELETE /patients/:id
// @access  Private
const deletePatient = async (req, res, next) => {
    try {
        const patient = await prisma.patient.findFirst({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (!patient) return errorResponse(res, 'Patient not found', 404);

        await prisma.patient.delete({
            where: { id: req.params.id }
        });

        return successResponse(res, 'Patient deleted successfully');
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getPatients,
    createPatient,
    getPatientById,
    updatePatient,
    deletePatient
};
