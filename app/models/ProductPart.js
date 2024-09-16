const mongoose = require('mongoose');

const productPartSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    detailId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Detail',
        required: true
    },
    quantity: {
        type: Number,
        required: true
    }
}, {
    collection: 'product_parts'
});

const ProductPart = mongoose.model('ProductPart', productPartSchema);
module.exports = ProductPart;
