const Joi = require('joi');

const createSertifikasi = Joi.object({
  nik: Joi.string().length(16).pattern(/^[0-9]+$/).required().messages({
    'string.length': 'NIK harus tepat 16 digit',
    'string.pattern.base': 'NIK hanya boleh berisi angka',
    'any.required': 'NIK wajib diisi'
  }),
  namaPemilik: Joi.string().required().messages({
    'any.required': 'Nama pemilik wajib diisi'
  }),
  namaUsaha: Joi.string().required().messages({
    'any.required': 'Nama usaha wajib diisi'
  }),
  alamatUsaha: Joi.string().required().messages({
    'any.required': 'Alamat usaha wajib diisi'
  }),
  jenisSertifikasi: Joi.string().required().messages({
    'any.required': 'Jenis sertifikasi wajib dipilih'
  }),
  produk: Joi.string().required().messages({
    'any.required': 'Nama produk wajib diisi'
  }),
  deskripsi: Joi.string().required().messages({
    'any.required': 'Deskripsi produk wajib diisi'
  }),
  lembaga: Joi.string().allow('', null), // Opsional
  fotoProduk: Joi.string().allow('', null),
  dokumenPersyaratan: Joi.string().allow('', null)
});

module.exports = { createSertifikasi };