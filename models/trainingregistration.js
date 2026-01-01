'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TrainingRegistration extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.belongsTo(models.User, { foreignKey: 'userId' });
      this.belongsTo(models.CommunityTraining, { foreignKey: 'trainingId' });
    }
  }
  TrainingRegistration.init({
    userId: DataTypes.INTEGER,
    trainingId: DataTypes.INTEGER,
    namaLengkap: DataTypes.STRING,
    email: DataTypes.STRING,
    noHp: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'TrainingRegistration',
  });
  return TrainingRegistration;
};