var express = require('express');
var router = express.Router();

var produkModel = require('../model/model_produk');
var kategoriModel = require('../model/model_kategori');
const fs = require('fs');
const multer = require('multer');
const path = require('path');

function requireAuth(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    }
    req.flash('error', 'Anda harus login untuk mengakses halaman ini.');
    res.redirect('/users/login');
}

router.use(requireAuth);

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images')
    },
    filename: (req, file, cb) => {
        console.log(file)
        cb(null, Date.now() + path.extname(file.originalname))
    }
})

const upload = multer({storage : storage});

// list all products
router.get('/', async function (req, res, next) {
    try {
        const rows = await produkModel.getAll();
        res.render('produk/index', { data: rows });
    } catch (err) {
        req.flash('error', err);
        res.render('produk/index', { data: [] });
    }
});

// show create form
router.get('/create', async function (req, res, next) {
    try {
        const cats = await kategoriModel.getAll();
        res.render('produk/create', { categories: cats });
    } catch (err) {
        req.flash('error', err);
        res.redirect('/produk');
    }
});

// handle create submission
router.post('/create', upload.single('gambar_produk'), async function (req, res, next) {
    const nama = req.body.nama_produk;
    const harga = req.body.harga;
    const kategori = req.body.id_kategori;
    const gambar = req.file ? req.file.filename : null;
    try {
        await produkModel.create({
            nama_produk: nama,
            harga: harga,
            id_kategori: kategori,
            gambar_produk: gambar
        });
        req.flash('success', 'Produk berhasil ditambahkan');
        res.redirect('/produk');
    } catch (err) {
        req.flash('error', err);
        res.redirect('/produk');
    }
});

// show edit form
router.get('/edit/:id', async function (req, res, next) {
    const id = req.params.id;
    try {
        const rows = await produkModel.getById(id);
        if (rows.length === 0) {
            req.flash('error', 'Data tidak ditemukan');
            return res.redirect('/produk');
        }
        const cats = await kategoriModel.getAll();
        res.render('produk/edit', { produkt: rows[0], categories: cats });
    } catch (err) {
        req.flash('error', err);
        res.redirect('/produk');
    }
});

// handle edit submission
router.post('/edit/:id', upload.single('gambar_produk'), async function (req, res, next) {
    const id = req.params.id;
    const nama = req.body.nama_produk;
    const harga = req.body.harga;
    const kategori = req.body.id_kategori;
    const gambar = req.file ? req.file.filename : req.body.gambar_lama;
    try {
        // Jika ada gambar baru, hapus gambar lama
        if (req.file && req.body.gambar_lama) {
            const oldImagePath = path.join(__dirname, '../public/images/', req.body.gambar_lama);
            try {
                fs.unlinkSync(oldImagePath);
                console.log('Gambar lama berhasil dihapus:', oldImagePath);
            } catch (fileErr) {
                console.log('Error menghapus gambar lama:', fileErr.message);
            }
        }

        await produkModel.update(id, {
            nama_produk: nama,
            harga: harga,
            id_kategori: kategori,
            gambar_produk: gambar
        });
        req.flash('success', 'Produk berhasil diperbarui');
        res.redirect('/produk');
    } catch (err) {
        req.flash('error', err);
        res.redirect('/produk');
    }
});

// delete record
router.get('/delete/:id', async function (req, res, next) {
    const id = req.params.id;
    try {
        // Get produk data first to get image filename
        const produk = await produkModel.getById(id);

        if (produk.length > 0 && produk[0].gambar_produk) {
            // Delete image file from public/images
            const imagePath = path.join(__dirname, '../public/images/', produk[0].gambar_produk);
            try {
                fs.unlinkSync(imagePath);
                console.log('Gambar produk berhasil dihapus:', imagePath);
            } catch (fileErr) {
                console.log('Error menghapus file gambar:', fileErr.message);
            }
        }

        // Delete record from database
        await produkModel.delete(id);
        req.flash('success', 'Produk berhasil dihapus');
        res.redirect('/produk');
    } catch (err) {
        req.flash('error', err);
        res.redirect('/produk');
    }
});

module.exports = router;
