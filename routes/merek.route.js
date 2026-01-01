const express = require('express');
const router = express.Router();
const merekController = require('../controllers/merek.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const merekValidation = require('../validations/merek.validation');
const createUploader = require('../middlewares/upload.middleware');

// Inisialisasi uploader khusus folder 'merek'
const uploadMerek = createUploader('merek');

const merekFields = uploadMerek.fields([
  { name: 'logoMerek', maxCount: 1 },
  { name: 'suratPernyataan', maxCount: 1 }
]);

router.post('/submit', verifyToken, merekFields, validate(merekValidation.createMerek), merekController.submitMerek);

router.get('/history', verifyToken, merekController.getHistory);

module.exports = router;