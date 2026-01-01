const merekService = require('../services/merek.service');
const { deleteUploadedFiles } = require('../helpers/fileHelper');

const submitMerek = async (req, res) => {
  try {
    // 1. Validasi File Wajib (Keduanya wajib sesuai UI)
    if (!req.files?.['logoMerek'] || !req.files?.['suratPernyataan']) {
      if (req.files) deleteUploadedFiles(req.files);
      return res.status(400).json({
        status: 'fail',
        message: 'Validasi gagal',
        errors: ['Logo Merek dan Surat Pernyataan wajib diupload!']
      });
    }

    const userId = req.user.id;
    const dataToSave = {
      ...req.body,
      userId,
      logoMerek: req.files['logoMerek'][0].filename,
      suratPernyataan: req.files['suratPernyataan'][0].filename
    };

    const result = await merekService.createMerek(dataToSave);

    res.status(201).json({
      status: 'success',
      message: 'Pendaftaran merek berhasil dikirim',
      data: result
    });

  } catch (error) {
    if (req.files) deleteUploadedFiles(req.files);
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await merekService.getHistoryByUserId(req.user.id);
    res.status(200).json({ status: 'success', data: history });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

module.exports = { submitMerek, getHistory };