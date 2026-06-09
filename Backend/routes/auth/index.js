var express = require('express');
var router = express.Router();
var userModel = require('../../model/model_users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

require('dotenv').config();
const saltRounds = 10;

/**
 * @route GET /auth/register
 * @desc Show register form
 */
router.get('/register', function (req, res) {
    res.render('auth/register', {
        title: 'Daftar Akun Baru',
        layout: false
    });
});

/**
 * @route POST /auth/register
 * @desc Register new user
 */
router.post('/register', async function (req, res) {
    try {
        const { email, password, passwordConfirm } = req.body;

        // ====== VALIDATION ======
        if (!email || email.trim() === '') {
            req.flash('error', 'Email harus diisi');
            return res.redirect('/auth/register');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            req.flash('error', 'Format email tidak valid');
            return res.redirect('/auth/register');
        }

        if (!password || password.length < 6) {
            req.flash('error', 'Password minimal 6 karakter');
            return res.redirect('/auth/register');
        }

        if (password !== passwordConfirm) {
            req.flash('error', 'Password tidak cocok');
            return res.redirect('/auth/register');
        }

        // Check existing user
        const existingUser = await userModel.findByEmail(email.trim().toLowerCase());
        if (existingUser) {
            req.flash('error', 'Email sudah terdaftar');
            return res.redirect('/auth/register');
        }

        // ====== CREATE USER ======
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        await userModel.create({
            email: email.trim().toLowerCase(),
            password: hashedPassword
        });

        req.flash('success', 'Registrasi berhasil! Silakan login.');
        res.redirect('/auth/login');

    } catch (err) {
        console.error('Register Error:', err);
        req.flash('error', 'Terjadi kesalahan saat registrasi');
        res.redirect('/auth/register');
    }
});

/**
 * @route GET /auth/login
 * @desc Show login form
 */
router.get('/login', function (req, res) {
    res.render('auth/login', {
        title: 'Login Akun',
        layout: false
    });
});

/**
 * @route POST /auth/login
 * @desc Login user
 */
router.post('/login', async function (req, res) {
    try {
        const { email, password } = req.body;

        // ====== VALIDATION ======
        if (!email || email.trim() === '') {
            req.flash('error', 'Email harus diisi');
            return res.redirect('/auth/login');
        }

        if (!password || password === '') {
            req.flash('error', 'Password harus diisi');
            return res.redirect('/auth/login');
        }

        // ====== FIND USER ======
        const user = await userModel.findByEmail(email.trim().toLowerCase());
        if (!user) {
            req.flash('error', 'Email atau password salah');
            return res.redirect('/auth/login');
        }

        // ====== VERIFY PASSWORD ======
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            req.flash('error', 'Email atau password salah');
            return res.redirect('/auth/login');
        }

        // ====== CREATE SESSION & JWT TOKEN ======
        req.session.user = {
            id_user: user.id_user,
            email: user.email
        };

        // Generate JWT token
        const token = jwt.sign(
            {
                id_user: user.id_user,
                email: user.email
            },
            process.env.JWT_SECRET || 'your_secret_key_here',
            { expiresIn: process.env.JWT_EXPIRE || '24h' }
        );

        // Store token in session
        req.session.token = token;

        req.flash('success', `Selamat datang kembali, ${user.email}!`);
        res.redirect('/');

    } catch (err) {
        console.error('Login Error:', err);
        req.flash('error', 'Terjadi kesalahan saat login');
        res.redirect('/auth/login');
    }
});

/**
 * @route GET /auth/logout
 * @desc Logout user
 */
router.get('/logout', function (req, res) {
    req.session.destroy(function(err) {
        if (err) {
            console.error('Logout Error:', err);
        }
        req.flash('success', 'Logout berhasil');
        res.redirect('/');
    });
});

module.exports = router;
