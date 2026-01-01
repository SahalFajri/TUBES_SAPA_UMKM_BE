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
    return queryInterface.bulkInsert('KemenkopPrograms', [
      {
        title: 'Program KUR 2025',
        description: 'Penyaluran Kredit Usaha Rakyat dengan bunga rendah untuk pengembangan modal usaha UMKM.',
        link: 'https://kur.ekon.go.id/',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Bantuan Sertifikasi Halal Gratis (SEHATI)',
        description: 'Program sertifikasi halal gratis bagi pelaku usaha mikro dan kecil melalui skema self-declare.',
        link: 'https://halal.go.id/',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Program Digitalisasi UMKM (SME@SME)',
        description: 'Pendampingan transformasi digital agar produk UMKM dapat bersaing di marketplace global.',
        link: 'https://kemenkopukm.go.id/',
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
    await queryInterface.bulkDelete('KemenkopPrograms', null, {});
  }
};
