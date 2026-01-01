'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Sertifikasis', {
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
      namaUsaha: {
        type: Sequelize.STRING,
        allowNull: false
      },
      alamatUsaha: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      jenisSertifikasi: {
        type: Sequelize.STRING,
        allowNull: false
      },
      produk: {
        type: Sequelize.STRING,
        allowNull: false
      },
      deskripsi: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      lembaga: {
        type: Sequelize.STRING,
        allowNull: true
      }, // Opsional
      fotoProduk: {
        type: Sequelize.STRING,
        allowNull: false
      },
      dokumenPersyaratan: {
        type: Sequelize.STRING,
        allowNull: false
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
    await queryInterface.dropTable('Sertifikasis');
  }
};