const umiService = require('../services/umi.service');
const { deleteUploadedFiles } = require('../helpers/fileHelper');

const submitUmi = async (req, res) => {
  try {
    // 1. Validasi File Wajib (KTP)
    if (!req.files?.['ktpFile']) {
      if (req.files) deleteUploadedFiles(req.files);
      return res.status(400).json({
        status: 'fail',
        message: 'Validasi gagal',
        errors: ['Foto E-KTP Pemilik wajib diupload!']
      });
    }

    // 2. Siapkan data untuk disimpan
    const dataToSave = {
      ...req.body,
      userId: req.user.id,
      ktpFile: req.files['ktpFile'][0].filename,
      // SKU bersifat opsional
      skuFile: req.files['skuFile'] ? req.files['skuFile'][0].filename : null
    };

    // 3. Simpan ke database melalui service
    const result = await umiService.createUmi(dataToSave);

    res.status(201).json({
      status: 'success',
      message: 'Pendaftaran Program UMi berhasil dikirim',
      data: result
    });
  } catch (error) {
    // Hapus file yang sudah terupload jika proses database gagal
    if (req.files) deleteUploadedFiles(req.files);
    res.status(500).json({
      status: 'fail',
      message: error.message
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await umiService.getHistoryByUserId(req.user.id);
    res.status(200).json({
      status: 'success',
      data: history
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: error.message
    });
  }
};

module.exports = {
  submitUmi,
  getHistory
};