'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ProfilUmkms', {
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
      alamatUsaha: { type: Sequelize.TEXT, allowNull: false },
      kontak: { type: Sequelize.STRING, allowNull: false },
      sektorUsaha: { type: Sequelize.STRING, allowNull: false },
      skalaUsaha: { type: Sequelize.STRING, allowNull: false },
      dokumenFile: { type: Sequelize.STRING, allowNull: true },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('ProfilUmkms');
  }
};