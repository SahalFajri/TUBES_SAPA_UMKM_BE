const { TechnicalTraining, TechnicalRegistration } = require('../models');

const getAvailableTrainings = async () => {
  // Kita ambil daftar pelatihan beserta jumlah pendaftar saat ini
  const trainings = await TechnicalTraining.findAll({
    include: [{
      model: TechnicalRegistration,
      as: 'registrations',
      attributes: ['id']
    }],
    order: [['date', 'ASC']]
  });

  // Map data untuk menambahkan field 'isFull' dan 'currentRegistrations'
  return trainings.map(t => {
    const currentCount = t.registrations ? t.registrations.length : 0;
    return {
      id: t.id,
      title: t.title,
      description: t.description,
      date: t.date,
      location: t.location,
      instructor: t.instructor,
      quota: t.quota,
      currentRegistrations: currentCount,
      isFull: currentCount >= t.quota
    };
  });
};

const registerUser = async (userId, payload) => {
  // 1. Cari data pelatihan untuk cek kuota
  const training = await TechnicalTraining.findByPk(payload.technicalTrainingId, {
    include: [{ model: TechnicalRegistration, as: 'registrations' }]
  });

  if (!training) throw new Error('Pelatihan tidak ditemukan');

  // 2. Cek apakah user sudah mendaftar sebelumnya
  const alreadyRegistered = training.registrations.find(r => r.userId === userId);
  if (alreadyRegistered) throw new Error('Anda sudah terdaftar di pelatihan ini');

  // 3. Logika Kuota: Cek apakah jumlah pendaftar sudah mencapai limit
  const currentCount = training.registrations.length;
  if (currentCount >= training.quota) {
    throw new Error('Maaf, kuota pelatihan ini sudah penuh');
  }

  // 4. Buat pendaftaran (Tanpa kolom status)
  return await TechnicalRegistration.create({
    userId,
    technicalTrainingId: payload.technicalTrainingId
  });
};

module.exports = { getAvailableTrainings, registerUser };