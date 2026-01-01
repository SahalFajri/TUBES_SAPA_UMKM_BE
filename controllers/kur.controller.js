const kurService = require('../services/kur.service');
const { deleteUploadedFiles } = require('../helpers/fileHelper');

const submitKur = async (req, res) => {
  try {
    // Validasi file wajib (KTP)
    if (!req.files?.['ktpFile']) {
      if (req.files) deleteUploadedFiles(req.files);
      return res.status(400).json({
        status: 'fail',
        message: 'Validasi gagal',
        errors: ['Foto E-KTP Pemilik wajib diupload!']
      });
    }

    const dataToSave = {
      ...req.body,
      userId: req.user.id,
      ktpFile: req.files['ktpFile'][0].filename,
      suratUsahaFile: req.files['suratUsahaFile'] ? req.files['suratUsahaFile'][0].filename : null
    };

    const result = await kurService.createKur(dataToSave);

    res.status(201).json({
      status: 'success',
      message: 'Pengajuan Program KUR berhasil dikirim',
      data: result
    });
  } catch (error) {
    if (req.files) deleteUploadedFiles(req.files);
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await kurService.getHistoryByUserId(req.user.id);
    res.status(200).json({ status: 'success', data: history });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

module.exports = { submitKur, getHistory };