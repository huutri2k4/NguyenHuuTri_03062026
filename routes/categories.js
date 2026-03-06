var express = require('express');
var router = express.Router();
let { data } = require('../utils/data')

// GET all categories
router.get('/', function (req, res, next) {
  // Extract unique categories from products data
  let categories = [];
  let categoryMap = new Map();

  data.forEach(product => {
    if (product.category && !product.category.isDeleted) {
      if (!categoryMap.has(product.category.id)) {
        categoryMap.set(product.category.id, product.category);
      }
    }
  });

  categories = Array.from(categoryMap.values());
  res.send(categories);
});

// GET category by id
router.get('/:id', function (req, res, next) {
  let id = parseInt(req.params.id);
  let category = null;

  data.forEach(product => {
    if (product.category && product.category.id === id && !product.category.isDeleted) {
      category = product.category;
    }
  });

  if (category) {
    res.status(200).send(category);
  } else {
    res.status(404).send({
      message: "CATEGORY NOT FOUND"
    });
  }
});

module.exports = router;