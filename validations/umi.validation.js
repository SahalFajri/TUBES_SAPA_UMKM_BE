const Joi = require('joi');

const createUmi = Joi.object({
  namaPemilik: Joi.string().required().messages({ 'any.required': 'Nama pemilik wajib diisi' }),
  nik: Joi.string().length(16).pattern(/^[0-9]+$/).required().messages({
    'string.length': 'NIK harus tepat 16 digit',
    'string.pattern.base': 'NIK hanya boleh angka',
    'any.required': 'NIK wajib diisi'
  }),
  namaUsaha: Joi.string().required().messages({ 'any.required': 'Nama usaha wajib diisi' }),
  alamatUsaha: Joi.string().required().messages({ 'any.required': 'Alamat usaha wajib diisi' }),
  jenisUsaha: Joi.string().required().messages({ 'any.required': 'Jenis usaha wajib dipilih' }),
  nominalPengajuan: Joi.number().min(500000).required().messages({
    'number.base': 'Jumlah pengajuan harus berupa angka',
    'number.min': 'Minimal pengajuan adalah Rp 500.000',
    'any.required': 'Nominal wajib diisi'
  }),
  tujuanPembiayaan: Joi.string().required().messages({ 'any.required': 'Tujuan pembiayaan wajib diisi' }),
  ktpFile: Joi.string().allow('', null),
  skuFile: Joi.string().allow('', null)
});

module.exports = { createUmi };