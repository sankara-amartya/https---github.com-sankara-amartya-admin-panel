import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, AlertCircle, KeyRound } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { mockLogin } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Simulate network request delay
      await new Promise(resolve => setTimeout(resolve, 600));

      let assignedRole: "admin" | "teacher" | "student" | null = null;

      // Backdoor logic
      if (email === "admin@demo.com" && password === "admin123") assignedRole = "admin";
      else if (email === "teacher@demo.com" && password === "teacher123") assignedRole = "teacher";
      else if (email === "student@demo.com" && password === "student123") assignedRole = "student";

      if (assignedRole) {
        mockLogin(assignedRole);
        if (assignedRole === "admin") navigate("/admin");
        else if (assignedRole === "teacher") navigate("/teacher");
        else navigate("/student");
      } else {
        throw new Error("Invalid credentials.");
      }
    } catch (err: any) {
      setError(err.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-600 rounded-3xl flex items-center justify-center text-white font-black text-3xl mx-auto mb-6 shadow-xl shadow-primary-500/20">A</div>
          <h1 className="text-3xl font-black text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-relaxed">Enter your credentials to access the secure administrative portal.</p>
        </div>

        {/* Development Backdoor Info */}
        <div className="mb-6 p-4 bg-primary-50 border border-primary-200 rounded-2xl">
          <div className="flex items-center text-primary-700 text-xs font-bold uppercase tracking-wider mb-2">
            <KeyRound size={14} className="mr-2" /> Backdoor Access (Dev Only)
          </div>
          <ul className="text-xs text-primary-600 space-y-1 font-medium">
            <li>Admin: <b className="text-primary-800">admin@demo.com / admin123</b></li>
            <li>Teacher: <b className="text-primary-800">teacher@demo.com / teacher123</b></li>
            <li>Student: <b className="text-primary-800">student@demo.com / student123</b></li>
          </ul>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-danger/10 border border-danger/20 rounded-2xl flex items-center text-danger text-sm font-bold">
            <AlertCircle size={18} className="mr-3 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email System</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                placeholder="Developer ID..."
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Access Pass</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-primary-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary-500/20 hover:bg-primary-700 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? "Authorizing..." : "Initiate Access"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
