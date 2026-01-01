'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Inkubasi extends Model {
    static associate(models) {
      // Menghubungkan Inkubasi ke User
      Inkubasi.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
    }
  }

  Inkubasi.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    namaLengkap: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false
    },
    nomorTelepon: {
      type: DataTypes.STRING,
      allowNull: false
    },
    namaUsaha: {
      type: DataTypes.STRING,
      allowNull: false
    },
    deskripsiUsaha: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    proposalFile: {
      type: DataTypes.STRING,
      allowNull: true
    },
    fotoUsahaFile: {
      type: DataTypes.STRING,
      allowNull: true
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'pending'
    }
  }, {
    sequelize,
    modelName: 'Inkubasi',
    tableName: 'Inkubasis',
  });

  return Inkubasi;
};