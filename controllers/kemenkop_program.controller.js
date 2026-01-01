const kemenkopService = require('../services/kemenkop_program.service');

const getPrograms = async (req, res) => {
  try {
    const data = await kemenkopService.getAllPrograms();
    res.status(200).json({
      status: 'success',
      data
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: error.message
    });
  }
};

module.exports = { getPrograms };