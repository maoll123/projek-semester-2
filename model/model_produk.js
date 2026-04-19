const connection = require('../config/database');

// promise-based model for the product table.  Includes a join to the
// kategori table so that product listing can show the category name.

class model_produk {
    static getAll() {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT p.*, k.nama_kategori
                FROM produk p
                LEFT JOIN kategori k ON p.id_kategori = k.id_kategori
                ORDER BY p.id_produk DESC`;
            connection.query(sql, (err, rows) => {
                if (err) return reject(err);
                resolve(rows);
            });
        });
    }

    static getById(id) {
        return new Promise((resolve, reject) => {
            connection.query(
                'SELECT * FROM produk WHERE id_produk = ?',
                [id],
                (err, rows) => {
                    if (err) return reject(err);
                    resolve(rows);
                }
            );
        });
    }

    static create(data) {
        return new Promise((resolve, reject) => {
            connection.query('INSERT INTO produk SET ?', data, (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    }

    static update(id, data) {
        return new Promise((resolve, reject) => {
            connection.query(
                'UPDATE produk SET ? WHERE id_produk = ?',
                [data, id],
                (err, result) => {
                    if (err) return reject(err);
                    resolve(result);
                }
            );
        });
    }

    static delete(id) {
        return new Promise((resolve, reject) => {
            connection.query('DELETE FROM produk WHERE id_produk = ?', [id], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    }
}

module.exports = model_produk;
