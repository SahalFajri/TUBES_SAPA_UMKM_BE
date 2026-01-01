'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Merek extends Model {
    static associate(models) {
      // Definisi relasi: Satu Merek dimiliki oleh satu User
      Merek.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
    }
  }
  Merek.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    nik: {
      type: DataTypes.STRING,
      validate: {
        len: [16, 16] // Validasi panjang NIK harus 16 digit 
      }
    },
    namaPemilik: DataTypes.STRING,
    alamatPemilik: DataTypes.TEXT,
    namaMerek: DataTypes.STRING,
    deskripsiMerek: DataTypes.TEXT,
    kategori: DataTypes.STRING,
    tanggalDigunakan: DataTypes.DATEONLY,
    logoMerek: DataTypes.STRING,
    suratPernyataan: DataTypes.STRING,
    status: {
      type: DataTypes.STRING,
      defaultValue: 'pending'
    }
  }, {
    sequelize,
    modelName: 'Merek',
  });
  return Merek;
};