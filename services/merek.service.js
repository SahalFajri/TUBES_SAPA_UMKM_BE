const { Merek } = require('../models');

const createMerek = async (data) => {
  return await Merek.create(data);
};

const getHistoryByUserId = async (userId) => {
  return await Merek.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

module.exports = { createMerek, getHistoryByUserId };