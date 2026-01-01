const pelaporanService = require('../services/pelaporan_kegiatan.service');
const { deleteUploadedFiles } = require('../helpers/fileHelper');

const submitReport = async (req, res) => {
  try {
    // Mapping data
    const dataToSave = {
      ...req.body,
      userId: req.user.id,
      // Dokumen bersifat opsional sesuai UI kamu
      dokumenFile: req.files && req.files['dokumenFile']
        ? req.files['dokumenFile'][0].filename
        : null
    };

    const result = await pelaporanService.createReport(dataToSave);

    res.status(201).json({
      status: 'success',
      message: 'Laporan kegiatan berhasil dikirim',
      data: result
    });
  } catch (error) {
    // Hapus file jika database error
    if (req.files) deleteUploadedFiles(req.files);
    res.status(500).json({
      status: 'fail',
      message: error.message
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await pelaporanService.getHistoryByUserId(req.user.id);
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
  submitReport,
  getHistory
};