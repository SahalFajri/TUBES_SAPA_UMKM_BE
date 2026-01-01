const express = require('express');
const router = express.Router();
const kurController = require('../controllers/kur.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const { createKur } = require('../validations/kur.validation');
const createUploader = require('../middlewares/upload.middleware');

const uploadKur = createUploader('kur');
const kurFields = uploadKur.fields([
  { name: 'ktpFile', maxCount: 1 },
  { name: 'suratUsahaFile', maxCount: 1 }
]);

router.post('/submit', verifyToken, kurFields, validate(createKur), kurController.submitKur);
router.get('/history', verifyToken, kurController.getHistory);

module.exports = router;