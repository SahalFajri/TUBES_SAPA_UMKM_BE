// backend/controllers/user.controller.js
const userService = require('../services/user.service');

const getProfile = async (req, res) => {
  try {
    // req.user.id didapat dari middleware verifyToken
    const userId = req.user.id;

    // Panggil Koki (Service)
    const user = await userService.getProfile(userId);

    res.status(200).json({
      status: 'success',
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, email } = req.body; // Data dari form Flutter

    // Panggil Koki (Service) untuk update
    await userService.updateProfile(userId, { name, email });

    res.status(200).json({
      status: 'success',
      message: 'Profil berhasil diperbarui',
    });
  } catch (error) {
    res.status(500).json({
      status: 'fail',
      message: error.message,
    });
  }
};

module.exports = { getProfile, updateProfile };