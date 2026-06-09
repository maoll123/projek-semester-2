var express = require('express');
var router = express.Router();
var kategoriModel = require('../model/model_kategori');

function requireAuth(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    }
    req.flash('error', 'Anda harus login untuk mengakses halaman ini.');
    res.redirect('/users/login');
}

router.use(requireAuth);

router.get('/', async function (req, res, next) {
    try {
        const rows = await kategoriModel.getAll();
        if (rows.length === 0) {
            req.flash('info', 'Belum ada kategori dalam database. Silakan tambah.');
        }
        res.render('kategori/index', { data: rows });
    } catch (err) {
        req.flash('error', err);
        res.render('kategori/index', { data: [] });
    }
});


router.get('/create', function (req, res, next) {
    res.render('kategori/create');
});


router.post('/create', async function (req, res, next) {
    const nama = req.body.nama_kategori;
    try {
        await kategoriModel.create({ nama_kategori: nama });
        req.flash('success', 'Kategori berhasil ditambahkan');
        res.redirect('/kategori');
    } catch (err) {
        req.flash('error', err);
        res.redirect('/kategori');
    }
});


router.get('/edit/:id', async function (req, res, next) {
    const id = req.params.id;
    try {
        const rows = await kategoriModel.getById(id);
        if (rows.length === 0) {
            req.flash('error', 'Data tidak ditemukan');
            return res.redirect('/kategori');
        }
        res.render('kategori/edit', { kategori: rows[0] });
    } catch (err) {
        req.flash('error', err);
        res.redirect('/kategori');
    }
});

router.post('/edit/:id', async function (req, res, next) {
    const id = req.params.id;
    const nama = req.body.nama_kategori;
    try {
        await kategoriModel.update(id, { nama_kategori: nama });
        req.flash('success', 'Kategori berhasil diperbarui');
        res.redirect('/kategori');
    } catch (err) {
        req.flash('error', err);
        res.redirect('/kategori');
    }
});


router.get('/delete/:id', async function (req, res, next) {
    const id = req.params.id;
    try {
        await kategoriModel.delete(id);
        req.flash('success', 'Kategori berhasil dihapus');
        res.redirect('/kategori');
    } catch (err) {
        req.flash('error', err);
        res.redirect('/kategori');
    }
});

module.exports = router;