const express = require('express');
const router = express.Router();
const pelaporanController = require('../controllers/pelaporan_kegiatan.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const { createPelaporan } = require('../validations/pelaporan_kegiatan.validation');
const createUploader = require('../middlewares/upload.middleware');

// Inisialisasi uploader khusus folder 'laporan-kegiatan'
const uploadLaporan = createUploader('laporan-kegiatan');
const laporanFields = uploadLaporan.fields([
  { name: 'dokumenFile', maxCount: 1 }
]);

router.post('/submit', verifyToken, laporanFields, validate(createPelaporan), pelaporanController.submitReport);

router.get('/history', verifyToken, pelaporanController.getHistory);

module.exports = router;