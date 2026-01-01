const komunitasPelatihanService = require('../services/komunitas_pelatihan.service');

const getListPelatihan = async (req, res) => {
  try {
    const data = await komunitasPelatihanService.getDaftarPelatihan();
    res.status(200).json({ status: 'success', data });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const postDaftarKomunitas = async (req, res) => {
  try {
    const result = await komunitasPelatihanService.prosesPendaftaran(req.user.id, req.body);
    res.status(201).json({
      status: 'success',
      message: 'Pendaftaran pelatihan komunitas berhasil',
      data: result
    });
  } catch (error) {
    const statusCode = error.message.includes('terdaftar') ? 400 : 500;
    res.status(statusCode).json({ status: 'fail', message: error.message });
  }
};

module.exports = { getListPelatihan, postDaftarKomunitas };