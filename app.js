require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const cors = require('cors');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const authRouter = require('./routes/auth.route')
// Layanan
const nibRoute = require("./routes/nib.route");
const merekRoute = require("./routes/merek.route");
const sertifikasiRoute = require("./routes/sertifikasi.route");
// Program
const kurRoute = require("./routes/kur.route");
const umiRoute = require("./routes/umi.route");
const lpdbRoute = require("./routes/lpdb.route");
const inkubasiRoute = require("./routes/inkubasi.route");
// Pelaporan
const kegiatanRoute = require("./routes/pelaporan_kegiatan.route");
const profilRoute = require("./routes/profil_umkm.route");
// Komunitas
const forumRoute = require("./routes/forum.route");
const pelatihanRoute = require("./routes/komunitas_pelatihan.route");
const kemenkopProgramRoute = require("./routes/kemenkop_program.route");
// Pelatihan
const technicalRoute = require('./routes/technical_training.route');
const elearningRoute = require('./routes/elearning.route');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/api/users', usersRouter);
app.use('/api/auth', authRouter);
// Layanan
app.use("/api/layanan/nib", nibRoute);
app.use("/api/layanan/merek", merekRoute);
app.use("/api/layanan/sertifikasi", sertifikasiRoute);
// Program
app.use("/api/program/kur", kurRoute);
app.use("/api/program/umi", umiRoute);
app.use("/api/program/lpdb", lpdbRoute);
app.use("/api/program/inkubasi", inkubasiRoute);
// Pelaporan
app.use("/api/pelaporan-data/kegiatan", kegiatanRoute);
app.use("/api/pelaporan-data/profil", profilRoute);
// Komunitas
app.use("/api/komunitas/forum", forumRoute);
app.use("/api/komunitas/pelatihan", pelatihanRoute);
app.use("/api/komunitas/kemenkop-program", kemenkopProgramRoute);
// Pelatihan
app.use('/api/pelatihan/teknis', technicalRoute);
app.use('/api/pelatihan/elearning', elearningRoute);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
