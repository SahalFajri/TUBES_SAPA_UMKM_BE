const elearningService = require('../services/elearning.service');

const getAllModules = async (req, res) => {
  try {
    const data = await elearningService.getModules();

    res.status(200).json({
      status: 'success',
      message: 'Daftar modul E-Learning berhasil dimuat',
      data: data
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: error.message
    });
  }
};

module.exports = { getAllModules };