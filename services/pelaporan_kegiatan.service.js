const { PelaporanKegiatan } = require('../models');

const createReport = async (data) => {
  return await PelaporanKegiatan.create(data);
};

const getHistoryByUserId = async (userId) => {
  return await PelaporanKegiatan.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

module.exports = {
  createReport,
  getHistoryByUserId
};