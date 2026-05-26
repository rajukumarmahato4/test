import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Heart, Star, MapPin, CheckCircle, BarChart2, X, AlertTriangle } from "lucide-react";
import { rooms } from "../data/mockData";
import { useAuth } from "./Root";

export default function SavedRoomsPage() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(rooms.slice(0, 5).map(r => r.id));
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);

  if (!isLoggedIn) {
    return (
      <div style={{ textAlign: "center" as const, padding: "80px 20px" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", marginBottom: 8 }}>Sign in to view saved rooms</h2>
        <Link to="/login" style={{ display: "inline-block", background: "#7C3AED", color: "#fff", textDecoration: "none", padding: "10px 28px", borderRadius: 10, fontSize: 14, fontWeight: 600 }}>Sign In</Link>
      </div>
    );
  }

  const savedRooms = rooms.filter(r => saved.includes(r.id));

  const toggleSelect = (id: number) => {
    if (selected.includes(id)) setSelected(s => s.filter(x => x !== id));
    else if (selected.length < 3) setSelected(s => [...s, id]);
  };

  const removeRoom = (id: number) => {
    setSaved(s => s.filter(x => x !== id));
    setSelected(s => s.filter(x => x !== id));
  };

  const priceAlerts = savedRooms.filter((_, i) => i === 1);

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAFAFA" }}>
      {/* Price alert banner */}
      {priceAlerts.length > 0 && (
        <div style={{ background: "#FFFBEB", borderBottom: "1px solid #FEF3C7", padding: "10px 32px", display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#92400E" }}>
          <AlertTriangle size={16} color="#D97706" />
          <strong>{priceAlerts[0].title}</strong> price has dropped — now Rs {(priceAlerts[0].price - 500).toLocaleString()}/mo.
          <Link to={`/listing/${priceAlerts[0].id}`} style={{ marginLeft: "auto", color: "#D97706", fontWeight: 600, textDecoration: "none" }}>View →</Link>
        </div>
      )}

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Saved Rooms</h1>
            <p style={{ fontSize: 13, color: "#6B7280" }}>{savedRooms.length} room{savedRooms.length !== 1 ? "s" : ""} saved</p>
          </div>
          <button
            onClick={() => { setCompareMode(!compareMode); setSelected([]); }}
            style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 18px", border: `2px solid ${compareMode ? "#7C3AED" : "#E4E4E7"}`, borderRadius: 10, background: compareMode ? "#F5F3FF" : "#fff", color: compareMode ? "#7C3AED" : "#374151", cursor: "pointer", fontSize: 13, fontWeight: 600 }}
          >
            <BarChart2 size={15} />{compareMode ? "Exit Compare" : "Compare Rooms"}
          </button>
        </div>

        {compareMode && (
          <div style={{ background: "#F5F3FF", border: "1px solid #DDD6FE", borderRadius: 10, padding: "12px 16px", marginBottom: 20, fontSize: 13, color: "#4C1D95" }}>
            Select up to 3 rooms to compare. ({selected.length}/3 selected)
          </div>
        )}

        {savedRooms.length === 0 ? (
          <div style={{ textAlign: "center" as const, padding: "80px 20px" }}>
            <Heart size={48} color="#DDD6FE" style={{ margin: "0 auto 16px" }} />
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#374151", marginBottom: 8 }}>No saved rooms yet</h2>
            <p style={{ fontSize: 13, color: "#6B7280", marginBottom: 20 }}>Browse listings and save the ones you like.</p>
            <Link to="/browse" style={{ display: "inline-block", background: "#7C3AED", color: "#fff", textDecoration: "none", padding: "10px 24px", borderRadius: 10, fontSize: 13, fontWeight: 600 }}>Browse Rooms</Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {savedRooms.map(room => {
              const isSelected = selected.includes(room.id);
              return (
                <div key={room.id} style={{ background: "#fff", borderRadius: 14, border: `2px solid ${isSelected ? "#7C3AED" : "#E4E4E7"}`, overflow: "hidden", position: "relative" as const }}>
                  {compareMode && (
                    <div onClick={() => toggleSelect(room.id)} style={{ position: "absolute" as const, top: 10, left: 10, zIndex: 10, width: 22, height: 22, borderRadius: 6, border: `2px solid ${isSelected ? "#7C3AED" : "#fff"}`, background: isSelected ? "#7C3AED" : "rgba(255,255,255,0.9)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {isSelected && <span style={{ fontSize: 12, color: "#fff", fontWeight: 700 }}>✓</span>}
                    </div>
                  )}
                  <div style={{ height: 160, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, position: "relative" as const }}>
                    🏠
                    {room.badge && <div style={{ position: "absolute" as const, top: 8, left: compareMode ? 40 : 10, background: "#7C3AED", color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 99 }}>{room.badge}</div>}
                    {room.verified && <div style={{ position: "absolute" as const, top: 8, right: 8, background: "#fff", borderRadius: 99, padding: "2px 7px", display: "flex", alignItems: "center", gap: 3, fontSize: 9, fontWeight: 600, color: "#059669" }}><CheckCircle size={9} />Verified</div>}
                    <button onClick={() => removeRoom(room.id)} style={{ position: "absolute" as const, bottom: 8, right: 8, width: 26, height: 26, background: "rgba(0,0,0,0.4)", border: "none", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <X size={12} color="#fff" />
                    </button>
                  </div>
                  <div style={{ padding: "14px 16px" }}>
                    <Link to={`/listing/${room.id}`} style={{ textDecoration: "none" }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{room.title}</div>
                    </Link>
                    <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 11, color: "#6B7280", marginBottom: 8 }}><MapPin size={10} />{room.location}</div>
                    <div style={{ display: "flex", gap: 3, marginBottom: 10, flexWrap: "wrap" as const }}>
                      {room.amenities.slice(0, 3).map(a => <span key={a} style={{ fontSize: 9, padding: "1px 6px", background: "#F5F3FF", color: "#5B21B6", borderRadius: 99 }}>{a}</span>)}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div><span style={{ fontSize: 16, fontWeight: 800, color: "#4C1D95" }}>Rs {room.price.toLocaleString()}</span><span style={{ fontSize: 10, color: "#6B7280" }}>/mo</span></div>
                      <div style={{ display: "flex", alignItems: "center", gap: 2, fontSize: 11, fontWeight: 600, color: "#374151" }}><Star size={11} fill="#F59E0B" color="#F59E0B" />{room.rating}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Sticky compare bar */}
      {compareMode && selected.length >= 2 && (
        <div style={{ position: "fixed" as const, bottom: 20, left: "50%", transform: "translateX(-50%)", background: "#2E1065", borderRadius: 16, padding: "14px 24px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 8px 32px rgba(0,0,0,0.3)", zIndex: 100 }}>
          <span style={{ fontSize: 13, color: "#C4B5FD" }}>{selected.length} rooms selected</span>
          <button
            onClick={() => navigate(`/compare?ids=${selected.join(",")}`)}
            style={{ background: "#7C3AED", color: "#fff", border: "none", borderRadius: 10, padding: "9px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
          >
            Compare Now →
          </button>
          <button onClick={() => setSelected([])} style={{ background: "none", border: "none", color: "#A78BFA", cursor: "pointer", fontSize: 12 }}>Clear</button>
        </div>
      )}
    </div>
  );
}
