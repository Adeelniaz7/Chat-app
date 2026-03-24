import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Home from "./pages/Home.jsx";
import { SocketProvider } from "./context/SocketContext.jsx";

// Helper: check if user is logged in
const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("chatUser"));
  } catch {
    return null;
  }
};

// Protected Route wrapper
const PrivateRoute = ({ children }) => {
  const user = getUser();
  return user ? children : <Navigate to="/login" />;
};

// Public Route: redirect to home if already logged in
const PublicRoute = ({ children }) => {
  const user = getUser();
  return !user ? children : <Navigate to="/" />;
};

function App() {
  return (
    <BrowserRouter>
      <SocketProvider>
        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />
          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </SocketProvider>
    </BrowserRouter>
  );
}

export default App;
