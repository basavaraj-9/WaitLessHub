export const registerQueueSocketHandlers = (io, socket) => {
  console.log('Client connected to Socket.IO', socket.id);

  socket.on('join_queue_room', (doctorId) => {
    socket.join(`doctor_${doctorId}`);
  });

  socket.on('leave_queue_room', (doctorId) => {
    socket.leave(`doctor_${doctorId}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected', socket.id);
  });
};

