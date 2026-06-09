var express = require('express');
var router = express.Router();
var userModel = require('../../model/model_users');
const bcrypt = require('bcrypt');

const saltRounds = 10;

/**
 * @route GET /api/users
 * @desc Get all users (without passwords)
 * @returns {Array} Array of all users without password field
 */
router.get('/', async function (req, res) {
    try {
        const rows = await userModel.getAll();

        // Remove password field from response
        const users = rows.map(user => {
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        });

        res.status(200).json({
            success: true,
            message: 'Data pengguna berhasil diambil',
            data: users,
            total: users.length
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data pengguna',
            error: err.message
        });
    }
});

/**
 * @route GET /api/users/:id
 * @desc Get user by ID (without password)
 * @param {Number} id - User ID
 * @returns {Object} User data without password
 */
router.get('/:id', async function (req, res) {
    const id = req.params.id;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID pengguna tidak valid',
            data: null
        });
    }

    try {
        const user = await userModel.getById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Pengguna tidak ditemukan',
                data: null
            });
        }

        // Remove password field from response
        const { password, ...userWithoutPassword } = user;

        res.status(200).json({
            success: true,
            message: 'Data pengguna berhasil diambil',
            data: userWithoutPassword
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data pengguna',
            error: err.message
        });
    }
});

/**
 * @route POST /api/users/register
 * @desc Register new user
 * @body {String} email - User email
 * @body {String} password - User password (min 6 characters)
 * @returns {Object} Created user data without password
 */
router.post('/register', async function (req, res) {
    const { email, password } = req.body;

    // Validation
    if (!email || email.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Email harus diisi',
            data: null
        });
    }

    // Basic email validation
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

    try {
        // Check if email already exists
        const existingUser = await userModel.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email sudah terdaftar',
                data: null
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create user
        const result = await userModel.create({
            email: email.trim().toLowerCase(),
            password: hashedPassword
        });

        res.status(201).json({
            success: true,
            message: 'Pengguna berhasil didaftarkan',
            data: {
                id_user: result.insertId,
                email: email.trim().toLowerCase()
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal mendaftarkan pengguna',
            error: err.message
        });
    }
});

/**
 * @route POST /api/users/login
 * @desc Login user
 * @body {String} email - User email
 * @body {String} password - User password
 * @returns {Object} User data without password and login status
 */
router.post('/login', async function (req, res) {
    const { email, password } = req.body;

    // Validation
    if (!email || email.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Email harus diisi',
            data: null
        });
    }

    if (!password) {
        return res.status(400).json({
            success: false,
            message: 'Password harus diisi',
            data: null
        });
    }

    try {
        // Find user by email
        const user = await userModel.findByEmail(email.trim().toLowerCase());
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Email atau password salah',
                data: null
            });
        }

        // Check password
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({
                success: false,
                message: 'Email atau password salah',
                data: null
            });
        }

        // Remove password from response
        const { password: _, ...userWithoutPassword } = user;

        res.status(200).json({
            success: true,
            message: 'Login berhasil',
            data: {
                user: userWithoutPassword,
                token: 'login-successful' // In a real app, you'd generate a JWT token here
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal melakukan login',
            error: err.message
        });
    }
});

/**
 * @route PUT /api/users/:id
 * @desc Update user
 * @param {Number} id - User ID
 * @body {String} email - New email
 * @body {String} [password] - New password (optional)
 * @returns {Object} Updated user data without password
 */
router.put('/:id', async function (req, res) {
    const id = req.params.id;
    const { email, password } = req.body;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID pengguna tidak valid',
            data: null
        });
    }

    if (!email || email.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Email harus diisi',
            data: null
        });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Format email tidak valid',
            data: null
        });
    }

    try {
        // Check if user exists
        const existing = await userModel.getById(id);
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: 'Pengguna tidak ditemukan',
                data: null
            });
        }

        // Check if new email is already taken by another user
        const emailCheck = await userModel.findByEmail(email.trim().toLowerCase());
        if (emailCheck && emailCheck.id_user !== parseInt(id)) {
            return res.status(400).json({
                success: false,
                message: 'Email sudah digunakan pengguna lain',
                data: null
            });
        }

        // Prepare update data
        const updateData = {
            email: email.trim().toLowerCase()
        };

        // Hash new password if provided
        if (password) {
            if (password.length < 6) {
                return res.status(400).json({
                    success: false,
                    message: 'Password minimal 6 karakter',
                    data: null
                });
            }
            updateData.password = await bcrypt.hash(password, saltRounds);
        }

        await userModel.update(id, updateData);

        res.status(200).json({
            success: true,
            message: 'Pengguna berhasil diperbarui',
            data: {
                id_user: parseInt(id),
                email: email.trim().toLowerCase()
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal memperbarui pengguna',
            error: err.message
        });
    }
});

/**
 * @route DELETE /api/users/:id
 * @desc Delete user
 * @param {Number} id - User ID
 * @returns {Object} Success message
 */
router.delete('/:id', async function (req, res) {
    const id = req.params.id;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID pengguna tidak valid',
            data: null
        });
    }

    try {
        // Check if user exists
        const existing = await userModel.getById(id);
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: 'Pengguna tidak ditemukan',
                data: null
            });
        }

        await userModel.delete(id);

        res.status(200).json({
            success: true,
            message: 'Pengguna berhasil dihapus',
            data: {
                id_user: parseInt(id)
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal menghapus pengguna',
            error: err.message
        });
    }
});

module.exports = router;
