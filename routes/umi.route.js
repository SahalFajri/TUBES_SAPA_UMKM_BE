const express = require('express');
const router = express.Router();
const umiController = require('../controllers/umi.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const { createUmi } = require('../validations/umi.validation');
const createUploader = require('../middlewares/upload.middleware');

// Inisialisasi uploader khusus folder 'umi'
const uploadUmi = createUploader('umi');

// Definisi field file yang diterima
const umiFields = uploadUmi.fields([
  { name: 'ktpFile', maxCount: 1 },
  { name: 'skuFile', maxCount: 1 }
]);

// Endpoint: POST /api/program/umi/submit
router.post('/submit', verifyToken, umiFields, validate(createUmi), umiController.submitUmi);

// Endpoint: GET /api/program/umi/history
router.get('/history', verifyToken, umiController.getHistory);

module.exports = router;