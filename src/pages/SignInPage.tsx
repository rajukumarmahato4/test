import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "./Root";

export default function SignInPage() {
  const { setIsLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", background: "#F5F3FF", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <div style={{ background: "#fff", borderRadius: 20, padding: "40px", width: "100%", maxWidth: 440, boxShadow: "0 8px 32px rgba(124,58,237,0.08)", border: "1px solid #EDE9FE" }}>
        <div style={{ textAlign: "center" as const, marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, background: "#EDE9FE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#7C3AED" }} />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Welcome back</h1>
          <p style={{ fontSize: 13, color: "#6B7280" }}>Sign in to your RoomRent Nepal account</p>
        </div>

        {error && (
          <div style={{ background: "#FEF2F2", border: "1px solid #FEE2E2", borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontSize: 13, color: "#DC2626" }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="priya@example.com"
              style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none", boxSizing: "border-box" as const }}
            />
          </div>

          <div style={{ marginBottom: 8, position: "relative" as const }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Password</label>
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Your password"
              style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 10, padding: "10px 40px 10px 14px", fontSize: 13, outline: "none", boxSizing: "border-box" as const }}
            />
            <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute" as const, right: 12, top: 34, background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}>
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <div style={{ textAlign: "right" as const, marginBottom: 24 }}>
            <span style={{ fontSize: 12, color: "#7C3AED", cursor: "pointer", fontWeight: 500 }}>Forgot password?</span>
          </div>

          <button type="submit" disabled={loading} style={{ width: "100%", background: loading ? "#A78BFA" : "#7C3AED", color: "#fff", border: "none", borderRadius: 12, padding: "13px", fontSize: 14, fontWeight: 700, cursor: loading ? "default" : "pointer", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            {loading ? (
              <>
                <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                Signing in...
              </>
            ) : "Sign In"}
          </button>

          <div style={{ textAlign: "center" as const, marginBottom: 16, position: "relative" as const }}>
            <div style={{ height: 1, background: "#E4E4E7", position: "absolute" as const, top: "50%", left: 0, right: 0 }} />
            <span style={{ background: "#fff", padding: "0 12px", fontSize: 12, color: "#6B7280", position: "relative" as const }}>or</span>
          </div>

          <button type="button" style={{ width: "100%", background: "#fff", border: "1px solid #E4E4E7", borderRadius: 12, padding: "11px", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: "#374151" }}>
            <span style={{ fontSize: 16 }}>G</span> Continue with Google
          </button>
        </form>

        <p style={{ textAlign: "center" as const, marginTop: 24, fontSize: 13, color: "#6B7280" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#7C3AED", fontWeight: 600, textDecoration: "none" }}>Register free</Link>
        </p>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
