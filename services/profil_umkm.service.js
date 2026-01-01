const { ProfilUmkm } = require('../models');

const createProfile = async (data) => {
  return await ProfilUmkm.create(data);
};

const getLatestProfileByUserId = async (userId) => {
  return await ProfilUmkm.findOne({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

module.exports = {
  createProfile,
  getLatestProfileByUserId
};