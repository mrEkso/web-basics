const mongoose = require('mongoose');

const dbURI = process.env.MONGO_URI;

exports.connect = () => {
    mongoose.connect(dbURI)
        .then(() => console.log("Database connected"))
        .catch(err => console.error("Database connection error: ", err));
};