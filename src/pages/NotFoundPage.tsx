import { Link } from "react-router";
import { Home, Search } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: "calc(100vh - 64px)", background: "#F5F3FF", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <div style={{ textAlign: "center" as const, maxWidth: 440 }}>
        {/* SVG Door illustration */}
        <svg width="120" height="140" viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ margin: "0 auto 24px", display: "block" }}>
          <rect x="15" y="10" width="90" height="120" rx="6" fill="#EDE9FE" stroke="#DDD6FE" strokeWidth="2" />
          <rect x="20" y="15" width="80" height="110" rx="4" fill="#F5F3FF" />
          <rect x="25" y="20" width="32" height="48" rx="3" fill="#DDD6FE" />
          <rect x="63" y="20" width="32" height="48" rx="3" fill="#DDD6FE" />
          <rect x="25" y="74" width="70" height="46" rx="3" fill="#EDE9FE" />
          <circle cx="88" cy="97" r="4" fill="#7C3AED" />
          <rect x="0" y="128" width="120" height="8" rx="4" fill="#DDD6FE" />
          {/* Keyhole */}
          <circle cx="60" cy="97" r="5" fill="#7C3AED" />
          <rect x="58" y="100" width="4" height="8" rx="1" fill="#7C3AED" />
        </svg>

        <div style={{ fontSize: 72, fontWeight: 900, color: "#4C1D95", lineHeight: 1, marginBottom: 16, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>404</div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#111827", marginBottom: 10 }}>This room has already been rented.</h1>
        <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.7, marginBottom: 32 }}>
          The page you were looking for has moved, was removed, or never existed. But don't worry — there are plenty of great rooms still available.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" as const }}>
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", background: "#7C3AED", color: "#fff", padding: "12px 22px", borderRadius: 12, fontSize: 13, fontWeight: 700 }}>
            <Home size={15} />Back to Home
          </Link>
          <Link to="/browse" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", background: "#fff", color: "#4C1D95", border: "2px solid #DDD6FE", padding: "10px 22px", borderRadius: 12, fontSize: 13, fontWeight: 700 }}>
            <Search size={15} />Browse Rooms
          </Link>
        </div>
      </div>
    </div>
  );
}
