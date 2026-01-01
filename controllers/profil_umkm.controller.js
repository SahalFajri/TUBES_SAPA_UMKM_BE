const profilService = require('../services/profil_umkm.service');
const { deleteUploadedFiles } = require('../helpers/fileHelper');

const submitProfileUpdate = async (req, res) => {
  try {
    const dataToSave = {
      ...req.body,
      userId: req.user.id,
      // Dokumen pendukung bersifat opsional
      dokumenFile: req.files && req.files['dokumenFile']
        ? req.files['dokumenFile'][0].filename
        : null
    };

    const result = await profilService.createProfile(dataToSave);

    res.status(201).json({
      status: 'success',
      message: 'Pembaruan profil UMKM berhasil dikirim',
      data: result
    });
  } catch (error) {
    // Hapus file jika ada error saat proses database
    if (req.files) deleteUploadedFiles(req.files);
    res.status(500).json({
      status: 'fail',
      message: error.message
    });
  }
};

const getProfile = async (req, res) => {
  try {
    const profile = await profilService.getLatestProfileByUserId(req.user.id);
    res.status(200).json({
      status: 'success',
      data: profile
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: error.message
    });
  }
};

module.exports = {
  submitProfileUpdate,
  getProfile
};