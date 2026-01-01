const authService = require('../services/auth.service');

const register = async (req, res) => {
  try {
    const user = await authService.register(req.body);
    res.status(201).json({
      status: 'success',
      message: 'Registrasi berhasil',
      data: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.login(email, password);

    res.status(200).json({
      status: 'success',
      message: 'Login berhasil',
      data: {
        user: { id: user.id, name: user.name, email: user.email },
        token: token
      }
    });
  } catch (error) {
    res.status(401).json({ status: 'fail', message: error.message });
  }
};

module.exports = { register, login };