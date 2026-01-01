const { Umi } = require('../models');

const createUmi = async (data) => {
  return await Umi.create(data);
};

const getHistoryByUserId = async (userId) => {
  return await Umi.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

module.exports = {
  createUmi,
  getHistoryByUserId
};