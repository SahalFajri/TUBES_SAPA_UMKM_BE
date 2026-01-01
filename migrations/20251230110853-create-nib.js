'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Nibs', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      nik: {
        type: Sequelize.STRING(16),
        allowNull: false
      },
      namaPemilik: {
        type: Sequelize.STRING,
        allowNull: false
      },
      npwp: {
        type: Sequelize.STRING(20)
      },
      alamatPemilik: {
        type: Sequelize.TEXT
      },
      namaUsaha: {
        type: Sequelize.STRING,
        allowNull: false
      },
      alamatUsaha: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      kbli: {
        type: Sequelize.STRING,
        allowNull: false
      },
      sektorUsaha: {
        type: Sequelize.STRING,
        allowNull: false
      },
      skalaUsaha: {
        type: Sequelize.STRING,
        allowNull: false
      },
      modalUsaha: {
        type: Sequelize.BIGINT,
        allowNull: false
      },
      fotoKtp: {
        type: Sequelize.STRING
      },
      skdFile: {
        type: Sequelize.STRING
      },
      status: {
        type: Sequelize.STRING,
        defaultValue: 'pending'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Nibs');
  }
};