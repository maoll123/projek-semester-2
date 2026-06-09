var express = require('express');
var router = express.Router();
const bcrypt = require('bcrypt');
const userModel = require('../model/model_users');

const saltRounds = 10;

function requireAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  req.flash('error', 'Silakan login dulu');
  res.redirect('/users/login');
}

router.get('/', function(req, res, next) {
  if (req.session && req.session.user) {
    return res.redirect('/users/profile');
  }
  res.redirect('/users/login');
});

router.get('/login', function(req, res, next) {
  if (req.session && req.session.user) {
    return res.redirect('/');
  }
  res.render('auth/login');
});

router.post('/login', async function(req, res, next) {
  const email = req.body.email;
  const password = req.body.password;

  if (!email || !password) {
    req.flash('error', 'Email dan password harus diisi');
    return res.redirect('/users/login');
  }

  try {
    const user = await userModel.findByEmail(email);
    if (!user) {
      req.flash('error', 'Email tidak ditemukan');
      return res.redirect('/users/login');
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      req.flash('error', 'Password salah');
      return res.redirect('/users/login');
    }

    req.session.user = {
      id_user: user.id_user,
      email: user.email,
      name: user.email.split('@')[0],
      role: 'User'
    };

    req.flash('success', 'Login berhasil');
    res.redirect('/');
  } catch (err) {
    req.flash('error', 'Terjadi masalah saat login');
    res.redirect('/users/login');
  }
});

router.get('/register', function(req, res, next) {
  if (req.session && req.session.user) {
    return res.redirect('/');
  }
  res.render('auth/register');
});

router.post('/register', async function(req, res, next) {
  const email = req.body.email;
  const password = req.body.password;
  const confirmPassword = req.body.confirm_password;

  if (!email || !password || !confirmPassword) {
    req.flash('error', 'Semua field harus diisi');
    return res.redirect('/users/register');
  }

  if (password !== confirmPassword) {
    req.flash('error', 'Password dan konfirmasi tidak cocok');
    return res.redirect('/users/register');
  }

  try {
    const existingUser = await userModel.findByEmail(email);
    if (existingUser) {
      req.flash('error', 'Email sudah terdaftar');
      return res.redirect('/users/register');
    }

    const hashedPassword = await bcrypt.hash(password, saltRounds);
    await userModel.create({ email: email, password: hashedPassword });

    req.flash('success', 'Registrasi berhasil. Silakan login.');
    res.redirect('/users/login');
  } catch (err) {
    req.flash('error', 'Terjadi masalah saat registrasi');
    res.redirect('/users/register');
  }
});

router.get('/profile', requireAuth, function(req, res, next) {
  const user = req.session.user;
  res.render('profile', { title: 'Profil Saya', user: user });
});

router.get('/profile/edit', requireAuth, function(req, res, next) {
  const user = req.session.user;
  res.render('users/profile-edit', { title: 'Edit Profil', user: user });
});

router.post('/profile/edit', requireAuth, async function(req, res, next) {
  const user = req.session.user;
  const email = req.body.email;
  const password = req.body.password;
  const confirmPassword = req.body.confirm_password;

  if (!email) {
    req.flash('error', 'Email harus diisi');
    return res.redirect('/users/profile/edit');
  }

  if (password && password !== confirmPassword) {
    req.flash('error', 'Password dan konfirmasi tidak cocok');
    return res.redirect('/users/profile/edit');
  }

  try {
    const updateData = { email: email };
    if (password) {
      updateData.password = await bcrypt.hash(password, saltRounds);
    }

    await userModel.update(user.id_user, updateData);
    req.session.user.email = email;
    req.session.user.name = email.split('@')[0];

    req.flash('success', 'Profil berhasil diperbarui');
    res.redirect('/users/profile');
  } catch (err) {
    req.flash('error', 'Terjadi masalah saat menyimpan profil');
    res.redirect('/users/profile/edit');
  }
});

router.get('/change-password', requireAuth, function(req, res, next) {
  res.render('users/change-password', { title: 'Ganti Password' });
});

router.post('/change-password', requireAuth, async function(req, res, next) {
  const user = req.session.user;
  const currentPassword = req.body.current_password;
  const newPassword = req.body.new_password;
  const confirmPassword = req.body.confirm_password;

  if (!currentPassword || !newPassword || !confirmPassword) {
    req.flash('error', 'Semua field harus diisi');
    return res.redirect('/users/change-password');
  }

  if (newPassword !== confirmPassword) {
    req.flash('error', 'Password baru dan konfirmasi tidak cocok');
    return res.redirect('/users/change-password');
  }

  try {
    const userData = await userModel.getById(user.id_user);
    const match = await bcrypt.compare(currentPassword, userData.password);
    if (!match) {
      req.flash('error', 'Password lama salah');
      return res.redirect('/users/change-password');
    }

    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    await userModel.update(user.id_user, { password: hashedPassword });

    req.flash('success', 'Password berhasil diubah');
    res.redirect('/users/profile');
  } catch (err) {
    req.flash('error', 'Terjadi masalah saat mengubah password');
    res.redirect('/users/change-password');
  }
});

module.exports = router;
