import { Link } from "react-router";
import { Heart, MessageSquare, Search, BarChart2, Settings, Home, Bell, Star, MapPin, X, RefreshCw, CheckCircle } from "lucide-react";
import { rooms, conversations, landlords } from "../data/mockData";
import { useAuth } from "./Root";

const savedRooms = rooms.slice(0, 3);
const savedSearches = [
  { id: 1, query: "1BHK in Patan, max Rs 15,000", lastRun: "2d ago", results: 4 },
  { id: 2, query: "Furnished studio, Thamel", lastRun: "5d ago", results: 2 },
  { id: 3, query: "Single room with meals, under Rs 7,000", lastRun: "1w ago", results: 6 },
];

const navItems = [
  { icon: <Home size={16} />, label: "Overview", to: "/dashboard" },
  { icon: <Heart size={16} />, label: "Saved Rooms", to: "/saved" },
  { icon: <MessageSquare size={16} />, label: "Messages", to: "/messages", badge: 3 },
  { icon: <Search size={16} />, label: "Saved Searches", to: "/dashboard" },
  { icon: <BarChart2 size={16} />, label: "Compare", to: "/compare" },
  { icon: <Settings size={16} />, label: "Settings", to: "/profile" },
];

export default function DashboardPage() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return (
      <div style={{ textAlign: "center" as const, padding: "80px 20px" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", marginBottom: 8 }}>Sign in to view your dashboard</h2>
        <Link to="/login" style={{ display: "inline-block", background: "#7C3AED", color: "#fff", textDecoration: "none", padding: "10px 28px", borderRadius: 10, fontSize: 14, fontWeight: 600 }}>Sign In</Link>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 64px)", background: "#FAFAFA" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: "#fff", borderRight: "1px solid #E4E4E7", padding: "28px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 20px", borderBottom: "1px solid #F4F4F5" }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: "#4C1D95", marginBottom: 8 }}>PS</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>Priya Shrestha</div>
          <div style={{ fontSize: 12, color: "#6B7280" }}>priya@example.com</div>
        </div>
        <nav style={{ padding: "12px 0" }}>
          {navItems.map(item => (
            <Link key={item.label} to={item.to} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", textDecoration: "none", color: "#374151", fontSize: 13, fontWeight: 500, position: "relative" as const }}>
              <span style={{ color: "#6B7280" }}>{item.icon}</span>
              {item.label}
              {item.badge && <span style={{ marginLeft: "auto", background: "#7C3AED", color: "#fff", borderRadius: 99, fontSize: 10, fontWeight: 700, padding: "1px 6px" }}>{item.badge}</span>}
            </Link>
          ))}
        </nav>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "28px 32px", overflowY: "auto" as const }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Good morning, Priya! 👋</h1>
          <p style={{ fontSize: 13, color: "#6B7280" }}>You have <strong style={{ color: "#7C3AED" }}>3 unread messages</strong> and 2 new recommendations.</p>
        </div>

        {/* Stat cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
          {[
            { label: "Saved Rooms", value: "3", icon: "❤️", color: "#F5F3FF", text: "#4C1D95" },
            { label: "Active Searches", value: "3", icon: "🔍", color: "#F0FDF4", text: "#059669" },
            { label: "Messages", value: "3", icon: "💬", color: "#FFFBEB", text: "#D97706" },
            { label: "Comparisons", value: "1", icon: "📊", color: "#F5F3FF", text: "#4C1D95" },
          ].map(stat => (
            <div key={stat.label} style={{ background: "#fff", borderRadius: 14, padding: "18px", border: "1px solid #E4E4E7" }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: stat.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 10 }}>{stat.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: stat.text, marginBottom: 2 }}>{stat.value}</div>
              <div style={{ fontSize: 12, color: "#6B7280" }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
          {/* Saved rooms */}
          <div style={{ background: "#fff", borderRadius: 16, padding: "20px", border: "1px solid #E4E4E7" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: 0 }}>Saved Rooms</h3>
              <Link to="/saved" style={{ fontSize: 12, color: "#7C3AED", fontWeight: 600, textDecoration: "none" }}>View all →</Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 10 }}>
              {savedRooms.map(room => (
                <div key={room.id} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px", background: "#FAFAFA", borderRadius: 10 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 8, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🏠</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#111827", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{room.title}</div>
                    <div style={{ fontSize: 11, color: "#6B7280" }}>{room.area}</div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#4C1D95", whiteSpace: "nowrap" as const }}>Rs {(room.price / 1000).toFixed(0)}k</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent messages */}
          <div style={{ background: "#fff", borderRadius: 16, padding: "20px", border: "1px solid #E4E4E7" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: 0 }}>Recent Messages</h3>
              <Link to="/messages" style={{ fontSize: 12, color: "#7C3AED", fontWeight: 600, textDecoration: "none" }}>View all →</Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 10 }}>
              {conversations.map(conv => {
                const landlord = landlords.find(l => l.id === conv.landlordId);
                return (
                  <Link key={conv.id} to="/messages" style={{ textDecoration: "none", display: "flex", gap: 10, alignItems: "center", padding: "10px", background: conv.unread ? "#F5F3FF" : "#FAFAFA", borderRadius: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#4C1D95", flexShrink: 0 }}>{landlord?.initials}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#111827" }}>{landlord?.name}</span>
                        <span style={{ fontSize: 10, color: "#6B7280" }}>{conv.lastTime}</span>
                      </div>
                      <div style={{ fontSize: 11, color: "#6B7280", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{conv.lastMessage}</div>
                    </div>
                    {conv.unread > 0 && <div style={{ width: 16, height: 16, background: "#7C3AED", borderRadius: "50%", fontSize: 9, fontWeight: 700, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{conv.unread}</div>}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Saved searches */}
        <div style={{ background: "#fff", borderRadius: 16, padding: "20px", border: "1px solid #E4E4E7", marginBottom: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 16 }}>Saved Searches</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
            <thead>
              <tr style={{ background: "#FAFAFA" }}>
                {["Search Query", "Last Run", "Results", "Action"].map(h => (
                  <th key={h} style={{ padding: "8px 12px", textAlign: "left" as const, fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase" as const, letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {savedSearches.map((s, i) => (
                <tr key={s.id} style={{ borderTop: "1px solid #F4F4F5" }}>
                  <td style={{ padding: "12px", fontSize: 13, color: "#374151" }}>{s.query}</td>
                  <td style={{ padding: "12px", fontSize: 12, color: "#6B7280" }}>{s.lastRun}</td>
                  <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: "#7C3AED" }}>{s.results} rooms</td>
                  <td style={{ padding: "12px" }}>
                    <Link to="/browse" style={{ display: "inline-flex", alignItems: "center", gap: 4, textDecoration: "none", fontSize: 12, fontWeight: 600, color: "#7C3AED", background: "#F5F3FF", padding: "4px 10px", borderRadius: 99 }}>
                      <RefreshCw size={11} />Run again
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recommended */}
        <div style={{ background: "#fff", borderRadius: 16, padding: "20px", border: "1px solid #E4E4E7" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: 0 }}>Recommended for You</h3>
            <Link to="/browse" style={{ fontSize: 12, color: "#7C3AED", fontWeight: 600, textDecoration: "none" }}>Browse all →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {rooms.slice(4, 7).map(room => (
              <Link key={room.id} to={`/listing/${room.id}`} style={{ textDecoration: "none", background: "#FAFAFA", borderRadius: 12, overflow: "hidden", border: "1px solid #F4F4F5" }}>
                <div style={{ height: 90, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🏠</div>
                <div style={{ padding: "10px 12px" }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#111827", marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{room.title}</div>
                  <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 4 }}>{room.area}</div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#4C1D95" }}>Rs {room.price.toLocaleString()}<span style={{ fontSize: 9, fontWeight: 400, color: "#6B7280" }}>/mo</span></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
