var express = require('express');
var router = express.Router();

function requireAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  req.flash('error', 'Anda harus login untuk mengakses halaman ini.');
  res.redirect('/users/login');
}

/* GET home page. */
router.get('/', requireAuth, function(req, res, next) {
  res.render('index', {
     title: 'SELAMAT DATANG' ,
    pres: 'JANGAN KAGET YA, INI ADALAH WEBSITE SAYA'
    });
});

/* GET logout. */
router.get('/logout', function(req, res, next) {
  // Clear session if using sessions
  if (req.session) {
    req.session.destroy(function(err) {
      if (err) {
        return next(err);
      }
      res.redirect('/users/login');
    });
  } else {
    res.redirect('/users/login');
  }
});

module.exports = router;
