const fs = require('fs');

const deleteUploadedFiles = (files) => {
  if (!files) return;

  // req.files formatnya object: { fotoKtp: [file], skdFile: [file] }
  // Kita ambil semua value-nya lalu di-loop
  Object.values(files).forEach((fileArray) => {
    fileArray.forEach((file) => {
      try {
        // Hapus file fisik
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      } catch (err) {
        console.error("Gagal menghapus file sampah:", err);
      }
    });
  });
};

module.exports = { deleteUploadedFiles };