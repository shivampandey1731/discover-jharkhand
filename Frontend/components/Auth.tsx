import { useState } from "react";
import axios from "axios";

export default function Auth({ onLogin }: { onLogin: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

      const payload = isLogin
        ? { email, password }
        : { fullName, email, password };

      const res = await axios.post(url, payload);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        onLogin(); // 🔁 redirect to home
      } else {
        setMessage(res.data.message);
      }
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl font-bold text-center text-white mb-6">
          {isLogin ? "Login" : "Register"}
        </h2>

        {message && <p className="text-center text-emerald-400">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              placeholder="Full Name"
              className="w-full p-3 rounded bg-white/10 text-white"
              required
            />
          )}

          <input
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            className="w-full p-3 rounded bg-white/10 text-white"
            required
          />

          <input
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="w-full p-3 rounded bg-white/10 text-white"
            required
          />

          <button
            disabled={loading}
            className="w-full bg-emerald-600 py-3 rounded text-white"
          >
            {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="text-center text-white/50 mt-4">
          {isLogin ? "No account?" : "Already have account?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-emerald-400"
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}
