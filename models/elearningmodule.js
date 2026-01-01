'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ELearningModule extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ELearningModule.init({
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    contentUrl: DataTypes.STRING,
    category: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'ELearningModule',
  });
  return ELearningModule;
};