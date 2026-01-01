const Joi = require('joi');

const createTopic = Joi.object({
  title: Joi.string().min(5).max(255).required().messages({
    'string.min': 'Judul diskusi minimal 5 karakter',
    'any.required': 'Judul diskusi wajib diisi'
  })
});

const createComment = Joi.object({
  forumTopicId: Joi.number().integer().required(),
  content: Joi.string().min(2).required().messages({
    'string.min': 'Komentar terlalu pendek',
    'any.required': 'Isi komentar tidak boleh kosong'
  })
});

module.exports = { createTopic, createComment };