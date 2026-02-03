import { useState, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../services/newsApi";



function HoverText({ text, wave = false }) {
  return (
    <>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className={`${wave ? "flow-letter" : "letter"}`}
          style={
            wave
              ? { animationDelay: `${i * 0.18}s` }
              : undefined
          }
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </>
  );
}

function Login() {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isRegister) {
        await registerUser({ name, email, password });
        setSuccess("Account created. Please login.");
        setIsRegister(false);
        setName("");
        setPassword("");
      } else {
        const user = await loginUser({ email, password });
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/home");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex">
      

      {/* LEFT PANEL */}
      <div className="w-2/5 bg-blue-500/95 backdrop-blur-sm relative z-10 flex items-center justify-center">
        <div className="text-center">
              <div className="font-tunnepinta text-[11rem] leading-[0.85] font-bold text-white text-shadow-brand">
                <HoverText text="NEWS" />
              </div>

              <div className="font-tunnepinta tracking-wider text-[11rem] mt-6 leading-[0.85] font-bold text-white text-shadow-brand">
                <HoverText text="FLOW" wave />
              </div>
          <p className="font-tunnepinta mt-10 text-xl tracking-wide text-yellow-400">
            Smart. Personal. Fast.
          </p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-3/5 bg-white/90 backdrop-blur-sm flex items-center justify-center relative z-10">
        <form onSubmit={handleSubmit} className="w-96">
          <h2 className="text-xl font-semibold mb-6 text-center">
            {isRegister ? "Sign up" : "Login"}
          </h2>

          {error && (
            <p className="text-red-600 text-sm mb-3 text-center">{error}</p>
          )}

          {success && (
            <p className="text-green-600 text-sm mb-3 text-center">{success}</p>
          )}

          {isRegister && (
            <input
              type="text"
              placeholder="Full name"
              className="w-full border rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            disabled={loading}
            className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition disabled:opacity-60"
          >
            {loading
              ? isRegister
                ? "Creating account..."
                : "Logging in..."
              : isRegister
              ? "Sign up"
              : "Login"}
          </button>

          <div className="text-center mt-4 text-sm">
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
                setSuccess("");
              }}
              className="text-blue-600 hover:underline"
            >
              {isRegister
                ? "Already have an account? Login"
                : "New here? Create an account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
