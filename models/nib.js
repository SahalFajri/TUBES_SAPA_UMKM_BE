'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Nib extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // User: Nib ini dimiliki oleh satu User
      Nib.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
    }
  }
  Nib.init({
    userId: DataTypes.INTEGER,
    nik: {
      type: DataTypes.STRING,
      validate: { len: [16, 16] }
    },
    namaPemilik: DataTypes.STRING,
    npwp: DataTypes.STRING,
    alamatPemilik: DataTypes.TEXT,
    namaUsaha: DataTypes.STRING,
    alamatUsaha: DataTypes.TEXT,
    kbli: DataTypes.STRING,
    sektorUsaha: DataTypes.STRING,
    skalaUsaha: DataTypes.STRING,
    modalUsaha: DataTypes.BIGINT,
    fotoKtp: DataTypes.STRING,
    skdFile: DataTypes.STRING,
    status: {
      type: DataTypes.STRING,
      defaultValue: 'pending'
    }
  }, {
    sequelize,
    modelName: 'Nib',
    tableName: 'Nibs',
  });
  return Nib;
};