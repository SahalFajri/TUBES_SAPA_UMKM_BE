const express = require('express');
const router = express.Router();
const technicalCtrl = require('../controllers/technical_training.controller');
const verifyToken = require('../middlewares/auth.middleware');

// Endpoint: /api/pelatihan/teknis
router.get('/', verifyToken, technicalCtrl.getTrainings);
router.post('/daftar', verifyToken, technicalCtrl.postRegistration);

module.exports = router;