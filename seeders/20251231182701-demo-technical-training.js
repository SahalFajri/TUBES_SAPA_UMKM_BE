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
    return queryInterface.bulkInsert('TechnicalTrainings', [
      {
        title: 'Manajemen Usaha UMKM',
        description: 'Pelatihan manajemen untuk meningkatkan strategi dan efisiensi usaha secara menyeluruh.',
        date: new Date('2026-03-10 09:00:00'),
        location: 'Gedung Diklat KemenkopUKM',
        instructor: 'Dr. Hendra Wijaya',
        quota: 40,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Pemasaran & Digitalisasi',
        description: 'Pelatihan pemasaran digital untuk memperluas jangkauan pasar dan meningkatkan omzet melalui platform e-commerce.',
        date: new Date('2026-03-15 10:00:00'),
        location: 'Zoom Meeting (Online)',
        instructor: 'Siska Pratama, M.Ds',
        quota: 100,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Teknis Produksi',
        description: 'Pelatihan teknik produksi modern untuk meningkatkan standar kualitas dan kuantitas produk UMKM.',
        date: new Date('2026-03-20 08:30:00'),
        location: 'Workshop Teknis Balai Industri',
        instructor: 'Ir. Bambang Sutedjo',
        quota: 25,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Pengembangan Produk',
        description: 'Pelatihan inovasi dan riset produk agar lebih kompetitif dan memiliki nilai jual tinggi di pasar nasional.',
        date: new Date('2026-03-25 09:00:00'),
        location: 'Creative Hub Jakarta',
        instructor: 'Andini Putri, MBA',
        quota: 30,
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
    return queryInterface.bulkDelete('TechnicalTrainings', null, {});
  }
};
