const { User } = require('../models'); // Import model User dari Sequelize
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async (data) => {
  // 1. Cek email duplikat
  const existingUser = await User.findOne({ where: { email: data.email } });
  if (existingUser) {
    throw new Error('Email sudah terdaftar');
  }

  // 2. Hash password
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // 3. Simpan ke DB
  const newUser = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword
  });

  return newUser;
};

const login = async (email, password) => {
  // 1. Cari user
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error('Email atau password salah');
  }

  // 2. Cek password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('Email atau password salah');
  }

  const token = jwt.sign(
    { id: user.id, email: user.email }, // Payload (data yang disimpan di token)
    process.env.JWT_SECRET,             // Secret Key
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' } // Masa berlaku
  );

  return { user, token };
};

module.exports = { register, login };