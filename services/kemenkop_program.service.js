const { KemenkopProgram } = require('../models');

const getAllPrograms = async () => {
  return await KemenkopProgram.findAll({
    order: [['createdAt', 'DESC']]
  });
};

module.exports = { getAllPrograms };