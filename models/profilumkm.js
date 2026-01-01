'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ProfilUmkm extends Model {
    static associate(models) {
      ProfilUmkm.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }
  ProfilUmkm.init({
    userId: DataTypes.INTEGER,
    namaUsaha: DataTypes.STRING,
    alamatUsaha: DataTypes.TEXT,
    kontak: DataTypes.STRING,
    sektorUsaha: DataTypes.STRING,
    skalaUsaha: DataTypes.STRING,
    dokumenFile: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'ProfilUmkm',
  });
  return ProfilUmkm;
};