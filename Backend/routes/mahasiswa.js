var express = require('express');
var router = express.Router();

var mahasiswaModel = require('../model/model_mahasiswa');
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
        cb(null, Date.now() + path.extname(file.originalname))
    }
})

const upload = multer({storage : storage});

// list all mahasiswa
router.get('/', async function (req, res, next) {
    try {
        const rows = await mahasiswaModel.getAll();
        const data = rows.map(row => {
            if (row.foto_mahasiswa) {
                const imagePath = path.join(__dirname, '../public/images/', row.foto_mahasiswa);
                if (!fs.existsSync(imagePath)) {
                    console.log('Foto mahasiswa tidak ditemukan:', imagePath);
                    return Object.assign({}, row, { foto_mahasiswa: null });
                }
            }
            return row;
        });
        res.render('mahasiswa/index', { data: data });
    } catch (err) {
        req.flash('error', err.message);
        res.render('mahasiswa/index', { data: [] });
    }
});

// show create form
router.get('/create', function (req, res, next) {
    res.render('mahasiswa/create');
});

// handle create submission
router.post('/create', upload.single('foto_mahasiswa'), async function (req, res, next) {
    const nrp = req.body.nrp;
    const nama = req.body.nama;
    const jenis_kelamin = req.body.jenis_kelamin;
    const foto = req.file ? req.file.filename : null;

    try {
        await mahasiswaModel.create({
            nrp: nrp,
            nama: nama,
            jenis_kelamin: jenis_kelamin,
            foto_mahasiswa: foto
        });
        req.flash('success', 'Mahasiswa berhasil ditambahkan');
        res.redirect('/mahasiswa');
    } catch (err) {
        req.flash('error', err.message);
        res.redirect('/mahasiswa/create');
    }
});

// show edit form
router.get('/edit/:id', async function (req, res, next) {
    const id = req.params.id;
    try {
        const rows = await mahasiswaModel.getById(id);
        if (rows.length === 0) {
            req.flash('error', 'Mahasiswa tidak ditemukan');
            return res.redirect('/mahasiswa');
        }
        res.render('mahasiswa/edit', { data: rows[0] });
    } catch (err) {
        req.flash('error', err.message);
        res.redirect('/mahasiswa');
    }
});

// handle edit submission
router.post('/edit/:id', upload.single('foto_mahasiswa'), async function (req, res, next) {
    const id = req.params.id;
    const nrp = req.body.nrp;
    const nama = req.body.nama;
    const jenis_kelamin = req.body.jenis_kelamin;
    const foto = req.file ? req.file.filename : req.body.foto_lama;

    try {
        // Jika ada foto baru, hapus foto lama
        if (req.file && req.body.foto_lama) {
            const oldImagePath = path.join(__dirname, '../public/images/', req.body.foto_lama);
            try {
                fs.unlinkSync(oldImagePath);
                console.log('Foto lama berhasil dihapus:', oldImagePath);
            } catch (fileErr) {
                console.log('Error menghapus foto lama:', fileErr.message);
            }
        }

        await mahasiswaModel.update(id, {
            nrp: nrp,
            nama: nama,
            jenis_kelamin: jenis_kelamin,
            foto_mahasiswa: foto
        });
        req.flash('success', 'Mahasiswa berhasil diupdate');
        res.redirect('/mahasiswa');
    } catch (err) {
        req.flash('error', err.message);
        res.redirect('/mahasiswa/edit/' + id);
    }
});

// handle delete
router.get('/delete/:id', async function (req, res, next) {
    const id = req.params.id;
    try {
        const rows = await mahasiswaModel.getById(id);
        if (rows.length === 0) {
            req.flash('error', 'Mahasiswa tidak ditemukan');
            return res.redirect('/mahasiswa');
        }
        // hapus file foto jika ada
        if (rows[0].foto_mahasiswa) {
            const imagePath = path.join(__dirname, '../public/images/', rows[0].foto_mahasiswa);
            try {
                fs.unlinkSync(imagePath);
                console.log('Foto berhasil dihapus:', imagePath);
            } catch (fileErr) {
                console.log('Error menghapus file foto:', fileErr.message);
            }
        }
        await mahasiswaModel.delete(id);
        req.flash('success', 'Mahasiswa berhasil dihapus');
        res.redirect('/mahasiswa');
    } catch (err) {
        req.flash('error', err.message);
        res.redirect('/mahasiswa');
    }
});

module.exports = router;
