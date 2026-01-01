const express = require('express');
const router = express.Router();
const kemenkopCtrl = require('../controllers/kemenkop_program.controller');
const verifyToken = require('../middlewares/auth.middleware');

// Endpoint: /api/komunitas/kemenkop-program
router.get('/', verifyToken, kemenkopCtrl.getPrograms);

module.exports = router;