const Product = require("@models/Product");
const {handleError} = require("@errors/errorHandler");
const {messages} = require("@messages");

class ProductController {
    async getListPage(req, res) {
        try {
            res.render('products', {
                products: await Product.find()
            });
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    };

    async show(req, res) {
        try {
            const product = await Product.findById(req.params.id);
            if (!product) return res.status(404).json({message: messages.error.notFound});
            res.status(200).json(product);
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    };

    async getCreatePage(req, res) {
        res.render('products/create');
    };

    async store(req, res) {
        try {
            Product.create(req.body);
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
        res.redirect('/products');
    };

    async getEditPage(req, res) {
        try {
            res.render('products/edit', {
                product: await Product.findById(req.params.id)
            });
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    };

    async update(req, res) {
        try {
            const product = await Product.findById(req.params.id);
            const updatedProduct = await Product.updateOne(product, req.body, {new: true});
            if (!updatedProduct) res.redirect('/products');
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
        res.redirect('/products');
    };

    async destroy(req, res) {
        try {
            const product = await Product.findById(req.params.id);
            const result = await product.deleteOne();
            if (!result) return res.status(404).json({message: messages.error.notFound});
            res.redirect('/products');
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    }
}

module.exports = new ProductController();