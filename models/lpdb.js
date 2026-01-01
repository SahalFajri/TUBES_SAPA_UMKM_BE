'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Lpdb extends Model {
    static associate(models) {
      // Definisi relasi: Setiap data LPDB dimiliki oleh satu User
      Lpdb.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
    }
  }

  Lpdb.init({
    userId: { type: DataTypes.INTEGER, allowNull: false },
    namaPemilik: { type: DataTypes.STRING, allowNull: false },
    nik: { type: DataTypes.STRING, allowNull: false },
    namaUsaha: { type: DataTypes.STRING, allowNull: false },
    alamatUsaha: { type: DataTypes.TEXT, allowNull: false },
    jenisUsaha: { type: DataTypes.STRING, allowNull: false },
    jumlahPinjaman: { type: DataTypes.BIGINT, allowNull: false },
    tujuanPinjaman: { type: DataTypes.TEXT, allowNull: false },
    ktpFile: { type: DataTypes.STRING, allowNull: false },
    skuFile: { type: DataTypes.STRING, allowNull: true },
    status: { type: DataTypes.STRING, defaultValue: 'pending' }
  }, {
    sequelize,
    modelName: 'Lpdb',
    tableName: 'Lpdbs',
  });

  return Lpdb;
};