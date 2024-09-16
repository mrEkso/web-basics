const express = require('express');
const router = express.Router();

const welcomeController = require("@controllers/welcomeController");
const detailController = require("@controllers/detailController");
const productController = require("@controllers/productController");

/* welcome */
router.get('/', welcomeController.getWelcomePage);

/* details */
router.get('/details', detailController.getListPage);
router.get('/details/create', detailController.getCreatePage);
router.get('/details/edit/:id', detailController.getEditPage);
router.get('/details/:id', detailController.show);
router.post('/details/store', detailController.store);
router.post('/details/update/:id', detailController.update);
router.post('/details/destroy/:id', detailController.destroy);

/* products */
router.get('/products', productController.getListPage);
router.get('/products/create', productController.getCreatePage);
router.get('/products/edit/:id', productController.getEditPage);
router.get('/products/:id', productController.show);
router.post('/products/store', productController.store);
router.post('/products/update/:id', productController.update);
router.post('/products/destroy/:id', productController.destroy);

module.exports = router;
