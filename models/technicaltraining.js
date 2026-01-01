'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TechnicalTraining extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.hasMany(models.TechnicalRegistration, {
        foreignKey: 'technicalTrainingId',
        as: 'registrations'
      });
    }
  }
  TechnicalTraining.init({
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    date: DataTypes.DATE,
    location: DataTypes.STRING,
    instructor: DataTypes.STRING,
    quota: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'TechnicalTraining',
  });
  return TechnicalTraining;
};