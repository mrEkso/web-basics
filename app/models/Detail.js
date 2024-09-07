const mongoose = require('mongoose');

const detailSchema = new mongoose.Schema({
    name: {
        type: String,
        maxlength: 100,
        required: true
    },
    number: {
        type: String,
        maxlength: 20,
        required: true
    },
    material: {
        type: String,
        maxlength: 100
    },
    created: {
        type: Date,
        default: Date.now
    }
}, {
    collection: 'details'
});

const Detail = mongoose.model('Detail', detailSchema);
module.exports = Detail;
