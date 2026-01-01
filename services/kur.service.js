const { Kur } = require('../models');

const createKur = async (data) => {
  return await Kur.create(data);
};

const getHistoryByUserId = async (userId) => {
  return await Kur.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

module.exports = { createKur, getHistoryByUserId };