import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import ChatWindow from "../components/ChatWindow.jsx";

function Home() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="h-screen relative flex overflow-hidden bg-[#07070F]">
      {/* Sidebar - user list */}
      <Sidebar selectedUser={selectedUser} onSelectUser={setSelectedUser} />

      {/* Chat area */}
      <div className="flex-1 flex flex-col relative">
        {/* Background glow for the empty state area */}
        {!selectedUser && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] animate-pulse" />
          </div>
        )}

        {selectedUser ? (
          <ChatWindow selectedUser={selectedUser} />
        ) : (
          // Empty state with high glassmorphism
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4 z-10 animate-pop-in">
            <div className="w-24 h-24 rounded-[2.5rem] glass-card flex items-center justify-center mb-8 rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl shadow-primary/20 bg-primary/10 border-primary/20">
              <span className="text-5xl drop-shadow-lg">🛸</span>
            </div>
            <h2 className="text-3xl font-black text-white mb-3 tracking-tighter">
              Awaiting <span className="text-primary">Transmission</span>
            </h2>
            <p className="text-muted/60 text-sm max-w-xs font-medium uppercase tracking-[0.2em] leading-relaxed">
              Select a peer from the terminal to initialize encrypted link
            </p>
            
            {/* Visual hint */}
            <div className="mt-12 flex items-center gap-2 opacity-30">
               <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Scanning for active signals...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
