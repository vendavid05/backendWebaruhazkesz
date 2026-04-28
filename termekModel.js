const db = require('./db');

const Termek = {
  getAll: (callback) => {
    db.query('SELECT * FROM termekek', callback);
  }
};

module.exports = Termek;