const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', 
  database: 'webaruhaz'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Sikeres adatbázis csatlakozás!');
});

module.exports = db;