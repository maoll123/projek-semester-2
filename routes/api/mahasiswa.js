var express = require('express');
var router = express.Router();
var mahasiswaModel = require('../../model/model_mahasiswa');

/**
 * @route GET /api/mahasiswa
 * @desc Get all students
 * @returns {Array} Array of all students
 */
router.get('/', async function (req, res) {
    try {
        const rows = await mahasiswaModel.getAll();
        res.status(200).json({
            success: true,
            message: 'Data mahasiswa berhasil diambil',
            data: rows,
            total: rows.length
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data mahasiswa',
            error: err.message
        });
    }
});

/**
 * @route GET /api/mahasiswa/:id
 * @desc Get student by ID
 * @param {Number} id - Student ID
 * @returns {Object} Student data
 */
router.get('/:id', async function (req, res) {
    const id = req.params.id;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID mahasiswa tidak valid',
            data: null
        });
    }

    try {
        const rows = await mahasiswaModel.getById(id);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Mahasiswa tidak ditemukan',
                data: null
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data mahasiswa berhasil diambil',
            data: rows[0]
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data mahasiswa',
            error: err.message
        });
    }
});

/**
 * @route POST /api/mahasiswa
 * @desc Create new student
 * @body {String} nrp - Student registration number
 * @body {String} nama - Student name
 * @body {String} jenis_kelamin - Gender (L/P)
 * @body {String} [foto_mahasiswa] - Student photo filename
 * @returns {Object} Created student data
 */
router.post('/', async function (req, res) {
    const { nrp, nama, jenis_kelamin, foto_mahasiswa } = req.body;

    // Validation
    if (!nrp || nrp.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'NRP mahasiswa harus diisi',
            data: null
        });
    }

    if (!nama || nama.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Nama mahasiswa harus diisi',
            data: null
        });
    }

    if (!jenis_kelamin || !['L', 'P'].includes(jenis_kelamin.toUpperCase())) {
        return res.status(400).json({
            success: false,
            message: 'Jenis kelamin harus L (Laki-laki) atau P (Perempuan)',
            data: null
        });
    }

    try {
        const result = await mahasiswaModel.create({
            nrp: nrp.trim(),
            nama: nama.trim(),
            jenis_kelamin: jenis_kelamin.toUpperCase(),
            foto_mahasiswa: foto_mahasiswa || null
        });

        res.status(201).json({
            success: true,
            message: 'Mahasiswa berhasil ditambahkan',
            data: {
                id_mahasiswa: result.insertId,
                nrp: nrp.trim(),
                nama: nama.trim(),
                jenis_kelamin: jenis_kelamin.toUpperCase(),
                foto_mahasiswa: foto_mahasiswa || null
            }
        });
    } catch (err) {
        // Check for duplicate NRP
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                success: false,
                message: 'NRP sudah terdaftar',
                data: null
            });
        }

        res.status(500).json({
            success: false,
            message: 'Gagal menambahkan mahasiswa',
            error: err.message
        });
    }
});

/**
 * @route PUT /api/mahasiswa/:id
 * @desc Update student
 * @param {Number} id - Student ID
 * @body {String} nrp - Student registration number
 * @body {String} nama - Student name
 * @body {String} jenis_kelamin - Gender (L/P)
 * @body {String} [foto_mahasiswa] - Student photo filename
 * @returns {Object} Updated student data
 */
router.put('/:id', async function (req, res) {
    const id = req.params.id;
    const { nrp, nama, jenis_kelamin, foto_mahasiswa } = req.body;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID mahasiswa tidak valid',
            data: null
        });
    }

    if (!nrp || nrp.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'NRP mahasiswa harus diisi',
            data: null
        });
    }

    if (!nama || nama.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Nama mahasiswa harus diisi',
            data: null
        });
    }

    if (!jenis_kelamin || !['L', 'P'].includes(jenis_kelamin.toUpperCase())) {
        return res.status(400).json({
            success: false,
            message: 'Jenis kelamin harus L (Laki-laki) atau P (Perempuan)',
            data: null
        });
    }

    try {
        // Check if student exists
        const existing = await mahasiswaModel.getById(id);
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Mahasiswa tidak ditemukan',
                data: null
            });
        }

        await mahasiswaModel.update(id, {
            nrp: nrp.trim(),
            nama: nama.trim(),
            jenis_kelamin: jenis_kelamin.toUpperCase(),
            foto_mahasiswa: foto_mahasiswa || existing[0].foto_mahasiswa
        });

        res.status(200).json({
            success: true,
            message: 'Mahasiswa berhasil diperbarui',
            data: {
                id_mahasiswa: parseInt(id),
                nrp: nrp.trim(),
                nama: nama.trim(),
                jenis_kelamin: jenis_kelamin.toUpperCase(),
                foto_mahasiswa: foto_mahasiswa || existing[0].foto_mahasiswa
            }
        });
    } catch (err) {
        // Check for duplicate NRP
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                success: false,
                message: 'NRP sudah terdaftar',
                data: null
            });
        }

        res.status(500).json({
            success: false,
            message: 'Gagal memperbarui mahasiswa',
            error: err.message
        });
    }
});

/**
 * @route DELETE /api/mahasiswa/:id
 * @desc Delete student
 * @param {Number} id - Student ID
 * @returns {Object} Success message
 */
router.delete('/:id', async function (req, res) {
    const id = req.params.id;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID mahasiswa tidak valid',
            data: null
        });
    }

    try {
        // Check if student exists
        const existing = await mahasiswaModel.getById(id);
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Mahasiswa tidak ditemukan',
                data: null
            });
        }

        await mahasiswaModel.delete(id);

        res.status(200).json({
            success: true,
            message: 'Mahasiswa berhasil dihapus',
            data: {
                id_mahasiswa: parseInt(id)
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal menghapus mahasiswa',
            error: err.message
        });
    }
});

module.exports = router;
