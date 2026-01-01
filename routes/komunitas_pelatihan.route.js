const express = require('express');
const router = express.Router();
const komunitasCtrl = require('../controllers/komunitas_pelatihan.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const { daftarPelatihanKomunitas } = require('../validations/komunitas_pelatihan.validation');

// Path: /api/komunitas/pelatihan
router.get('/', verifyToken, komunitasCtrl.getListPelatihan);

router.post('/daftar', verifyToken, validate(daftarPelatihanKomunitas), komunitasCtrl.postDaftarKomunitas);

module.exports = router;