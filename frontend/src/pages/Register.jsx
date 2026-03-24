import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }
    setLoading(true);
    try {
      const { data } = await axios.post("/api/auth/register", formData);
      localStorage.setItem("chatUser", JSON.stringify(data));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 overflow-hidden bg-[#07070F]">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <div className="w-full max-w-md relative z-10 animate-pop-in">
        {/* Logo Section */}
        <div className="text-center mb-10 group cursor-default">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-gradient-to-tr from-accent to-primary mb-6 shadow-2xl -rotate-6 transition-all duration-500 group-hover:rotate-0 group-hover:scale-110 shadow-accent/30 relative">
             <div className="absolute inset-0 bg-white/20 rounded-[2rem] blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
             <span className="text-4xl">✨</span>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2">
            New <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">Identity</span>
          </h1>
          <p className="text-muted/60 text-sm font-medium uppercase tracking-[0.3em]">Join the Network</p>
        </div>

        {/* glass-card */}
        <div className="glass-card rounded-[2.5rem] p-10 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
          
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm flex items-center gap-3 animate-shake">
              <span className="text-lg">⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="group/input relative">
              <label className="block text-[10px] uppercase tracking-widest text-muted/80 font-bold mb-2 ml-1 transition-all group-focus-within/input:text-accent">
                Callsign / Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Star-Lord"
                required
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/10 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all font-medium"
              />
            </div>

            <div className="group/input relative">
              <label className="block text-[10px] uppercase tracking-widest text-muted/80 font-bold mb-2 ml-1 transition-all group-focus-within/input:text-accent">
                Comm-Link Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="user@nebula.net"
                required
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/10 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all font-medium"
              />
            </div>

            <div className="group/input relative">
              <label className="block text-[10px] uppercase tracking-widest text-muted/80 font-bold mb-2 ml-1 transition-all group-focus-within/input:text-accent">
                Encryption Key
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
                required
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/10 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative group/btn overflow-hidden h-14 bg-gradient-to-r from-accent to-[#d63d59] rounded-2xl font-bold text-white shadow-xl shadow-accent/20 hover:shadow-accent/40 active:scale-[0.98] transition-all disabled:opacity-50 mt-4"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10">
                {loading ? "Establishing Link..." : "Generate Identity"}
              </span>
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-muted/60 text-xs font-medium uppercase tracking-widest">
              Already in the system?{" "}
              <Link to="/login" className="text-accent hover:text-primary font-black transition-colors underline-offset-4 hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
