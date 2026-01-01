const { Nib } = require('../models');

const createNib = async (userId, data) => {
  return await Nib.create({
    userId: userId,
    ...data
  });
};

const getHistoryByUserId = async (userId) => {
  return await Nib.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

module.exports = { createNib, getHistoryByUserId };