'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Mereks', {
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
          model: 'Users', // Pastikan nama tabel User kamu benar
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      nik: {
        type: Sequelize.STRING(16),
        allowNull: false // Wajib sesuai e-KTP 
      },
      namaPemilik: {
        type: Sequelize.STRING,
        allowNull: false // Nama sesuai KTP 
      },
      alamatPemilik: {
        type: Sequelize.TEXT,
        allowNull: false // Alamat domisili pribadi 
      },
      namaMerek: {
        type: Sequelize.STRING,
        allowNull: false // Nama brand atau toko 
      },
      deskripsiMerek: {
        type: Sequelize.TEXT,
        allowNull: false // Deskripsi produk merek 
      },
      kategori: {
        type: Sequelize.STRING,
        allowNull: false // Dropdown kategori barang/jasa 
      },
      tanggalDigunakan: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      logoMerek: {
        type: Sequelize.STRING,
        allowNull: false // Dokumen identitas merek wajib 
      },
      suratPernyataan: {
        type: Sequelize.STRING,
        allowNull: false // Bukti kepemilikan wajib 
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
    await queryInterface.dropTable('Mereks');
  }
};