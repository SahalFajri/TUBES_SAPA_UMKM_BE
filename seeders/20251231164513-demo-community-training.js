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

    return queryInterface.bulkInsert('CommunityTrainings', [
      {
        title: 'Digital Marketing untuk Pemula',
        description: 'Pelatihan strategi pemasaran produk UMKM melalui media sosial dan Google Ads.',
        date: new Date('2025-02-10 09:00:00'),
        location: 'Aula Kec. Menteng / Zoom Meeting',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Manajemen Keuangan Sederhana',
        description: 'Belajar memisahkan uang pribadi dan uang usaha serta pembukuan digital.',
        date: new Date('2025-02-15 13:00:00'),
        location: 'Gedung PLUT UMKM',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Workshop Foto Produk Katalog',
        description: 'Teknik mengambil foto produk profesional hanya menggunakan smartphone.',
        date: new Date('2025-02-20 10:00:00'),
        location: 'Co-working Space Komunitas',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Legalitas dan Sertifikasi Halal',
        description: 'Pendampingan pengurusan NIB dan sertifikasi Halal gratis bagi anggota komunitas.',
        date: new Date('2025-02-25 09:00:00'),
        location: 'Kantor Dinas Koperasi & UMKM',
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
    return queryInterface.bulkDelete('CommunityTrainings', null, {});
  }
};
