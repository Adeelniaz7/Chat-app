import { useEffect, useState } from "react";
import axios from "axios";
import { useSocket } from "../context/SocketContext.jsx";
import { useNavigate } from "react-router-dom";

function Sidebar({ selectedUser, onSelectUser }) {
  const navigate = useNavigate();
  const { onlineUsers } = useSocket();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Get logged in user from localStorage
  const currentUser = JSON.parse(localStorage.getItem("chatUser"));

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await axios.get("/api/auth/users", {
          headers: { Authorization: `Bearer ${currentUser.token}` },
        });
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("chatUser");
    navigate("/login");
  };

  // Filter users by search
  const filteredUsers = users.filter((u) =>
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-72 glass-card border-r border-white/5 flex flex-col h-full bg-panel/30 backdrop-blur-xl">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 rotate-3 transition-transform group-hover:rotate-0">
               <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-lg text-white tracking-tight">ChatApp</span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-muted hover:text-accent transition-colors rounded-full hover:bg-white/5"
            title="Logout"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>

        {/* Current user info */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary/80 to-primary flex items-center justify-center text-sm font-bold text-white shadow-inner">
            {currentUser?.username?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold truncate">{currentUser?.username}</p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
              <p className="text-muted text-[10px] uppercase tracking-widest font-bold">Online</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative group">
          <input
            type="text"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-dark/50 border border-white/5 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-primary/50 transition-all focus:ring-4 focus:ring-primary/10"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:opacity-100 transition-opacity">
            🔍
          </div>
        </div>
      </div>

      {/* Users list */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 custom-scrollbar">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-3 opacity-50">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-[10px] uppercase tracking-tighter text-muted">Gathering users...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-center py-12 opacity-30">
            <p className="text-sm">No contacts found</p>
          </div>
        ) : (
          filteredUsers.map((user) => {
            const isOnline = onlineUsers.includes(user._id);
            const isSelected = selectedUser?._id === user._id;

            return (
              <button
                key={user._id}
                onClick={() => onSelectUser(user)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl mb-1 transition-all user-item border ${
                  isSelected
                    ? "bg-primary/15 border-primary/30 shadow-lg shadow-black/20"
                    : "border-transparent hover:bg-white/5 active:scale-[0.98]"
                }`}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-lg text-white border border-white/10 transition-transform ${isSelected ? 'scale-110 shadow-lg shadow-primary/20' : ''} bg-card`}>
                    {user.username[0].toUpperCase()}
                  </div>
                  {/* Online dot */}
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-[3px] border-[#161625] ${
                      isOnline ? "bg-green-400" : "bg-gray-500"
                    }`}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className={`text-sm font-semibold truncate ${isSelected ? 'text-primary' : 'text-white'}`}>
                      {user.username}
                    </p>
                  </div>
                  <p className={`text-[10px] font-medium uppercase tracking-wider ${isOnline ? "text-green-400" : "text-muted"}`}>
                    {isOnline ? "Active" : "Offline"}
                  </p>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/5 bg-panel/20 backdrop-blur-md">
        <p className="text-[10px] text-muted text-center uppercase tracking-[0.2em] font-bold">
           Network: {onlineUsers.length} Peer{onlineUsers.length !== 1 ? "s" : ""} Online
        </p>
      </div>
    </div>
  );
}

export default Sidebar;
