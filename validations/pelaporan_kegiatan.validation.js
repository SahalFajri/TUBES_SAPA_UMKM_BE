const Joi = require('joi');

const createPelaporan = Joi.object({
  namaUsaha: Joi.string().required().messages({
    'any.required': 'Nama usaha wajib diisi'
  }),
  periode: Joi.string().required().messages({
    'any.required': 'Periode pelaporan wajib diisi'
  }),
  jenisLaporan: Joi.string().required().messages({
    'any.required': 'Jenis laporan wajib dipilih'
  }),
  perkembangan: Joi.string().valid('Meningkat', 'Stabil', 'Menurun').required().messages({
    'any.only': 'Status perkembangan tidak valid',
    'any.required': 'Perkembangan usaha wajib dipilih'
  }),
  omzet: Joi.number().min(0).required().messages({
    'number.base': 'Total omzet harus berupa angka',
    'any.required': 'Total omzet wajib diisi'
  }),
  kendala: Joi.string().allow('', null),
  rencana: Joi.string().required().messages({
    'any.required': 'Rencana pengembangan wajib diisi'
  }),
  dokumenFile: Joi.string().allow('', null)
});

module.exports = { createPelaporan };