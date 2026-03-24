# 💬 Real-Time Chat App

Full-stack real-time chat app built with React, Node.js, Socket.io, and MongoDB.

## Features
- JWT Authentication (Register / Login)
- Real-time messaging with Socket.io
- Online/Offline user status
- Message history stored in MongoDB
- User search in sidebar
- Auto-scroll to latest message

## Tech Stack
| Layer | Tech |
|-------|------|
| Frontend | React + Tailwind CSS + Vite |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Realtime | Socket.io |
| Auth | JWT + bcryptjs |

---

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `/backend`:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=any_random_secret_string
PORT=5000
```

Start backend:
```bash
npm run dev
```

---

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`  
Backend runs on: `http://localhost:5000`

---

## Project Structure
```
chat-app/
├── backend/
│   ├── models/        → User.js, Message.js
│   ├── routes/        → auth.js, messages.js
│   ├── middleware/    → protect.js (JWT check)
│   ├── socket/        → socket.js (online tracking)
│   └── server.js      → main entry point
│
└── frontend/
    └── src/
        ├── pages/      → Login, Register, Home
        ├── components/ → Sidebar, ChatWindow, MessageInput
        ├── context/    → SocketContext (global socket)
        └── App.jsx     → Routes
```

---

## How It Works (Important — Read This)

### Authentication Flow
1. User registers → password hashed with bcrypt → saved in MongoDB
2. User logs in → JWT token generated → stored in localStorage
3. Every API request sends token in `Authorization: Bearer <token>` header
4. Backend `protect.js` middleware verifies token on protected routes

### Real-Time Flow
1. When user logs in, frontend connects to Socket.io with their `userId`
2. Backend maps `userId → socketId` in memory (`userSocketMap`)
3. When a message is sent → saved to DB → if receiver is online, emitted via socket
4. Frontend listens for `newMessage` event and updates UI instantly

### Online Status
- When user connects → their userId added to `userSocketMap`
- `onlineUsers` array broadcast to ALL clients
- When user disconnects → removed from map → broadcast again

---

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /api/auth/register | ❌ | Register new user |
| POST | /api/auth/login | ❌ | Login |
| GET | /api/auth/users | ✅ | Get all users |
| GET | /api/auth/me | ✅ | Get current user |
| GET | /api/messages/:userId | ✅ | Get conversation |
| POST | /api/messages/send/:receiverId | ✅ | Send message |
