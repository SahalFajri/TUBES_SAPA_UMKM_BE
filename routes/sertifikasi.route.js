const express = require('express');
const router = express.Router();
const sertifikasiController = require('../controllers/sertifikasi.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const { createSertifikasi } = require('../validations/sertifikasi.validation');
const createUploader = require('../middlewares/upload.middleware');

// Inisialisasi uploader untuk folder 'sertifikasi'
const uploadSertifikasi = createUploader('sertifikasi');

const sertifikasiFields = uploadSertifikasi.fields([
  { name: 'fotoProduk', maxCount: 1 },
  { name: 'dokumenPersyaratan', maxCount: 1 }
]);

// Endpoint Submit Pengajuan
router.post('/submit', verifyToken, sertifikasiFields, validate(createSertifikasi), sertifikasiController.submitSertifikasi);

// Endpoint Ambil Riwayat
router.get('/history', verifyToken, sertifikasiController.getHistory);

module.exports = router;