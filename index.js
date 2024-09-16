const express = require('express');
const {graphqlHTTP} = require('express-graphql');
const db = require("./config/connection");
const schema = require("./schema");
const resolvers = require("./resolvers");

async function startServer() {
    try {
        await db.createCollections();

        const app = express();
        const PORT = 3000;

        app.use('/graphql', graphqlHTTP({
            graphiql: true,
            schema: schema,
            rootValue: resolvers
        }));

        app.listen(PORT, (error) => {
            error ? console.log(error) : console.log(`listening port ${PORT}`);
        });
    } catch (error) {
        console.error('Error starting server:', error);
    }
}

startServer();