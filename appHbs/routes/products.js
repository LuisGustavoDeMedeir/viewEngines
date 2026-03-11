var express = require('express');
var router = express.Router();

const db = require('../db');

// GET products list
router.get('/', function(req, res, next) {
  const products = db.get('products').value();
  res.render('products/list', { title: 'Products', products });
});

// GET product detail
router.get('/:id', function(req, res, next) {
  const product = db.get('products').find({ id: parseInt(req.params.id) }).value();
  res.render('products/detail', { title: 'Product Detail', product });
});

// GET related products
router.get('/:id/related', function(req, res, next) {
  res.render('products/related', { title: 'Related Products', id: req.params.id });
});

module.exports = router;
