require('module-alias/register');
const methodOverride = require('method-override');
const routes = require('@routes');
const db = require("@config/connection");
const {static} = require("express");
const {join} = require("node:path");

const app = require('express')();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const PORT = 3001;

app.set("view engine", "ejs");
app.use(static(join(__dirname, 'app/public')));
app.set('views', join(__dirname, 'app/views'));

app.use('/', routes);

io.on('connection', socket => {
    console.log('A user connected');
    socket.emit('chat message', 'Welcome to the chat!');
    socket.on('chat message', msg => {
        io.emit('chat message', msg);
    });
    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

app.listen(PORT, (error) => {
    error ? console.log(error) : console.log(`listening port ${PORT}`);
});