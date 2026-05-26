import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { useState, createContext, useContext } from "react";
import { Heart, MessageSquare, ChevronDown, LogOut, Settings, Bookmark } from "lucide-react";

interface AuthCtx { isLoggedIn: boolean; setIsLoggedIn: (v: boolean) => void; }
export const AuthContext = createContext<AuthCtx>({ isLoggedIn: false, setIsLoggedIn: () => {} });
export const useAuth = () => useContext(AuthContext);

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, setIsLoggedIn } = useAuth();
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Browse", to: "/browse" },
    { label: "Map View", to: "/map" },
    { label: "Post a Room", to: "/post" },
    { label: "How It Works", to: "/how-it-works" },
  ];

  const active = (to: string) => location.pathname === to || (to !== "/" && location.pathname.startsWith(to));

  return (
    <nav style={{ background: "#fff", borderBottom: "0.5px solid #E4E4E7", height: 64, display: "flex", alignItems: "center", padding: "0 32px", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", maxWidth: 1280, margin: "0 auto" }}>
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#7C3AED" }} />
          <span style={{ fontSize: 15, fontWeight: 700, color: "#4C1D95", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>RoomRent Nepal</span>
        </Link>
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{ textDecoration: "none", fontSize: 13, fontWeight: active(l.to) ? 600 : 400, color: active(l.to) ? "#5B21B6" : "#6B7280", borderBottom: `2px solid ${active(l.to) ? "#7C3AED" : "transparent"}`, paddingBottom: 2, transition: "color .15s" }}>{l.label}</Link>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {isLoggedIn ? (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Link to="/saved" style={{ color: "#6B7280", display: "flex" }}><Heart size={18} /></Link>
              <Link to="/messages" style={{ color: "#6B7280", display: "flex", position: "relative" }}>
                <MessageSquare size={18} />
                <span style={{ position: "absolute", top: -4, right: -4, width: 8, height: 8, borderRadius: "50%", background: "#7C3AED" }} />
              </Link>
              <div style={{ position: "relative" }}>
                <button onClick={() => setOpen(!open)} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", border: "1px solid #DDD6FE", borderRadius: 99, padding: "4px 8px 4px 4px", background: "#F5F3FF" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: "#4C1D95" }}>PS</div>
                  <span style={{ fontSize: 12, fontWeight: 500, color: "#4C1D95" }}>Priya S.</span>
                  <ChevronDown size={12} color="#6B7280" />
                </button>
                {open && (
                  <div style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", background: "#fff", border: "1px solid #E4E4E7", borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.12)", width: 180, overflow: "hidden", zIndex: 200 }}>
                    {[{ label: "Dashboard", to: "/dashboard" }, { label: "Saved Rooms", to: "/saved" }, { label: "Messages", to: "/messages" }, { label: "Settings", to: "/profile" }].map(item => (
                      <Link key={item.to} to={item.to} onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", textDecoration: "none", color: "#374151", fontSize: 13, borderBottom: "0.5px solid #F4F4F5" }}>
                        <Bookmark size={13} color="#7C3AED" />{item.label}
                      </Link>
                    ))}
                    <button onClick={() => { setIsLoggedIn(false); setOpen(false); navigate("/"); }} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", width: "100%", background: "none", border: "none", cursor: "pointer", color: "#DC2626", fontSize: 13 }}>
                      <LogOut size={13} />Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <Link to="/login" style={{ textDecoration: "none", fontSize: 13, fontWeight: 500, color: "#5B21B6", border: "1px solid #DDD6FE", borderRadius: 8, padding: "6px 14px", background: "#F5F3FF" }}>Sign In</Link>
              <Link to="/register" style={{ textDecoration: "none", fontSize: 13, fontWeight: 500, color: "#fff", background: "#7C3AED", borderRadius: 8, padding: "6px 14px" }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default function Root() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      <div style={{ minHeight: "100vh", background: "#FAFAFA", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
        <Navbar />
        <Outlet />
      </div>
    </AuthContext.Provider>
  );
}
