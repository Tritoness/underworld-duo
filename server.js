// Clean Underworld Duo Server
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Serve the public folder (your HTML, CSS, JS files)
app.use(express.static('public'));

// Simple connection log
io.on('connection', function(socket) {
    console.log('✅ Player connected: ' + socket.id);
    
    socket.on('disconnect', function() {
        console.log('Player disconnected: ' + socket.id);
    });
});

const PORT = 3000;
server.listen(PORT, function() {
    console.log('');
    console.log('🚀 UNDERWORLD DUO SERVER IS RUNNING!');
    console.log('📌 Open this link on your phones:');
    console.log('   http://localhost:3000');
    console.log('');
    console.log('Keep this window open!');
});