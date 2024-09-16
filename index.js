require('module-alias/register');
const express = require('express');
const methodOverride = require('method-override');
const routes = require('@routes');
const db = require("@config/connection");

async function startServer() {
    try {
        await db.createCollections();

        const app = express();
        const PORT = 3000;

        app.set("view engine", "ejs");
        app.use(express.urlencoded({extended: true}));
        app.use(methodOverride('_method'));
        app.use(express.static('app/public'));
        app.set('views', 'app/views');

        app.use('/', routes);

        app.listen(PORT, (error) => {
            error ? console.log(error) : console.log(`listening port ${PORT}`);
        });
    } catch (error) {
        console.error('Error starting server:', error);
    }
}

startServer();