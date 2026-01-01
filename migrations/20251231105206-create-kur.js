'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Kurs', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      namaPemilik: { type: Sequelize.STRING, allowNull: false },
      nik: { type: Sequelize.STRING(16), allowNull: false },
      namaUsaha: { type: Sequelize.STRING, allowNull: false },
      alamatUsaha: { type: Sequelize.TEXT, allowNull: false },
      jenisUsaha: { type: Sequelize.STRING, allowNull: false },
      jumlahPinjaman: { type: Sequelize.BIGINT, allowNull: false },
      tujuanPinjaman: { type: Sequelize.TEXT, allowNull: false },
      jangkaWaktu: { type: Sequelize.STRING, allowNull: false },
      ktpFile: { type: Sequelize.STRING, allowNull: false },
      suratUsahaFile: { type: Sequelize.STRING, allowNull: true },
      status: { type: Sequelize.STRING, defaultValue: 'pending' },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Kurs');
  }
};