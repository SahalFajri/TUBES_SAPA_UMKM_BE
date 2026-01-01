const express = require('express');
const router = express.Router();
const lpdbController = require('../controllers/lpdb.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const { createLpdb } = require('../validations/lpdb.validation');
const createUploader = require('../middlewares/upload.middleware');

// 1. Inisialisasi uploader khusus folder 'lpdb'
const uploadLpdb = createUploader('lpdb');

// 2. Definisi field file yang diterima (KTP wajib, SKU opsional)
const lpdbFields = uploadLpdb.fields([
  { name: 'ktpFile', maxCount: 1 },
  { name: 'skuFile', maxCount: 1 }
]);

router.post('/submit', verifyToken, lpdbFields, validate(createLpdb), lpdbController.submitLpdb);

router.get('/history', verifyToken, lpdbController.getHistory);

module.exports = router;