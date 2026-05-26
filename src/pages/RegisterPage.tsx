import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, CheckCircle } from "lucide-react";
import { useAuth } from "./Root";

export default function RegisterPage() {
  const { setIsLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"renter" | "landlord">("renter");
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      navigate("/dashboard");
    }, 1200);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "calc(100vh - 64px)" }}>
      {/* Left: Purple promo */}
      <div style={{ background: "linear-gradient(145deg, #2E1065 0%, #4C1D95 60%, #5B21B6 100%)", padding: "60px 48px", display: "flex", flexDirection: "column" as const, justifyContent: "center" }}>
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: "#fff", marginBottom: 12 }}>Join Nepal's most trusted rental platform</h2>
          <p style={{ fontSize: 15, color: "#C4B5FD", lineHeight: 1.7 }}>Find verified rooms, connect with landlords directly, and move in with confidence.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: 16 }}>
          {["No brokerage fees — ever", "Verified landlords only", "Secure in-app messaging", "Real photos, no stock images"].map(item => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(167,139,250,0.2)", border: "1px solid rgba(196,181,253,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CheckCircle size={13} color="#A78BFA" />
              </div>
              <span style={{ fontSize: 14, color: "#E5E7EB" }}>{item}</span>
            </div>
          ))}
        </div>

        {/* Floating preview cards */}
        <div style={{ marginTop: 48, position: "relative" as const, height: 140 }}>
          {[
            { title: "1BHK near Civil Mall", price: "Rs 8,500/mo", emoji: "🏠", top: 0, left: 0 },
            { title: "Studio in Thamel", price: "Rs 18,000/mo", emoji: "🛋️", top: 30, left: 140 },
          ].map(card => (
            <div key={card.title} style={{ position: "absolute" as const, top: card.top, left: card.left, background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 14, padding: "12px 16px", width: 180 }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{card.emoji}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#fff", marginBottom: 2 }}>{card.title}</div>
              <div style={{ fontSize: 11, color: "#A78BFA" }}>{card.price}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Form */}
      <div style={{ background: "#fff", padding: "60px 48px", display: "flex", flexDirection: "column" as const, justifyContent: "center" }}>
        <div style={{ maxWidth: 400, width: "100%" }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Create your account</h2>
          <p style={{ fontSize: 13, color: "#6B7280", marginBottom: 28 }}>Already have an account? <Link to="/login" style={{ color: "#7C3AED", fontWeight: 600, textDecoration: "none" }}>Sign in</Link></p>

          {/* Tab toggle */}
          <div style={{ display: "flex", background: "#F4F4F5", borderRadius: 12, padding: 4, marginBottom: 24 }}>
            {(["renter", "landlord"] as const).map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "8px", borderRadius: 9, border: "none", background: tab === t ? "#fff" : "transparent", color: tab === t ? "#4C1D95" : "#6B7280", fontWeight: tab === t ? 700 : 500, cursor: "pointer", fontSize: 13, boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition: "all .15s" }}>
                {t === "renter" ? "🔍 I'm a Renter" : "🏠 I'm a Landlord"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {[
              { label: "Full Name", key: "name", type: "text", placeholder: "Priya Shrestha" },
              { label: "Email Address", key: "email", type: "email", placeholder: "priya@example.com" },
              { label: "Phone Number", key: "phone", type: "tel", placeholder: "+977 98XXXXXXXX" },
            ].map(field => (
              <div key={field.key} style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>{field.label}</label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key as keyof typeof form]}
                  onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  required
                  style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none", boxSizing: "border-box" as const }}
                />
              </div>
            ))}
            <div style={{ marginBottom: 24, position: "relative" as const }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Password</label>
              <input
                type={showPass ? "text" : "password"}
                placeholder="Min. 8 characters"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
                style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 10, padding: "10px 40px 10px 14px", fontSize: 13, outline: "none", boxSizing: "border-box" as const }}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute" as const, right: 12, top: 34, background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <button type="submit" disabled={loading} style={{ width: "100%", background: loading ? "#A78BFA" : "#7C3AED", color: "#fff", border: "none", borderRadius: 12, padding: "13px", fontSize: 14, fontWeight: 700, cursor: loading ? "default" : "pointer", marginBottom: 14, transition: "background .15s" }}>
              {loading ? "Creating account..." : `Create ${tab === "renter" ? "Renter" : "Landlord"} Account`}
            </button>

            <div style={{ textAlign: "center" as const, marginBottom: 14, position: "relative" as const }}>
              <div style={{ height: 1, background: "#E4E4E7", position: "absolute" as const, top: "50%", left: 0, right: 0 }} />
              <span style={{ background: "#fff", padding: "0 12px", fontSize: 12, color: "#6B7280", position: "relative" as const }}>or continue with</span>
            </div>

            <button type="button" style={{ width: "100%", background: "#fff", border: "1px solid #E4E4E7", borderRadius: 12, padding: "11px", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: "#374151" }}>
              <span style={{ fontSize: 16 }}>G</span> Continue with Google
            </button>

            <p style={{ fontSize: 11, color: "#9CA3AF", textAlign: "center" as const, marginTop: 16, lineHeight: 1.5 }}>
              By creating an account you agree to our{" "}
              <span style={{ color: "#7C3AED", cursor: "pointer" }}>Terms of Service</span> and{" "}
              <span style={{ color: "#7C3AED", cursor: "pointer" }}>Privacy Policy</span>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
