const express = require('express');
const router = express.Router();
const profilController = require('../controllers/profil_umkm.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const { updateProfil } = require('../validations/profil_umkm.validation');
const createUploader = require('../middlewares/upload.middleware');

// Inisialisasi uploader khusus folder 'profil-umkm'
const uploadProfil = createUploader('profil-umkm');
const profilFields = uploadProfil.fields([
  { name: 'dokumenFile', maxCount: 1 }
]);

router.post('/update', verifyToken, profilFields, validate(updateProfil), profilController.submitProfileUpdate);

router.get('/latest', verifyToken, profilController.getProfile);

module.exports = router;