const { Lpdb } = require('../models');

/**
 * Menyimpan data pendaftaran LPDB baru
 */
const createLpdb = async (data) => {
  return await Lpdb.create(data);
};

/**
 * Mengambil riwayat pengajuan berdasarkan userId
 */
const getHistoryByUserId = async (userId) => {
  return await Lpdb.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

module.exports = {
  createLpdb,
  getHistoryByUserId
};