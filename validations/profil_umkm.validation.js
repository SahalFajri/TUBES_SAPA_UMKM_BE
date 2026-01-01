const Joi = require('joi');

const updateProfil = Joi.object({
  namaUsaha: Joi.string().required().messages({
    'any.required': 'Nama usaha wajib diisi'
  }),
  alamatUsaha: Joi.string().required().messages({
    'any.required': 'Alamat usaha wajib diisi'
  }),
  kontak: Joi.string().pattern(/^[0-9]+$/).min(10).required().messages({
    'string.pattern.base': 'Kontak harus berupa angka',
    'string.min': 'Kontak minimal 10 digit',
    'any.required': 'Kontak/Telepon wajib diisi'
  }),
  sektorUsaha: Joi.string().valid(
    'Makanan & Minuman', 'Kerajinan', 'Jasa', 'Fashion', 'Pertanian', 'Teknologi'
  ).required().messages({
    'any.only': 'Sektor usaha tidak valid',
    'any.required': 'Sektor usaha wajib dipilih'
  }),
  skalaUsaha: Joi.string().valid('Mikro', 'Kecil', 'Menengah').required().messages({
    'any.only': 'Skala usaha tidak valid',
    'any.required': 'Skala usaha wajib dipilih'
  }),
  dokumenFile: Joi.string().allow('', null)
});

module.exports = { updateProfil };