const express = require('express');
const router = express.Router();
const inkubasiController = require('../controllers/inkubasi.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const { createInkubasi } = require('../validations/inkubasi.validation');
const createUploader = require('../middlewares/upload.middleware');

// 1. Inisialisasi uploader khusus folder 'inkubasi'
const uploadInkubasi = createUploader('inkubasi');

// 2. Definisi field file yang wajib diupload
const inkubasiFields = uploadInkubasi.fields([
  { name: 'proposalFile', maxCount: 1 },
  { name: 'fotoUsahaFile', maxCount: 1 }
]);

router.post('/submit', verifyToken, inkubasiFields, validate(createInkubasi), inkubasiController.submitInkubasi);

router.get('/history', verifyToken, inkubasiController.getHistory);

module.exports = router;