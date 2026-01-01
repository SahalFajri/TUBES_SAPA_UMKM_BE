const Joi = require('joi');

const createNib = Joi.object({
  nik: Joi.string().length(16).pattern(/^[0-9]+$/).required().messages({
    'string.length': 'NIK harus tepat 16 digit',
    'string.pattern.base': 'NIK hanya boleh berisi angka',
    'any.required': 'NIK wajib diisi'
  }),
  namaPemilik: Joi.string().min(3).required().messages({
    'string.min': 'Nama pemilik minimal 3 karakter',
    'any.required': 'Nama pemilik wajib diisi'
  }),
  npwp: Joi.string().pattern(/^[0-9]+$/).required().messages({
    'string.pattern.base': 'NPWP harus berupa angka',
    'any.required': 'NPWP Pribadi wajib diisi'
  }),
  alamatPemilik: Joi.string().required().messages({
    'any.required': 'Alamat pemilik wajib diisi'
  }),
  namaUsaha: Joi.string().required().messages({
    'any.required': 'Nama usaha wajib diisi'
  }),
  alamatUsaha: Joi.string().required().messages({
    'any.required': 'Alamat usaha wajib diisi'
  }),
  kbli: Joi.string().required().messages({
    'any.required': 'Kode KBLI wajib dipilih'
  }),
  sektorUsaha: Joi.string().required().messages({
    'any.required': 'Sektor usaha wajib dipilih'
  }),
  skalaUsaha: Joi.string().required().messages({
    'any.required': 'Skala usaha wajib dipilih'
  }),
  modalUsaha: Joi.number().min(0).required().messages({
    'number.base': 'Modal usaha harus berupa angka',
    'any.required': 'Modal usaha wajib diisi'
  }),
  fotoKtp: Joi.string().allow('', null),
  skdFile: Joi.string().allow('', null)
});

module.exports = {
  createNib
};