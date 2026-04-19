let mysql = require('mysql');
let connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_pemograman_web',
});

connection.connect(function(error){
    if(!!error){
        console.log('Database Connection Error:', error.message);
        console.log('⚠️  MySQL server tidak berjalan. Silakan start MySQL server di Services.');
    } else {
        console.log('✓ Connection success');
    }
});

// Handle connection errors after connection established
connection.on('error', function(err){
    console.log('Database Error:', err);
    if(err.code === 'PROTOCOL_CONNECTION_LOST') console.log('Database connection was closed.');
    if(err.code === 'PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR') console.log('Database had a fatal error.');
    if(err.code === 'PROTOCOL_ENQUEUE_AFTER_QUILTING') console.log('Database connection was refused.');
});

module.exports = connection;