'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PelaporanKegiatan extends Model {
    static associate(models) {
      PelaporanKegiatan.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }
  PelaporanKegiatan.init({
    userId: DataTypes.INTEGER,
    namaUsaha: DataTypes.STRING,
    periode: DataTypes.STRING,
    jenisLaporan: DataTypes.STRING,
    perkembangan: DataTypes.STRING,
    omzet: DataTypes.BIGINT,
    kendala: DataTypes.TEXT,
    rencana: DataTypes.TEXT,
    dokumenFile: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'PelaporanKegiatan',
  });
  return PelaporanKegiatan;
};