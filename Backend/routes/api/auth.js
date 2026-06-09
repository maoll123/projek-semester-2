var express = require('express');
var router = express.Router();
var userModel = require('../../model/model_users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const verifyToken = require('../../config/middleware/jwt');

require('dotenv').config();
const saltRounds = 10;

/**
 * @route POST /api/auth/register
 * @desc Register new user and return JWT token
 * @access Public
 * @param {String} email - User email
 * @param {String} password - User password (min 6 characters)
 * @returns {Object} { success, message, data: { id_user, email, token } }
 */
router.post('/register', async function (req, res) {
    try {
        const { email, password } = req.body;

        // ====== VALIDATION ======
        if (!email || email.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Email harus diisi',
                data: null
            });
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Format email tidak valid',
                data: null
            });
        }

        if (!password || password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Password minimal 6 karakter',
                data: null
            });
        }

        // Check if email already exists
        const existingUser = await userModel.findByEmail(email.trim().toLowerCase());
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email sudah terdaftar',
                data: null
            });
        }

        // ====== CREATE USER ======
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const result = await userModel.create({
            email: email.trim().toLowerCase(),
            password: hashedPassword
        });

        // ====== GENERATE JWT TOKEN ======
        const token = jwt.sign(
            {
                id_user: result.insertId,
                email: email.trim().toLowerCase()
            },
            process.env.JWT_SECRET || 'your_secret_key_here',
            { expiresIn: process.env.JWT_EXPIRE || '24h' }
        );

        res.status(201).json({
            success: true,
            message: 'Registrasi berhasil! Token telah dibuat.',
            data: {
                id_user: result.insertId,
                email: email.trim().toLowerCase(),
                token: token,
                expiresIn: '24h'
            }
        });

    } catch (err) {
        console.error('Register Error:', err);
        res.status(500).json({
            success: false,
            message: 'Gagal mendaftarkan pengguna',
            error: err.message
        });
    }
});

/**
 * @route POST /api/auth/login
 * @desc Login user and return JWT token
 * @access Public
 * @param {String} email - User email
 * @param {String} password - User password
 * @returns {Object} { success, message, data: { id_user, email, token } }
 */
router.post('/login', async function (req, res) {
    try {
        const { email, password } = req.body;

        // ====== VALIDATION ======
        if (!email || email.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Email harus diisi',
                data: null
            });
        }

        if (!password || password === '') {
            return res.status(400).json({
                success: false,
                message: 'Password harus diisi',
                data: null
            });
        }

        // ====== FIND USER ======
        const user = await userModel.findByEmail(email.trim().toLowerCase());
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Email atau password salah',
                data: null
            });
        }

        // ====== VERIFY PASSWORD ======
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({
                success: false,
                message: 'Email atau password salah',
                data: null
            });
        }

        // ====== GENERATE JWT TOKEN ======
        const token = jwt.sign(
            {
                id_user: user.id_user,
                email: user.email
            },
            process.env.JWT_SECRET || 'your_secret_key_here',
            { expiresIn: process.env.JWT_EXPIRE || '24h' }
        );

        // Remove password from response
        const { password: _, ...userWithoutPassword } = user;

        res.status(200).json({
            success: true,
            message: 'Login berhasil!',
            data: {
                user: userWithoutPassword,
                token: token,
                expiresIn: '24h'
            }
        });

    } catch (err) {
        console.error('Login Error:', err);
        res.status(500).json({
            success: false,
            message: 'Gagal melakukan login',
            error: err.message
        });
    }
});

/**
 * @route GET /api/auth/profile
 * @desc Get current user profile (Protected Route)
 * @access Private (Requires JWT Token)
 * @header Authorization: Bearer <token>
 * @returns {Object} Current user data without password
 */
router.get('/profile', verifyToken, async function (req, res) {
    try {
        const user = await userModel.getById(req.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Pengguna tidak ditemukan',
                data: null
            });
        }

        // Remove password from response
        const { password: _, ...userWithoutPassword } = user;

        res.status(200).json({
            success: true,
            message: 'Profile berhasil diambil',
            data: userWithoutPassword
        });

    } catch (err) {
        console.error('Profile Error:', err);
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil profile',
            error: err.message
        });
    }
});

/**
 * @route POST /api/auth/refresh-token
 * @desc Refresh JWT token
 * @access Private (Requires JWT Token)
 * @header Authorization: Bearer <token>
 * @returns {Object} New JWT token
 */
router.post('/refresh-token', verifyToken, async function (req, res) {
    try {
        const user = await userModel.getById(req.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Pengguna tidak ditemukan',
                data: null
            });
        }

        // Generate new token
        const newToken = jwt.sign(
            {
                id_user: user.id_user,
                email: user.email
            },
            process.env.JWT_SECRET || 'your_secret_key_here',
            { expiresIn: process.env.JWT_EXPIRE || '24h' }
        );

        res.status(200).json({
            success: true,
            message: 'Token berhasil di-refresh',
            data: {
                token: newToken,
                expiresIn: '24h'
            }
        });

    } catch (err) {
        console.error('Refresh Token Error:', err);
        res.status(500).json({
            success: false,
            message: 'Gagal me-refresh token',
            error: err.message
        });
    }
});

/**
 * @route POST /api/auth/logout
 * @desc Logout user (Token invalidation on client-side)
 * @access Private (Requires JWT Token)
 * @header Authorization: Bearer <token>
 * @returns {Object} Logout success message
 */
router.post('/logout', verifyToken, function (req, res) {
    res.status(200).json({
        success: true,
        message: 'Logout berhasil! Silakan hapus token di sisi client.'
    });
});

module.exports = router;
