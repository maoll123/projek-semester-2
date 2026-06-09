var express = require('express');
var router = express.Router();
var kategoriModel = require('../../model/model_kategori');
const verifyToken = require('../../config/middleware/jwt');

/**
 * @route GET /api/kategori
 * @desc Get all categories
 * @returns {Array} Array of all categories
 */
router.get('/', async function (req, res) {
    try {
        const rows = await kategoriModel.getAll();
        res.status(200).json({
            success: true,
            message: 'Data kategori berhasil diambil',
            data: rows,
            total: rows.length
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data kategori',
            error: err.message
        });
    }
});

/**
 * @route GET /api/kategori/:id
 * @desc Get category by ID
 * @param {Number} id - Category ID
 * @returns {Object} Category data
 */
router.get('/:id', async function (req, res) {
    const id = req.params.id;
    
    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID kategori tidak valid',
            data: null
        });
    }

    try {
        const rows = await kategoriModel.getById(id);
        
        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Kategori tidak ditemukan',
                data: null
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data kategori berhasil diambil',
            data: rows[0]
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data kategori',
            error: err.message
        });
    }
});

/**
 * @route POST /api/kategori
 * @desc Create new category
 * @body {String} nama_kategori - Category name
 * @returns {Object} Created category data
 */
router.post('/', async function (req, res) {
    const { nama_kategori } = req.body;

    // Validation
    if (!nama_kategori || nama_kategori.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Nama kategori harus diisi',
            data: null
        });
    }

    try {
        const result = await kategoriModel.create({ 
            nama_kategori: nama_kategori.trim() 
        });
        
        res.status(201).json({
            success: true,
            message: 'Kategori berhasil ditambahkan',
            data: {
                id_kategori: result.insertId,
                nama_kategori: nama_kategori.trim()
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal menambahkan kategori',
            error: err.message
        });
    }
});

/**
 * @route PUT /api/kategori/:id
 * @desc Update category
 * @param {Number} id - Category ID
 * @body {String} nama_kategori - New category name
 * @returns {Object} Updated category data
 */
router.put('/:id', async function (req, res) {
    const id = req.params.id;
    const { nama_kategori } = req.body;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID kategori tidak valid',
            data: null
        });
    }

    if (!nama_kategori || nama_kategori.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Nama kategori harus diisi',
            data: null
        });
    }

    try {
        // Check if category exists
        const existing = await kategoriModel.getById(id);
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Kategori tidak ditemukan',
                data: null
            });
        }

        await kategoriModel.update(id, { 
            nama_kategori: nama_kategori.trim() 
        });

        res.status(200).json({
            success: true,
            message: 'Kategori berhasil diperbarui',
            data: {
                id_kategori: id,
                nama_kategori: nama_kategori.trim()
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal memperbarui kategori',
            error: err.message
        });
    }
});

/**
 * @route DELETE /api/kategori/:id
 * @desc Delete category
 * @param {Number} id - Category ID
 * @returns {Object} Success message
 */
router.delete('/:id', async function (req, res) {
    const id = req.params.id;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID kategori tidak valid',
            data: null
        });
    }

    try {
        // Check if category exists
        const existing = await kategoriModel.getById(id);
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Kategori tidak ditemukan',
                data: null
            });
        }

        await kategoriModel.delete(id);

        res.status(200).json({
            success: true,
            message: 'Kategori berhasil dihapus',
            data: {
                id_kategori: id
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal menghapus kategori',
            error: err.message
        });
    }
});

module.exports = router;
