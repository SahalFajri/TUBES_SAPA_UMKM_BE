const Joi = require('joi');

const createMerek = Joi.object({
  // 1. Data Pemilik Merek
  nik: Joi.string().length(16).pattern(/^[0-9]+$/).required().messages({
    'string.length': 'NIK harus tepat 16 digit',
    'string.pattern.base': 'NIK hanya boleh berisi angka',
    'any.required': 'NIK wajib diisi'
  }),
  namaPemilik: Joi.string().min(3).required().messages({
    'string.min': 'Nama pemilik merek minimal 3 karakter',
    'any.required': 'Nama pemilik merek wajib diisi'
  }),
  alamatPemilik: Joi.string().required().messages({
    'any.required': 'Alamat pemilik wajib diisi'
  }),

  // 2. Data Merek
  namaMerek: Joi.string().required().messages({
    'any.required': 'Nama merek wajib diisi'
  }),
  deskripsiMerek: Joi.string().required().messages({
    'any.required': 'Deskripsi merek wajib diisi'
  }),
  kategori: Joi.string().required().messages({
    'any.required': 'Kategori barang/jasa wajib dipilih'
  }),
  tanggalDigunakan: Joi.date().required().messages({
    'date.base': 'Format tanggal tidak valid',
    'any.required': 'Tanggal pertama digunakan wajib diisi'
  }),

  // 3. Dokumen Pendukung (Divalidasi sebagai string nama file dari Multer)
  logoMerek: Joi.string().allow('', null),
  suratPernyataan: Joi.string().allow('', null)
});

module.exports = {
  createMerek
};