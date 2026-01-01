const express = require('express');
const router = express.Router();
const nibController = require('../controllers/nib.controller');

// Import Middleware & Helper
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const nibValidation = require('../validations/nib.validation');
const createUploader = require('../middlewares/upload.middleware');

// Panggil fungsi tadi dengan nama folder 'nib'
const uploadNib = createUploader('nib');

// Konfigurasi field form NIB
const nibFields = uploadNib.fields([
  { name: 'fotoKtp', maxCount: 1 },
  { name: 'skdFile', maxCount: 1 }
]);

// POST: Submit NIB
router.post('/submit', verifyToken, nibFields, validate(nibValidation.createNib), nibController.submitNib);

// GET: Lihat Riwayat
router.get('/history', verifyToken, nibController.getHistory);

module.exports = router;