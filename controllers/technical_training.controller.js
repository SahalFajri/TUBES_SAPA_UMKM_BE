const technicalService = require('../services/technical_training.service');

const getTrainings = async (req, res) => {
  try {
    const data = await technicalService.getAvailableTrainings();
    res.status(200).json({ status: 'success', data });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const postRegistration = async (req, res) => {
  try {
    const result = await technicalService.registerUser(req.user.id, req.body);
    res.status(201).json({
      status: 'success',
      message: 'Berhasil mendaftar pelatihan teknis',
      data: result
    });
  } catch (error) {
    // Jika penuh atau sudah daftar, kirim 400 Bad Request
    const isClientError = error.message.includes('penuh') || error.message.includes('terdaftar');
    res.status(isClientError ? 400 : 500).json({
      status: 'fail',
      message: error.message
    });
  }
};

module.exports = { getTrainings, postRegistration };