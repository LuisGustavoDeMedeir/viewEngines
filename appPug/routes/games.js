var express = require('express');
var router = express.Router();

const db = require('../db');

// GET games list
router.get('/', function(req, res, next) {
  const games = db.get('games').value();
  res.render('games/list', { title: 'Games', games });
});

// GET game detail
router.get('/:id', function(req, res, next) {
  const game = db.get('games').find({ id: parseInt(req.params.id) }).value();
  res.render('games/detail', { title: 'Game Detail', game });
});

// GET related games
router.get('/:id/related', function(req, res, next) {
  res.render('games/related', { title: 'Related Games', id: req.params.id });
});

module.exports = router;
