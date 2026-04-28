const express = require('express');
const router = express.Router();
const controller = require('./termekController');

router.get('/termekek', controller.listaz);

module.exports = router;