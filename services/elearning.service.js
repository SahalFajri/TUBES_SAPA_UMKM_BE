const { ELearningModule } = require('../models');

const getModules = async () => {
  try {
    // Mengambil semua modul, diurutkan berdasarkan ID terbaru
    return await ELearningModule.findAll({
      order: [['id', 'ASC']]
    });
  } catch (error) {
    throw new Error('Gagal mengambil data modul E-Learning: ' + error.message);
  }
};

module.exports = { getModules };