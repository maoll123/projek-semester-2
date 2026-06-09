const connection = require('../config/database');

class model_users {
  static getAll() {
    return new Promise((resolve, reject) => {
      connection.query('SELECT * FROM users ORDER BY id_user DESC', (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      });
    });
  }

  static findByEmail(email) {
    return new Promise((resolve, reject) => {
      connection.query('SELECT * FROM users WHERE email = ? LIMIT 1', [email], (err, rows) => {
        if (err) return reject(err);
        resolve(rows[0] || null);
      });
    });
  }

  static getById(id) {
    return new Promise((resolve, reject) => {
      connection.query('SELECT * FROM users WHERE id_user = ?', [id], (err, rows) => {
        if (err) return reject(err);
        resolve(rows[0] || null);
      });
    });
  }

  static create(data) {
    return new Promise((resolve, reject) => {
      connection.query('INSERT INTO users SET ?', data, (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  }

  static update(id, data) {
    return new Promise((resolve, reject) => {
      connection.query('UPDATE users SET ? WHERE id_user = ?', [data, id], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      connection.query('DELETE FROM users WHERE id_user = ?', [id], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  }
}

module.exports = model_users;
