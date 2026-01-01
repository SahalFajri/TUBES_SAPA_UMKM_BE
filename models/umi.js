'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Umi extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Umi.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }
  Umi.init({
    userId: DataTypes.INTEGER,
    namaPemilik: DataTypes.STRING,
    nik: DataTypes.STRING,
    namaUsaha: DataTypes.STRING,
    alamatUsaha: DataTypes.TEXT,
    jenisUsaha: DataTypes.STRING,
    nominalPengajuan: DataTypes.BIGINT,
    tujuanPembiayaan: DataTypes.TEXT,
    ktpFile: DataTypes.STRING,
    skuFile: DataTypes.STRING,
    status: { type: DataTypes.STRING, defaultValue: 'pending' }
  }, {
    sequelize,
    modelName: 'Umi',
  });
  return Umi;
};