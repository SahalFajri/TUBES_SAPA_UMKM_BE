'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    return queryInterface.bulkInsert('ELearningModules', [
      {
        title: 'Dasar-Dasar Manajemen UMKM',
        description: 'Modul komprehensif yang membahas manajemen dasar usaha bagi pelaku UMKM pemula.',
        contentUrl: 'https://elearning.kemenkopukm.go.id/modul/dasar-manajemen',
        category: 'Manajemen',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Strategi Pemasaran Digital',
        description: 'Pelajari berbagai strategi pemasaran di media sosial dan marketplace untuk meningkatkan visibilitas brand.',
        contentUrl: 'https://elearning.kemenkopukm.go.id/modul/digital-marketing',
        category: 'Pemasaran',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Pengelolaan Keuangan UMKM',
        description: 'Modul praktis untuk memahami cara mengelola arus kas, pembukuan, dan perencanaan keuangan usaha.',
        contentUrl: 'https://elearning.kemenkopukm.go.id/modul/keuangan',
        category: 'Keuangan',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Inovasi Produk & Layanan',
        description: 'Belajar cara mengembangkan ide kreatif menjadi produk nyata yang diminati oleh konsumen saat ini.',
        contentUrl: 'https://elearning.kemenkopukm.go.id/modul/inovasi',
        category: 'Inovasi',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    return queryInterface.bulkDelete('ELearningModules', null, {});
  }
};
