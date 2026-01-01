const { Inkubasi } = require('../models');

const createInkubasi = async (data) => {
  return await Inkubasi.create(data);
};

const getHistoryByUserId = async (userId) => {
  return await Inkubasi.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

module.exports = {
  createInkubasi,
  getHistoryByUserId
};