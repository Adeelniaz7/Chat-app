// userSocketMap stores: { userId: socketId }
// This tracks which users are currently online
const userSocketMap = {};

// Get socket ID of a specific user (to send direct messages)
export const getReceiverSocketId = (userId) => {
  return userSocketMap[userId.toString()];
};

export const initSocket = (io) => {
  io.on("connection", (socket) => {
    console.log(`🔌 Socket connected: ${socket.id}`);

    // Frontend sends userId as query param when connecting
    const userId = socket.handshake.query.userId;

    if (userId && userId !== "undefined") {
      userSocketMap[userId] = socket.id;
      console.log(`👤 User ${userId} is online`);
    }

    // Broadcast updated online users list to ALL clients
    io.emit("onlineUsers", Object.keys(userSocketMap));

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log(`🔌 Socket disconnected: ${socket.id}`);

      if (userId) {
        delete userSocketMap[userId];
        console.log(`👤 User ${userId} went offline`);
      }

      // Update online users for everyone
      io.emit("onlineUsers", Object.keys(userSocketMap));
    });
  });
};
