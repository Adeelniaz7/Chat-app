import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useSocket } from "../context/SocketContext.jsx";
import MessageInput from "./MessageInput.jsx";

function ChatWindow({ selectedUser }) {
  const { socket, onlineUsers } = useSocket();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef(null);

  const currentUser = JSON.parse(localStorage.getItem("chatUser"));
  const isOnline = onlineUsers.includes(selectedUser._id);

  // Fetch message history when a user is selected
  useEffect(() => {
    const fetchMessages = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(`/api/messages/${selectedUser._id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` },
        });
        setMessages(data);
      } catch (err) {
        console.error("Failed to fetch messages:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [selectedUser._id]);

  // Listen for real-time incoming messages
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (newMessage) => {
      // Only add message if it's from the currently selected user
      const isFromSelected =
        newMessage.senderId === selectedUser._id ||
        newMessage.receiverId === selectedUser._id;

      if (isFromSelected) {
        setMessages((prev) => {
          if (prev.some((m) => m._id === newMessage._id)) return prev;
          return [...prev, newMessage];
        });
      }
    };

    socket.on("newMessage", handleNewMessage);

    // Cleanup: remove listener when component re-renders
    return () => socket.off("newMessage", handleNewMessage);
  }, [socket, selectedUser._id]);

  // Auto scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Called from MessageInput when user sends a message
  const handleSendMessage = async (text) => {
    try {
      const { data } = await axios.post(
        `/api/messages/send/${selectedUser._id}`,
        { message: text },
        { headers: { Authorization: `Bearer ${currentUser.token}` } }
      );
      // Add our own sent message to state if not already there
      setMessages((prev) => {
        if (prev.some((m) => m._id === data._id)) return prev;
        return [...prev, data];
      });
    } catch (err) {
      console.error("Failed to send message:", err);
    }
  };

  // Format timestamp
  const formatTime = (dateStr) => {
    return new Date(dateStr).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 glass-card bg-opacity-50">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent border border-white/20 flex items-center justify-center font-bold text-white shadow-lg">
            {selectedUser.username[0].toUpperCase()}
          </div>
          <span
            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-panel shadow-sm ${
              isOnline ? "bg-green-400 animate-pulse" : "bg-gray-500"
            }`}
          />
        </div>
        <div>
          <h2 className="text-white font-semibold tracking-tight">{selectedUser.username}</h2>
          <p className={`text-[10px] uppercase tracking-wider font-medium ${isOnline ? "text-green-400" : "text-muted"}`}>
            {isOnline ? "• Active now" : "• Offline"}
          </p>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 custom-scrollbar">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
            <div className="text-4xl mb-2">💬</div>
            <p className="text-muted text-sm">No messages yet.</p>
            <p className="text-muted text-xs mt-1">Say hello to {selectedUser.username}!</p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMine = msg.senderId === currentUser._id;

            return (
              <div
                key={msg._id}
                className={`flex ${isMine ? "justify-end" : "justify-start"} animate-pop-in`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div
                  className={`max-w-[80%] lg:max-w-md px-4 py-2.5 rounded-2xl text-sm message-bubble ${
                    isMine
                      ? "bg-primary text-white rounded-br-none shadow-lg shadow-primary/20 bg-gradient-to-br from-primary to-[#5a52e6]"
                      : "bg-[#1A1A2E]/80 backdrop-blur-md border border-white/10 text-white rounded-bl-none"
                  }`}
                >
                  <p className="leading-relaxed">{msg.message}</p>
                  <p
                    className={`text-[10px] mt-1.5 font-medium ${
                      isMine ? "text-white/70" : "text-muted"
                    } text-right`}
                  >
                    {formatTime(msg.createdAt)}
                  </p>
                </div>
              </div>
            );
          })
        )}
        {/* Scroll anchor */}
        <div ref={bottomRef} />
      </div>

      {/* Message input */}
      <MessageInput onSend={handleSendMessage} />
    </div>
  );
}

export default ChatWindow;
