const sertifikasiService = require('../services/sertifikasi.service');
const { deleteUploadedFiles } = require('../helpers/fileHelper');

const submitSertifikasi = async (req, res) => {
  try {
    // Validasi file fisik wajib
    if (!req.files?.['fotoProduk'] || !req.files?.['dokumenPersyaratan']) {
      if (req.files) deleteUploadedFiles(req.files);
      return res.status(400).json({
        status: 'fail',
        message: 'Validasi gagal',
        errors: ['Foto produk dan dokumen persyaratan wajib diupload!']
      });
    }

    const dataToSave = {
      ...req.body,
      userId: req.user.id,
      fotoProduk: req.files['fotoProduk'][0].filename,
      dokumenPersyaratan: req.files['dokumenPersyaratan'][0].filename
    };

    const result = await sertifikasiService.createSertifikasi(dataToSave);

    res.status(201).json({
      status: 'success',
      message: 'Pengajuan sertifikasi berhasil dikirim',
      data: result
    });
  } catch (error) {
    if (req.files) deleteUploadedFiles(req.files);
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await sertifikasiService.getHistoryByUserId(req.user.id);
    res.status(200).json({ status: 'success', data: history });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

module.exports = { submitSertifikasi, getHistory };