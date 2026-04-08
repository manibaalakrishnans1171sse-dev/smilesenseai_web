const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../utils/prisma');
const { successResponse, errorResponse } = require('../utils/response');

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register new user
// @route   POST /auth/register
// @access  Public
const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        console.log('Registration attempt for:', email);

        if (!name || !email || !password) {
            console.log('Missing fields:', { name: !!name, email: !!email, password: !!password });
            return errorResponse(res, 'Please add all fields', 400);
        }

        // Check if user exists
        console.log('Checking if user exists...');
        const userExists = await prisma.user.findUnique({
            where: { email },
        });

        if (userExists) {
            console.log('User already exists:', email);
            return errorResponse(res, 'User already exists', 400);
        }

        // Hash password
        console.log('Hashing password...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        console.log('Creating user in database...');
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true
            }
        });

        if (user) {
            console.log('User created successfully:', user.id);
            return successResponse(res, 'User registered successfully', {
                ...user,
                token: generateToken(user.id),
            }, 201);
        } else {
            console.log('User creation returned null');
            return errorResponse(res, 'Invalid user data', 400);
        }
    } catch (error) {
        console.error('Registration Error:', error);
        next(error);
    }
};

// @desc    Authenticate a user
// @route   POST /auth/login
// @access  Public
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        console.log('Login attempt for:', email);

        if (!email || !password) {
            return errorResponse(res, 'Please provide email and password', 400);
        }

        // Check for user email
        console.log('Finding user in database...');
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            console.log('User not found:', email);
            return errorResponse(res, 'Invalid credentials', 401);
        }

        console.log('Comparing passwords...');
        const isMatch = await bcrypt.compare(password, user.password);
        console.log('Password match:', isMatch);

        if (isMatch) {
            console.log('Login successful for:', user.id);
            return successResponse(res, 'Login successful', {
                id: user.id,
                name: user.name,
                email: user.email,
                token: generateToken(user.id),
            });
        } else {
            console.log('Password mismatch for:', email);
            return errorResponse(res, 'Invalid credentials', 401);
        }
    } catch (error) {
        console.error('Login Error:', error);
        next(error);
    }
};

// @desc    Get user data
// @route   GET /auth/me
// @access  Private
const getMe = async (req, res, next) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: { id: true, name: true, email: true, role: true }
        });

        return successResponse(res, 'User data retrieved', user);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUser,
    loginUser,
    getMe,
};
