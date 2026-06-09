const connection = require('../config/database');

class model_mahasiswa {
    static getAll() {
        return new Promise((resolve, reject) => {
            const sql = 'SELECT * FROM mahasiswa ORDER BY id_mahasiswa DESC';
            connection.query(sql, (err, rows) => {
                if (err) return reject(err);
                resolve(rows);
            });
        });
    }

    static getById(id) {
        return new Promise((resolve, reject) => {
            connection.query(
                'SELECT * FROM mahasiswa WHERE id_mahasiswa = ?',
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
            connection.query('INSERT INTO mahasiswa SET ?', data, (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    }

    static update(id, data) {
        return new Promise((resolve, reject) => {
            connection.query(
                'UPDATE mahasiswa SET ? WHERE id_mahasiswa = ?',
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
            connection.query(
                'DELETE FROM mahasiswa WHERE id_mahasiswa = ?',
                [id],
                (err, result) => {
                    if (err) return reject(err);
                    resolve(result);
                }
            );
        });
    }
}

module.exports = model_mahasiswa;
