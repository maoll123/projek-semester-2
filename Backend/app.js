var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
require('dotenv').config();
const cors = require('cors');
const { onlyDomain } = require('./config/middleware/corsOptions');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var aboutRouter = require('./routes/about');
var kipkRouter = require('./routes/kip-k');
var kategoriRouter = require('./routes/kategori');
var produkRouter = require('./routes/produk');
var mahasiswaRouter = require('./routes/mahasiswa');

// Auth Routes
var authRouter = require('./routes/auth/index');

// API Routes
var apiKategoriRouter = require('./routes/api/kategori');
var apiProdukRouter = require('./routes/api/produk');
var apiMahasiswaRouter = require('./routes/api/mahasiswa');
var apiUsersRouter = require('./routes/api/users');
var apiAuthRouter = require('./routes/api/auth');

// add session + flash support for storing messages
var session = require('express-session');
var flash = require('express-flash');

var app = express();


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(cors(onlyDomain));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));




app.use(session({
  secret: 'keyboard cat',          
  resave: false,
  saveUninitialized: true
}));
app.use(flash());

app.use(function(req, res, next) {
  res.locals.messages = req.flash();
  res.locals.user = req.session.user || null;
  next();
});

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/about', aboutRouter);
app.use('/kip-k', kipkRouter);
app.use('/kategori', kategoriRouter);
app.use('/produk', produkRouter);
app.use('/mahasiswa', mahasiswaRouter);
app.use('/auth', authRouter);

// API Routes
app.use('/api/kategori', apiKategoriRouter);
app.use('/api/produk', apiProdukRouter);
app.use('/api/mahasiswa', apiMahasiswaRouter);
app.use('/api/users', apiUsersRouter);
app.use('/api/auth', apiAuthRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
