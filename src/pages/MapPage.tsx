import { useState } from "react";
import { Link } from "react-router";
import { MapPin, Star, CheckCircle, Navigation, Plus, Minus, X } from "lucide-react";
import { rooms, Room } from "../data/mockData";

const mapPositions: Record<number, { x: number; y: number }> = {
  1: { x: 52, y: 38 },
  2: { x: 35, y: 62 },
  3: { x: 38, y: 70 },
  4: { x: 20, y: 45 },
  5: { x: 58, y: 28 },
  6: { x: 65, y: 42 },
  7: { x: 78, y: 55 },
  8: { x: 32, y: 75 },
};

function MapCanvas({ rooms, activeId, onSelect }: { rooms: Room[]; activeId: number | null; onSelect: (id: number | null) => void }) {
  return (
    <div style={{ position: "relative" as const, width: "100%", height: "100%", background: "#e8e4dc", overflow: "hidden" }}>
      <svg width="100%" height="100%" style={{ position: "absolute" as const, top: 0, left: 0 }}>
        {/* Grid background */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d4cfc5" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Decorative roads */}
        <path d="M 0 40% Q 30% 35% 60% 40% T 100% 38%" stroke="#c9c3b3" strokeWidth="12" fill="none" />
        <path d="M 0 40% Q 30% 35% 60% 40% T 100% 38%" stroke="#ddd8cc" strokeWidth="10" fill="none" />
        <path d="M 45% 0 L 47% 100%" stroke="#c9c3b3" strokeWidth="10" fill="none" />
        <path d="M 45% 0 L 47% 100%" stroke="#ddd8cc" strokeWidth="8" fill="none" />
        <path d="M 0 65% Q 40% 60% 70% 65% T 100% 68%" stroke="#c9c3b3" strokeWidth="8" fill="none" />
        <path d="M 0 65% Q 40% 60% 70% 65% T 100% 68%" stroke="#ddd8cc" strokeWidth="6" fill="none" />
        <path d="M 70% 0 L 72% 100%" stroke="#c9c3b3" strokeWidth="7" fill="none" />
        <path d="M 70% 0 L 72% 100%" stroke="#ddd8cc" strokeWidth="5" fill="none" />

        {/* Green areas */}
        <ellipse cx="80%" cy="25%" rx="8%" ry="6%" fill="#b8d4a0" opacity="0.6" />
        <ellipse cx="15%" cy="80%" rx="6%" ry="5%" fill="#b8d4a0" opacity="0.6" />

        {/* Blocks */}
        {[
          { x: "10%", y: "10%", w: "18%", h: "22%", fill: "#f0ebe0" },
          { x: "55%", y: "10%", w: "12%", h: "18%", fill: "#f0ebe0" },
          { x: "10%", y: "48%", w: "20%", h: "15%", fill: "#f0ebe0" },
          { x: "50%", y: "45%", w: "16%", h: "18%", fill: "#f0ebe0" },
          { x: "75%", y: "15%", w: "10%", h: "12%", fill: "#f0ebe0" },
          { x: "10%", y: "72%", w: "24%", h: "22%", fill: "#f0ebe0" },
          { x: "40%", y: "72%", w: "20%", h: "22%", fill: "#f0ebe0" },
        ].map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="3" fill={b.fill} stroke="#d4cfc5" strokeWidth="0.5" />
        ))}
      </svg>

      {/* Price markers */}
      {rooms.map(room => {
        const pos = mapPositions[room.id];
        if (!pos) return null;
        const isActive = activeId === room.id;
        return (
          <button
            key={room.id}
            onClick={() => onSelect(isActive ? null : room.id)}
            style={{
              position: "absolute" as const,
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: "translate(-50%, -100%)",
              background: isActive ? "#4C1D95" : "#7C3AED",
              color: "#fff",
              border: "2px solid #fff",
              borderRadius: 99,
              padding: "4px 10px",
              fontSize: 11,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: isActive ? "0 4px 16px rgba(76,29,149,0.5)" : "0 2px 8px rgba(0,0,0,0.2)",
              zIndex: isActive ? 10 : 1,
              transition: "all .15s",
              whiteSpace: "nowrap" as const,
            }}
          >
            Rs {(room.price / 1000).toFixed(0)}k
            <div style={{ position: "absolute" as const, bottom: -6, left: "50%", transform: "translateX(-50%)", width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: `6px solid ${isActive ? "#4C1D95" : "#7C3AED"}` }} />
          </button>
        );
      })}

      {/* Map controls */}
      <div style={{ position: "absolute" as const, top: 16, right: 16, display: "flex", flexDirection: "column" as const, gap: 4 }}>
        {[{ icon: <Plus size={14} />, label: "+" }, { icon: <Minus size={14} />, label: "−" }].map((btn, i) => (
          <button key={i} style={{ width: 32, height: 32, background: "#fff", border: "1px solid #E4E4E7", borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 6px rgba(0,0,0,0.1)", color: "#374151" }}>{btn.icon}</button>
        ))}
      </div>
      <button style={{ position: "absolute" as const, bottom: 16, right: 16, display: "flex", alignItems: "center", gap: 6, background: "#7C3AED", color: "#fff", border: "none", borderRadius: 10, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", boxShadow: "0 2px 8px rgba(124,58,237,0.4)" }}>
        <Navigation size={13} />Near Me
      </button>

      {/* Labels */}
      <div style={{ position: "absolute" as const, top: "35%", left: "45%", fontSize: 11, fontWeight: 700, color: "#888", background: "rgba(255,255,255,0.7)", padding: "1px 6px", borderRadius: 4 }}>Kathmandu</div>
      <div style={{ position: "absolute" as const, top: "65%", left: "25%", fontSize: 11, fontWeight: 700, color: "#888", background: "rgba(255,255,255,0.7)", padding: "1px 6px", borderRadius: 4 }}>Lalitpur</div>
      <div style={{ position: "absolute" as const, top: "50%", left: "75%", fontSize: 11, fontWeight: 700, color: "#888", background: "rgba(255,255,255,0.7)", padding: "1px 6px", borderRadius: 4 }}>Bhaktapur</div>
    </div>
  );
}

function RoomListCard({ room, active, onClick }: { room: Room; active: boolean; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{ padding: "14px 16px", cursor: "pointer", background: active ? "#F5F3FF" : "#fff", borderBottom: "1px solid #E4E4E7", borderLeft: `3px solid ${active ? "#7C3AED" : "transparent"}`, transition: "all .1s" }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 2 }}>{room.title}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 11, color: "#6B7280", marginBottom: 6 }}><MapPin size={10} />{room.location}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 15, fontWeight: 800, color: "#4C1D95" }}>Rs {room.price.toLocaleString()}<span style={{ fontSize: 10, fontWeight: 400, color: "#6B7280" }}>/mo</span></span>
        <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 600, color: "#374151" }}><Star size={10} fill="#F59E0B" color="#F59E0B" />{room.rating}</div>
      </div>
    </div>
  );
}

function PopupCard({ room, onClose }: { room: Room; onClose: () => void }) {
  return (
    <div style={{ position: "absolute" as const, bottom: 60, left: "50%", transform: "translateX(-50%)", background: "#fff", borderRadius: 16, boxShadow: "0 12px 40px rgba(0,0,0,0.2)", width: 280, overflow: "hidden", zIndex: 20 }}>
      <div style={{ height: 120, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" as const }}>
        <span style={{ fontSize: 40 }}>🏠</span>
        <button onClick={onClose} style={{ position: "absolute" as const, top: 8, right: 8, background: "rgba(0,0,0,0.3)", border: "none", borderRadius: "50%", width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff" }}><X size={12} /></button>
        {room.verified && <div style={{ position: "absolute" as const, top: 8, left: 8, background: "#fff", borderRadius: 99, padding: "2px 7px", display: "flex", alignItems: "center", gap: 3, fontSize: 9, fontWeight: 600, color: "#059669" }}><CheckCircle size={8} />Verified</div>}
      </div>
      <div style={{ padding: "14px 16px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 4 }}>{room.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 11, color: "#6B7280", marginBottom: 10 }}><MapPin size={10} />{room.location}</div>
        <div style={{ display: "flex", gap: 3, marginBottom: 12 }}>
          {room.amenities.slice(0, 3).map(a => <span key={a} style={{ fontSize: 9, padding: "2px 6px", background: "#F5F3FF", color: "#5B21B6", borderRadius: 99 }}>{a}</span>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div><span style={{ fontSize: 18, fontWeight: 800, color: "#4C1D95" }}>Rs {room.price.toLocaleString()}</span><span style={{ fontSize: 10, color: "#6B7280" }}>/mo</span></div>
          <Link to={`/listing/${room.id}`} style={{ textDecoration: "none", background: "#7C3AED", color: "#fff", fontSize: 11, fontWeight: 600, padding: "6px 14px", borderRadius: 8 }}>View →</Link>
        </div>
      </div>
    </div>
  );
}

export default function MapPage() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const activeRoom = rooms.find(r => r.id === activeId) || null;

  return (
    <div style={{ display: "flex", height: "calc(100vh - 64px)", overflow: "hidden" }}>
      {/* Left panel */}
      <div style={{ width: 320, flexShrink: 0, background: "#fff", borderRight: "1px solid #E4E4E7", display: "flex", flexDirection: "column" as const, overflow: "hidden" }}>
        <div style={{ padding: "16px", borderBottom: "1px solid #E4E4E7" }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: "0 0 4px" }}>Map View</h2>
          <p style={{ fontSize: 12, color: "#6B7280", margin: 0 }}>{rooms.length} rooms in Kathmandu Valley</p>
        </div>
        <div style={{ overflowY: "auto" as const, flex: 1 }}>
          {rooms.map(r => (
            <RoomListCard key={r.id} room={r} active={activeId === r.id} onClick={() => setActiveId(activeId === r.id ? null : r.id)} />
          ))}
        </div>
      </div>

      {/* Map area */}
      <div style={{ flex: 1, position: "relative" as const }}>
        <MapCanvas rooms={rooms} activeId={activeId} onSelect={setActiveId} />
        {activeRoom && <PopupCard room={activeRoom} onClose={() => setActiveId(null)} />}
      </div>
    </div>
  );
}
