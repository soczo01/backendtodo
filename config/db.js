const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'gyakorlas'
});

db.connect(err => {
    if (err) {
        console.error('DB hiba:', err);
    } else {
        console.log('MySQL csatlakozva');
    }
});

module.exports = db;