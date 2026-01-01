const Joi = require('joi');

const createInkubasi = Joi.object({
  namaLengkap: Joi.string().required().messages({
    'any.required': 'Nama lengkap wajib diisi'
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'Format email tidak valid',
    'any.required': 'Email wajib diisi'
  }),
  nomorTelepon: Joi.string().pattern(/^[0-9]+$/).min(10).required().messages({
    'string.pattern.base': 'Nomor telepon hanya boleh berisi angka',
    'string.min': 'Nomor telepon minimal 10 digit',
    'any.required': 'Nomor telepon wajib diisi'
  }),
  namaUsaha: Joi.string().required().messages({
    'any.required': 'Nama usaha wajib diisi'
  }),
  deskripsiUsaha: Joi.string().min(10).required().messages({
    'string.min': 'Deskripsi usaha minimal 10 karakter',
    'any.required': 'Deskripsi usaha wajib diisi'
  }),
  // Nama file akan divalidasi keberadaannya di Controller
  proposalFile: Joi.string().allow('', null),
  fotoUsahaFile: Joi.string().allow('', null)
});

module.exports = { createInkubasi };