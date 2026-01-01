const Joi = require('joi');

const daftarPelatihanKomunitas = Joi.object({
  trainingId: Joi.number().integer().required().messages({
    'any.required': 'ID Pelatihan Komunitas wajib disertakan'
  }),
  namaLengkap: Joi.string().min(3).required().messages({
    'string.min': 'Nama lengkap minimal 3 karakter',
    'any.required': 'Nama lengkap wajib diisi'
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'Format email tidak valid',
    'any.required': 'Email wajib diisi'
  }),
  noHp: Joi.string().min(10).max(15).required().messages({
    'string.min': 'Nomor HP minimal 10 digit',
    'any.required': 'Nomor HP wajib diisi'
  })
});

module.exports = { daftarPelatihanKomunitas };