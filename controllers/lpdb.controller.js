const lpdbService = require('../services/lpdb.service');
const { deleteUploadedFiles } = require('../helpers/fileHelper');

const submitLpdb = async (req, res) => {
  try {
    // 1. Validasi keberadaan file wajib (E-KTP)
    if (!req.files?.['ktpFile']) {
      if (req.files) deleteUploadedFiles(req.files);
      return res.status(400).json({
        status: 'fail',
        message: 'Validasi gagal',
        errors: ['Foto E-KTP Pemilik wajib diupload!']
      });
    }

    // 2. Mapping data dari request body dan files
    const dataToSave = {
      ...req.body,
      userId: req.user.id, // Diambil dari middleware auth
      ktpFile: req.files['ktpFile'][0].filename,
      // SKU bersifat opsional
      skuFile: req.files['skuFile'] ? req.files['skuFile'][0].filename : null
    };

    // 3. Eksekusi penyimpanan melalui service
    const result = await lpdbService.createLpdb(dataToSave);

    res.status(201).json({
      status: 'success',
      message: 'Pengajuan Program LPDB berhasil dikirim',
      data: result
    });
  } catch (error) {
    // Bersihkan file yang sudah terupload jika terjadi error database
    if (req.files) deleteUploadedFiles(req.files);
    res.status(500).json({
      status: 'fail',
      message: error.message
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await lpdbService.getHistoryByUserId(req.user.id);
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
  submitLpdb,
  getHistory
};