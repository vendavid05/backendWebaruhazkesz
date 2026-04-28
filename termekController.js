const Termek = require('./termekModel');

exports.listaz = (req, res) => {
  Termek.getAll((err, data) => {
    if (err) res.status(500).send({ message: "Hiba az adatbázisban." });
    else res.send(data);
  });
};