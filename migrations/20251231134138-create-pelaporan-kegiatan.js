'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('PelaporanKegiatans', {
      id: {
        allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Users', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'CASCADE'
      },
      namaUsaha: { type: Sequelize.STRING, allowNull: false },
      periode: { type: Sequelize.STRING, allowNull: false },
      jenisLaporan: { type: Sequelize.STRING, allowNull: false },
      perkembangan: { type: Sequelize.STRING, allowNull: false },
      omzet: { type: Sequelize.BIGINT, allowNull: false },
      kendala: { type: Sequelize.TEXT, allowNull: true },
      rencana: { type: Sequelize.TEXT, allowNull: false },
      dokumenFile: { type: Sequelize.STRING, allowNull: true },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('PelaporanKegiatans');
  }
};