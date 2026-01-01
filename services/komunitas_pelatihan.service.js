const { CommunityTraining, TrainingRegistration } = require('../models');

const getDaftarPelatihan = async () => {
  return await CommunityTraining.findAll({
    order: [['date', 'ASC']]
  });
};

const prosesPendaftaran = async (userId, payload) => {
  // Cek duplikasi pendaftaran pada pelatihan komunitas yang sama
  const sudahDaftar = await TrainingRegistration.findOne({
    where: { userId, trainingId: payload.trainingId }
  });

  if (sudahDaftar) {
    throw new Error('Anda sudah terdaftar di pelatihan komunitas ini');
  }

  return await TrainingRegistration.create({
    userId,
    trainingId: payload.trainingId,
    namaLengkap: payload.namaLengkap,
    email: payload.email,
    noHp: payload.noHp
  });
};

module.exports = { getDaftarPelatihan, prosesPendaftaran };