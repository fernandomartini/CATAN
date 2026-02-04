const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { Game } = require('./gameEngine');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

const games = new Map();

io.on('connection', (socket) => {
    socket.on('create_game', ({ playerName }) => {
        const roomId = generateRoomId();
        const game = new Game(roomId);
        const { secret } = game.addPlayer(socket.id, playerName);
        games.set(roomId, game);
        socket.join(roomId);
        socket.emit('game_created', { roomId, secret, state: game.getPublicState() });
    });

    socket.on('game_action', ({ roomId, secret, action, payload }) => {
        const game = games.get(roomId);
        if (!game) return;
        
        const result = game.handleAction(secret, action, payload);
        if (result.success) {
            io.to(roomId).emit('state_update', game.getPublicState());
        } else {
            socket.emit('error', result.message);
        }
    });
});

server.listen(3001, () => console.log('Server running on 3001'));