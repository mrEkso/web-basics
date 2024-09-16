const Product = require("@models/Product");
const Detail = require("@models/Detail");
const ProductPart = require("@models/ProductPart");
const {handleError} = require("@errors/errorHandler");
const {messages} = require("@messages");

class ProductController {
    async getListPage(req, res) {
        try {
            const products = await Product.find();
            const productDetails = {};

            // Для кожного продукту отримуємо пов'язані деталі через ProductPart
            for (const product of products) {
                const parts = await ProductPart.find({productId: product._id}).populate('detailId');
                productDetails[product._id] = parts; // Зберігаємо деталі для кожного продукту
            }

            res.render('products', {
                products,
                productDetails // Передаємо деталі в шаблон
            });
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    };

    async show(req, res) {
        try {
            const product = await Product.findById(req.params.id);
            if (!product) return res.status(404).json({message: messages.error.notFound});

            // Отримуємо всі частини продукту
            const productParts = await ProductPart.find({productId: product._id}).populate('detailId');

            // Формуємо результат з частинами
            const productWithDetails = {
                ...product.toObject(), // Перетворюємо продукт у простий об'єкт
                parts: productParts // Додаємо частини з деталями
            };

            res.status(200).json(productWithDetails);
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    }

    async getCreatePage(req, res) {
        try {
            const details = await Detail.find(); // Отримуємо список деталей
            res.render('products/create', {details}); // Відображаємо деталі
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    };

    async store(req, res) {
        try {
            const {name, description, details} = req.body;
            const newProduct = await Product.create({name, description});

            if (details) {
                for (const detail of details) {
                    await ProductPart.create({
                        productId: newProduct._id,
                        detailId: detail.id,
                        quantity: detail.quantity
                    });
                }
            }
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
        res.redirect('/products');
    };

    async getEditPage(req, res) {
        try {
            const product = await Product.findById(req.params.id);
            const details = await Detail.find();
            const productParts = await ProductPart.find({productId: product._id}).populate('detailId');
            res.render('products/edit', {
                product,
                details,
                productParts,
            });
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    };

    async update(req, res) {
        try {
            const product = await Product.findById(req.params.id);
            const {details} = req.body;
            if (details) {
                await ProductPart.deleteMany({productId: product._id});
                for (const detail of details) {
                    if (detail.id) {  // Перевіряємо, що є обране значення
                        await ProductPart.create({
                            productId: product._id,
                            detailId: detail.id,
                            quantity: detail.quantity
                        });
                    }
                }
            } else
                await ProductPart.deleteMany({productId: product._id});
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