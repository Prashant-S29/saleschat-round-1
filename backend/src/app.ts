import express from 'express';
import cors from 'cors';
import { Server, Socket } from 'socket.io';
import http from 'http';

const app = express();

app.use(
  cors({
    origin: '*',
  }),
);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

// store connected users
let users: Record<string, string> = {};

io.on('connection', (socket: Socket) => {
  console.log('New user connected:', socket.id);

  // User joins with username
  socket.on('join', (username: string) => {
    users[socket.id] = username;
    console.log(`${username} joined`);

    // send updated user list to everyone
    io.emit('users', users);
  });

  // Handle private messages
  socket.on('private_message', ({ to, message }) => {
    const from = users[socket.id];
    io.to(to).emit('private_message', {
      from,
      message,
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    delete users[socket.id];
    io.emit('users', users);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
