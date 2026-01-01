'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Sertifikasi extends Model {
    static associate(models) {
      Sertifikasi.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }
  Sertifikasi.init({
    userId: DataTypes.INTEGER,
    nik: DataTypes.STRING,
    namaPemilik: DataTypes.STRING,
    namaUsaha: DataTypes.STRING,
    alamatUsaha: DataTypes.TEXT,
    jenisSertifikasi: DataTypes.STRING,
    produk: DataTypes.STRING,
    deskripsi: DataTypes.TEXT,
    lembaga: DataTypes.STRING,
    fotoProduk: DataTypes.STRING,
    dokumenPersyaratan: DataTypes.STRING,
    status: { type: DataTypes.STRING, defaultValue: 'pending' }
  }, {
    sequelize,
    modelName: 'Sertifikasi',
  });
  return Sertifikasi;
};