const { deleteUploadedFiles } = require('./fileHelper'); // Import helper tadi

const validate = (schema) => {
  return (req, res, next) => {
    // Validasi req.body menggunakan schema Joi
    const { error, value } = schema.validate(req.body, {
      abortEarly: false, // Tampilkan semua error, bukan cuma satu
      allowUnknown: true,
      stripUnknown: true
    });

    if (error) {
      // === TAMBAHAN PENTING DI SINI ===
      // Jika validasi teks gagal, hapus file yang kadung ter-upload
      if (req.files) {
        deleteUploadedFiles(req.files);
      }
      // ================================

      const errorMessages = error.details.map((detail) => detail.message);
      return res.status(400).json({
        status: 'fail',
        message: 'Validasi gagal',
        errors: errorMessages
      });
    }

    req.body = value;
    next();
  };
};

module.exports = validate;