require('module-alias/register');
const methodOverride = require('method-override');
const routes = require('@routes');
const db = require("@config/database");
const Message = require("@models/Message");
const User = require("@models/User");
const {static, urlencoded, json} = require("express");
const {join} = require("node:path");

const app = require('express')();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const PORT = 3000;

app.set("view engine", "ejs");
app.use(static(join(__dirname, 'app/public')));
app.set('views', join(__dirname, 'app/views'));

app.use(urlencoded({extended: true}));
app.use(json());

app.use('/', routes);

const usersInRoom = {};

io.on('connection', (socket) => {
    socket.on('join room', ({room, username}) => {
        socket.join(room);
        socket.username = username;
        socket.room = room;

        if (!usersInRoom[room]) {
            usersInRoom[room] = [];
        }
        usersInRoom[room].push(username);

        socket.broadcast.to(room).emit('chat message', {
            msg: `User ${username} has joined the chat!`,
            username: 'Admin',
            time: new Date().toLocaleTimeString()
        });

        // Оновлюємо список користувачів для всіх
        io.to(room).emit('update users', usersInRoom[room]);
    });

    socket.on('chat message', async ({msg, room, username}) => {
        try {
            let user = await User.findOrCreate({where: {username}});
            let userId = user[0].id;

            await Message.create({
                text: msg,
                room: room,
                userId: userId
            });

            io.to(room).emit('chat message', {
                msg,
                username,
                time: new Date().toLocaleTimeString()
            });
        } catch (err) {
            console.error('Error inserting message:', err);
        }
    });

    socket.on('disconnect', () => {
        const {username, room} = socket;
        socket.leave(room);
        if (!username || !room || !usersInRoom[room]) {
            // Якщо інформація відсутня, просто ігноруємо подію
            return;
        }
        // Видаляємо користувача зі списку
        usersInRoom[room] = usersInRoom[room].filter(user => user !== username);

        socket.broadcast.to(room).emit('chat message', {
            msg: `User ${username} has disconnected!`,
            username: 'Admin',
            time: new Date().toLocaleTimeString()
        });

        // Оновлюємо список користувачів для всіх
        io.to(room).emit('update users', usersInRoom[room]);
    });
});

db.sync().then(() => {
    http.listen(PORT, () => {
        console.log(`Server listening on:${PORT}`);
    });
});