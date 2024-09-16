const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        maxlength: 50,
        required: true
    },
    description: {
        type: String,
        maxlength: 256
    },
    created: {
        type: Date,
        default: Date.now
    }
}, {
    collection: 'products'
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;