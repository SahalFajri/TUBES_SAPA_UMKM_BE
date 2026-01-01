// backend/services/user.service.js
const { User } = require('../models'); // Sesuaikan path model User kamu

const getProfile = async (userId) => {
  // Logic ambil data dari DB
  const user = await User.findByPk(userId, {
    attributes: ['id', 'name', 'email', 'createdAt'] // Password jangan dibawa
  });

  if (!user) {
    throw new Error('User tidak ditemukan');
  }

  return user;
};

const updateProfile = async (userId, data) => {
  // Logic update ke DB
  // 'data' isinya { name: "...", email: "..." }

  // Cek dulu apakah user ada
  const user = await User.findByPk(userId);
  if (!user) {
    throw new Error('User tidak ditemukan');
  }

  // Lakukan update
  await user.update({
    name: data.name,
    email: data.email
  });

  return user;
};

module.exports = { getProfile, updateProfile };