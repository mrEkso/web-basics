const mongoose = require('mongoose');

const mongoURI = 'mongodb://127.0.0.1:27017/technological_maps_db?authSource=admin';
mongoose.connect(mongoURI);

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function () {
    console.log('Connected to MongoDB!');
});

module.exports = db;