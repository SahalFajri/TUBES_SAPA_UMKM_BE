const express = require('express');
const router = express.Router();
const elearningCtrl = require('../controllers/elearning.controller');
const verifyToken = require('../middlewares/auth.middleware');

// Endpoint: /api/pelatihan/elearning
router.get('/', verifyToken, elearningCtrl.getAllModules);

module.exports = router;