const nibService = require('../services/nib.service');
const { deleteUploadedFiles } = require('../helpers/fileHelper'); // Import Helper

const submitNib = async (req, res) => {
  try {
    if (!req.files || !req.files['fotoKtp']) {
      if (req.files) deleteUploadedFiles(req.files);

      return res.status(400).json({
        status: 'fail',
        message: 'Validasi gagal',
        errors: ['Foto E-KTP wajib diupload!']
      });
    }

    const userId = req.user.id;

    const fotoKtpName = req.files['fotoKtp'][0].filename;

    const skdFileName = (req.files && req.files['skdFile'])
      ? req.files['skdFile'][0].filename
      : null;

    const dataToSave = {
      ...req.body,
      fotoKtp: fotoKtpName,
      skdFile: skdFileName
    };

    const result = await nibService.createNib(userId, dataToSave);

    res.status(201).json({
      status: 'success',
      message: 'Pengajuan NIB berhasil dikirim',
      data: result
    });
  } catch (error) {
    if (req.files) {
      deleteUploadedFiles(req.files);
    }
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await nibService.getHistoryByUserId(req.user.id);
    res.status(200).json({ status: 'success', data: history });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

module.exports = { submitNib, getHistory };