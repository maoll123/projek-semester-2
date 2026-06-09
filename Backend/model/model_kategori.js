const connection = require('../config/database');

class model_kategori {
    static getAll() {
        return new Promise((resolve, reject) => {
            connection.query('SELECT * FROM kategori ORDER BY id_kategori DESC', (err, rows) => {
                if (err) return reject(err);
                resolve(rows);
            });
        });
    }

    static getById(id) {
        return new Promise((resolve, reject) => {
            connection.query(
                'SELECT * FROM kategori WHERE id_kategori = ?',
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
            connection.query('INSERT INTO kategori SET ?', data, (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    }

    static update(id, data) {
        return new Promise((resolve, reject) => {
            connection.query(
                'UPDATE kategori SET ? WHERE id_kategori = ?',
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
            connection.query('DELETE FROM kategori WHERE id_kategori = ?', [id], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    }
}

module.exports = model_kategori;
