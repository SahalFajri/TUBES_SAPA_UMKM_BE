'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Kur extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Kur.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }
  Kur.init({
    userId: DataTypes.INTEGER,
    namaPemilik: DataTypes.STRING,
    nik: DataTypes.STRING,
    namaUsaha: DataTypes.STRING,
    alamatUsaha: DataTypes.TEXT,
    jenisUsaha: DataTypes.STRING,
    jumlahPinjaman: DataTypes.BIGINT,
    tujuanPinjaman: DataTypes.TEXT,
    jangkaWaktu: DataTypes.STRING,
    ktpFile: DataTypes.STRING,
    suratUsahaFile: DataTypes.STRING,
    status: { type: DataTypes.STRING, defaultValue: 'pending' }
  }, {
    sequelize,
    modelName: 'Kur',
  });
  return Kur;
};