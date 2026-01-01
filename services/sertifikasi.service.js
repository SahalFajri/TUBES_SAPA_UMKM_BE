const { Sertifikasi } = require('../models');

const createSertifikasi = async (data) => {
  return await Sertifikasi.create(data);
};

const getHistoryByUserId = async (userId) => {
  return await Sertifikasi.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

module.exports = {
  createSertifikasi,
  getHistoryByUserId
};