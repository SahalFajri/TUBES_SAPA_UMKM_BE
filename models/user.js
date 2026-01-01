'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // --- 1. LAYANAN ---
      User.hasMany(models.Nib, { foreignKey: 'userId', as: 'nibs' });
      User.hasMany(models.Merek, { foreignKey: 'userId', as: 'mereks' });
      User.hasMany(models.Sertifikasi, { foreignKey: 'userId', as: 'sertifikasis' });

      // --- 2. PROGRAM PEMERINTAH ---
      User.hasMany(models.Kur, { foreignKey: 'userId', as: 'kurs' });
      User.hasMany(models.Umi, { foreignKey: 'userId', as: 'umis' });
      User.hasMany(models.Lpdb, { foreignKey: 'userId', as: 'lpdbs' });
      User.hasMany(models.Inkubasi, { foreignKey: 'userId', as: 'inkubasis' });

      // --- 3. PELAPORAN & DATA USAHA ---
      User.hasMany(models.PelaporanKegiatan, {
        foreignKey: 'userId',
        as: 'laporanKegiatans'
      });
      User.hasMany(models.ProfilUmkm, {
        foreignKey: 'userId',
        as: 'profilUmkms'
      });

      // --- 4. KOMUNITAS & FORUM ---
      User.hasMany(models.ForumTopic, {
        foreignKey: 'userId',
        as: 'forumTopics'
      });
      User.hasMany(models.ForumComment, {
        foreignKey: 'userId',
        as: 'forumComments'
      });
      User.hasMany(models.TrainingRegistration, {
        foreignKey: 'userId',
        as: 'trainingRegistrations'
      });

    }
  }
  User.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};