const Joi = require('joi');

const createKur = Joi.object({
  namaPemilik: Joi.string().required().messages({
    'any.required': 'Nama pemilik wajib diisi'
  }),
  nik: Joi.string().length(16).pattern(/^[0-9]+$/).required().messages({
    'string.length': 'NIK harus tepat 16 digit',
    'string.pattern.base': 'NIK hanya boleh berisi angka',
    'any.required': 'NIK wajib diisi'
  }),
  namaUsaha: Joi.string().required().messages({
    'any.required': 'Nama usaha wajib diisi'
  }),
  alamatUsaha: Joi.string().required().messages({
    'any.required': 'Alamat usaha wajib diisi'
  }),
  jenisUsaha: Joi.string().required().messages({
    'any.required': 'Jenis usaha wajib dipilih'
  }),
  jumlahPinjaman: Joi.number().min(1000000).required().messages({
    'number.base': 'Jumlah pinjaman harus berupa angka',
    'number.min': 'Minimal pinjaman adalah Rp 1.000.000',
    'any.required': 'Jumlah pinjaman wajib diisi'
  }),
  tujuanPinjaman: Joi.string().required().messages({
    'any.required': 'Tujuan pinjaman wajib diisi'
  }),
  jangkaWaktu: Joi.string().required().messages({
    'any.required': 'Jangka waktu wajib dipilih'
  }),
  ktpFile: Joi.string().allow('', null),
  suratUsahaFile: Joi.string().allow('', null)
});

module.exports = { createKur };