const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Kita bungkus dalam fungsi yang menerima parameter 'folderName'
const createUploader = (folderName) => {

  // 1. Tentukan folder dinamis
  const uploadDir = `public/uploads/${folderName}/`;

  // Pastikan folder ada, kalau belum ada dibuatkan
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // 2. Konfigurasi Storage
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, uploadDir); // Simpan sesuai folder yang diminta
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(file.originalname);
      // Nama file jadi: folder-timestamp.ext (contoh: merek-12345.jpg)
      cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
    }
  });

  // 3. Filter File (Sama untuk semua)
  const fileFilter = (req, file, cb) => {
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Format file salah! Hanya JPG, PNG, dan PDF.'), false);
    }
  };

  // Kembalikan objek Multer yang sudah jadi
  return multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: fileFilter
  });
};

module.exports = createUploader;