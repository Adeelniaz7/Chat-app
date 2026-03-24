import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";

const SocketContext = createContext(null);

// Custom hook to use socket anywhere
export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    // Get logged in user from localStorage
    const user = JSON.parse(localStorage.getItem("chatUser"));

    if (user) {
      // Connect to socket server, pass userId as query
      const newSocket = io("http://localhost:5000", {
        query: { userId: user._id },
      });

      setSocket(newSocket);

      // Listen for online users updates
      newSocket.on("onlineUsers", (users) => {
        setOnlineUsers(users);
      });

      // Cleanup on unmount
      return () => {
        newSocket.close();
      };
    }
  }, []);

  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};
