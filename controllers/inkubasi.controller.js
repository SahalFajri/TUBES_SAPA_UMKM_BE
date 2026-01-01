const inkubasiService = require('../services/inkubasi.service');
const { deleteUploadedFiles } = require('../helpers/fileHelper');

const submitInkubasi = async (req, res) => {
  const files = req.files;

  try {
    // 1. Validasi Keberadaan File (Wajib Keduanya)
    if (!files?.['proposalFile'] || !files?.['fotoUsahaFile']) {
      if (files) deleteUploadedFiles(files);
      return res.status(400).json({
        status: 'fail',
        message: 'Validasi gagal',
        errors: [
          !files?.['proposalFile'] ? 'Proposal Inkubasi (PDF) wajib diupload' : null,
          !files?.['fotoUsahaFile'] ? 'Foto Usaha / Produk wajib diupload' : null
        ].filter(Boolean)
      });
    }

    // 2. Validasi Tipe File (Mimetype)
    const proposal = files['proposalFile'][0];
    const foto = files['fotoUsahaFile'][0];
    const errors = [];

    // Cek Proposal harus PDF
    if (proposal.mimetype !== 'application/pdf') {
      errors.push('File Proposal harus berformat PDF!');
    }

    // Cek Foto Usaha harus Gambar (JPG/PNG)
    const allowedImageTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!allowedImageTypes.includes(foto.mimetype)) {
      errors.push('Foto Usaha harus berformat Gambar (JPG atau PNG)!');
    }

    // Jika ada error tipe file, hapus file yang sudah terupload dan kirim respon
    if (errors.length > 0) {
      deleteUploadedFiles(files);
      return res.status(400).json({
        status: 'fail',
        message: 'Tipe file tidak didukung',
        errors: errors
      });
    }

    // 3. Mapping data untuk disimpan ke database
    const dataToSave = {
      ...req.body,
      userId: req.user.id,
      proposalFile: proposal.filename,
      fotoUsahaFile: foto.filename
    };

    const result = await inkubasiService.createInkubasi(dataToSave);

    res.status(201).json({
      status: 'success',
      message: 'Pendaftaran Program Inkubasi berhasil dikirim',
      data: result
    });
  } catch (error) {
    if (files) deleteUploadedFiles(files);
    res.status(500).json({
      status: 'fail',
      message: error.message
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await inkubasiService.getHistoryByUserId(req.user.id);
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
  submitInkubasi,
  getHistory
};