const Detail = require('./models/Detail');
const Product = require('./models/Product');
const ProductPart = require('./models/ProductPart');

const resolvers = {
    // Отримати всі деталі
    getAllDetails: async () => {
        return Detail.find({});
    }, // Отримати одну деталь за ID
    getDetail: async ({id}) => {
        return Detail.findById(id);
    }, // Отримати всі продукти
    getAllProducts: async () => {
        const products = await Product.find({});

        // Для кожного продукту шукаємо пов'язані деталі через ProductPart
        return await Promise.all(products.map(async (product) => {
            const parts = await ProductPart.find({productId: product._id}).populate('detailId');
            const details = parts.map(part => ({
                detail: part.detailId, // Отримуємо саму деталь
                quantity: part.quantity // І її кількість
            }));

            return {
                ...product._doc, // Всі поля продукту
                details // Додаємо деталі
            };
        }));
    }, // Отримати продукт за ID
    getProduct: async ({id}) => {
        const product = await Product.findById(id);
        const parts = await ProductPart.find({productId: id}).populate('detailId');

        const details = parts.map(part => ({
            detail: part.detailId, quantity: part.quantity
        }));

        return {
            ...product._doc, details
        };
    },


    createDetail: async ({input}) => {
        return Detail.create(input);
    },

    updateDetail: async ({id, input}) => {
        return Detail.findByIdAndUpdate(id, input, {new: true});
    },

    deleteDetail: async ({id}) => {
        return Detail.findByIdAndDelete(id);
    },

    // Додати новий продукт
    createProduct: async ({input}) => {
        const {name, description, detailIds} = input;
        const newProduct = new Product({name, description});
        await newProduct.save();

        // Якщо були передані деталі, додамо їх у ProductPart
        if (detailIds && detailIds.length > 0) {
            for (const {id, quantity} of detailIds) {
                await ProductPart.create({
                    productId: newProduct._id, detailId: id, quantity
                });
            }
        }

        // Повертаємо продукт разом з деталями
        const parts = await ProductPart.find({productId: newProduct._id}).populate('detailId');
        const details = parts.map(part => ({
            detail: part.detailId, quantity: part.quantity
        }));

        return {
            ...newProduct._doc, details
        };
    },

    // Оновити продукт
    updateProduct: async ({id, input}) => {
        const {name, description, detailIds} = input;
        const product = await Product.findById(id);
        if (!product) throw new Error('Product not found');
        if (name) product.name = name;
        if (description) product.description = description;

        // Оновлюємо деталі продукту в ProductPart
        if (detailIds && detailIds.length > 0) {
            await ProductPart.deleteMany({productId: product._id});
            for (const {id: detailId, quantity} of detailIds) {
                await ProductPart.create({
                    productId: product._id, detailId, quantity
                });
            }
        }

        await product.save();

        // Повертаємо продукт разом з деталями
        const parts = await ProductPart.find({productId: product._id}).populate('detailId');
        const details = parts.map(part => ({
            detail: part.detailId, quantity: part.quantity
        }));

        return {
            ...product._doc, details
        };
    },

    // Видалити продукт
    deleteProduct: async ({id}) => {
        const product = await Product.findById(id);
        if (!product) throw new Error('Product not found');
        await product.deleteOne();
        await ProductPart.deleteMany({productId: id});
        return product;
    }
};

module.exports = resolvers;
