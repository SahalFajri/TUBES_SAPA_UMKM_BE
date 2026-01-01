'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Umis', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Users', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'CASCADE'
      },
      namaPemilik: { type: Sequelize.STRING, allowNull: false },
      nik: { type: Sequelize.STRING(16), allowNull: false },
      namaUsaha: { type: Sequelize.STRING, allowNull: false },
      alamatUsaha: { type: Sequelize.TEXT, allowNull: false },
      jenisUsaha: { type: Sequelize.STRING, allowNull: false },
      nominalPengajuan: { type: Sequelize.BIGINT, allowNull: false },
      tujuanPembiayaan: { type: Sequelize.TEXT, allowNull: false },
      ktpFile: { type: Sequelize.STRING, allowNull: false },
      skuFile: { type: Sequelize.STRING, allowNull: true },
      status: { type: Sequelize.STRING, defaultValue: 'pending' },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },
  async down(queryInterface) { await queryInterface.dropTable('Umis'); }
};