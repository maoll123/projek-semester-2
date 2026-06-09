var express = require('express');
var router = express.Router();
var produkModel = require('../../model/model_produk');
var kategoriModel = require('../../model/model_kategori');

/**
 * @route GET /api/produk
 * @desc Get all products with category information
 * @returns {Array} Array of all products
 */
router.get('/', async function (req, res) {
    try {
        const rows = await produkModel.getAll();
        res.status(200).json({
            success: true,
            message: 'Data produk berhasil diambil',
            data: rows,
            total: rows.length
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data produk',
            error: err.message
        });
    }
});

/**
 * @route GET /api/produk/:id
 * @desc Get product by ID
 * @param {Number} id - Product ID
 * @returns {Object} Product data with category
 */
router.get('/:id', async function (req, res) {
    const id = req.params.id;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID produk tidak valid',
            data: null
        });
    }

    try {
        const rows = await produkModel.getById(id);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan',
                data: null
            });
        }

        // Get category information
        const product = rows[0];
        if (product.id_kategori) {
            const category = await kategoriModel.getById(product.id_kategori);
            if (category.length > 0) {
                product.nama_kategori = category[0].nama_kategori;
            }
        }

        res.status(200).json({
            success: true,
            message: 'Data produk berhasil diambil',
            data: product
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data produk',
            error: err.message
        });
    }
});

/**
 * @route POST /api/produk
 * @desc Create new product
 * @body {String} nama_produk - Product name
 * @body {Number} harga - Product price
 * @body {Number} id_kategori - Category ID
 * @body {String} [gambar_produk] - Product image filename
 * @returns {Object} Created product data
 */
router.post('/', async function (req, res) {
    const { nama_produk, harga, id_kategori, gambar_produk } = req.body;

    // Validation
    if (!nama_produk || nama_produk.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Nama produk harus diisi',
            data: null
        });
    }

    if (!harga || isNaN(harga) || harga <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Harga produk harus berupa angka positif',
            data: null
        });
    }

    if (!id_kategori || isNaN(id_kategori)) {
        return res.status(400).json({
            success: false,
            message: 'ID kategori harus diisi dan valid',
            data: null
        });
    }

    try {
        // Check if category exists
        const category = await kategoriModel.getById(id_kategori);
        if (category.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Kategori tidak ditemukan',
                data: null
            });
        }

        const result = await produkModel.create({
            nama_produk: nama_produk.trim(),
            harga: parseFloat(harga),
            id_kategori: parseInt(id_kategori),
            gambar_produk: gambar_produk || null
        });

        res.status(201).json({
            success: true,
            message: 'Produk berhasil ditambahkan',
            data: {
                id_produk: result.insertId,
                nama_produk: nama_produk.trim(),
                harga: parseFloat(harga),
                id_kategori: parseInt(id_kategori),
                gambar_produk: gambar_produk || null,
                nama_kategori: category[0].nama_kategori
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal menambahkan produk',
            error: err.message
        });
    }
});

/**
 * @route PUT /api/produk/:id
 * @desc Update product
 * @param {Number} id - Product ID
 * @body {String} nama_produk - Product name
 * @body {Number} harga - Product price
 * @body {Number} id_kategori - Category ID
 * @body {String} [gambar_produk] - Product image filename
 * @returns {Object} Updated product data
 */
router.put('/:id', async function (req, res) {
    const id = req.params.id;
    const { nama_produk, harga, id_kategori, gambar_produk } = req.body;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID produk tidak valid',
            data: null
        });
    }

    if (!nama_produk || nama_produk.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Nama produk harus diisi',
            data: null
        });
    }

    if (!harga || isNaN(harga) || harga <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Harga produk harus berupa angka positif',
            data: null
        });
    }

    if (!id_kategori || isNaN(id_kategori)) {
        return res.status(400).json({
            success: false,
            message: 'ID kategori harus diisi dan valid',
            data: null
        });
    }

    try {
        // Check if product exists
        const existing = await produkModel.getById(id);
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan',
                data: null
            });
        }

        // Check if category exists
        const category = await kategoriModel.getById(id_kategori);
        if (category.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Kategori tidak ditemukan',
                data: null
            });
        }

        await produkModel.update(id, {
            nama_produk: nama_produk.trim(),
            harga: parseFloat(harga),
            id_kategori: parseInt(id_kategori),
            gambar_produk: gambar_produk || existing[0].gambar_produk
        });

        res.status(200).json({
            success: true,
            message: 'Produk berhasil diperbarui',
            data: {
                id_produk: parseInt(id),
                nama_produk: nama_produk.trim(),
                harga: parseFloat(harga),
                id_kategori: parseInt(id_kategori),
                gambar_produk: gambar_produk || existing[0].gambar_produk,
                nama_kategori: category[0].nama_kategori
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal memperbarui produk',
            error: err.message
        });
    }
});

/**
 * @route DELETE /api/produk/:id
 * @desc Delete product
 * @param {Number} id - Product ID
 * @returns {Object} Success message
 */
router.delete('/:id', async function (req, res) {
    const id = req.params.id;

    // Validation
    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'ID produk tidak valid',
            data: null
        });
    }

    try {
        // Check if product exists
        const existing = await produkModel.getById(id);
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan',
                data: null
            });
        }

        await produkModel.delete(id);

        res.status(200).json({
            success: true,
            message: 'Produk berhasil dihapus',
            data: {
                id_produk: parseInt(id)
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Gagal menghapus produk',
            error: err.message
        });
    }
});

module.exports = router;
