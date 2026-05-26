import { Link } from "react-router";
import { CheckCircle, X, Star, MapPin, MessageSquare } from "lucide-react";
import { rooms } from "../data/mockData";

const compareRooms = rooms.slice(0, 3);

type RoomRow = {
  label: string;
  render?: (r: typeof rooms[0]) => React.ReactNode;
  key?: string;
};

const rows: RoomRow[] = [
  { label: "Monthly Rent", render: r => <><span style={{ fontSize: 18, fontWeight: 800, color: "#4C1D95" }}>Rs {r.price.toLocaleString()}</span><span style={{ fontSize: 11, color: "#6B7280" }}>/mo</span></> },
  { label: "Type", render: r => r.type },
  { label: "Area", render: r => r.area },
  { label: "Size", render: r => r.sqft ? `${r.sqft} sqft` : "—" },
  { label: "Rating", render: r => <div style={{ display: "flex", alignItems: "center", gap: 4 }}><Star size={13} fill="#F59E0B" color="#F59E0B" /><strong>{r.rating}</strong> <span style={{ fontSize: 11, color: "#6B7280" }}>({r.ratingCount})</span></div> },
  { label: "WiFi", key: "WiFi" },
  { label: "Parking", key: "Parking" },
  { label: "Water Heater", key: "Water Heater" },
  { label: "AC", key: "AC" },
  { label: "Meals", key: "Meals" },
  { label: "Verified", render: r => r.verified ? <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#059669", fontWeight: 600, fontSize: 12 }}><CheckCircle size={13} />Yes</span> : <span style={{ color: "#9CA3AF", fontSize: 12 }}>No</span> },
  { label: "Negotiable", render: r => r.negotiable ? <span style={{ color: "#059669", fontWeight: 600, fontSize: 12 }}>Yes</span> : <span style={{ color: "#9CA3AF", fontSize: 12 }}>No</span> },
  { label: "Available", render: r => r.available ? <span style={{ color: "#059669", fontWeight: 600, fontSize: 12 }}>Available</span> : <span style={{ color: "#DC2626", fontSize: 12 }}>Taken</span> },
];

const bestValueIdx = compareRooms.reduce((bi, r, i) => (r.price < compareRooms[bi].price ? i : bi), 0);

export default function ComparePage() {
  return (
    <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAFAFA", padding: "32px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Compare Rooms</h1>
            <p style={{ fontSize: 13, color: "#6B7280" }}>Side-by-side comparison of {compareRooms.length} listings</p>
          </div>
          <Link to="/saved" style={{ textDecoration: "none", fontSize: 13, color: "#7C3AED", fontWeight: 600 }}>← Back to Saved</Link>
        </div>

        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E4E4E7", overflow: "hidden" }}>
          {/* Header row */}
          <div style={{ display: "grid", gridTemplateColumns: "200px repeat(3, 1fr)", borderBottom: "1px solid #E4E4E7" }}>
            <div style={{ padding: "20px 16px", background: "#FAFAFA", borderRight: "1px solid #F4F4F5", display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#6B7280", textTransform: "uppercase" as const, letterSpacing: 0.5 }}>Feature</span>
            </div>
            {compareRooms.map((room, i) => (
              <div key={room.id} style={{ padding: "16px", borderRight: i < compareRooms.length - 1 ? "1px solid #F4F4F5" : "none", background: i === bestValueIdx ? "#F5F3FF" : "#fff", position: "relative" as const }}>
                {i === bestValueIdx && (
                  <div style={{ position: "absolute" as const, top: 0, left: 0, right: 0, height: 3, background: "#7C3AED", borderRadius: "0 0 0 0" }} />
                )}
                <div style={{ height: 100, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, marginBottom: 10, position: "relative" as const }}>
                  🏠
                  {i === bestValueIdx && (
                    <div style={{ position: "absolute" as const, top: 6, right: 6, background: "#7C3AED", color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 99 }}>Best Value</div>
                  )}
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#111827", marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{room.title}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 10, color: "#6B7280" }}><MapPin size={9} />{room.area}</div>
                {room.badge && <div style={{ marginTop: 4, display: "inline-block", fontSize: 9, padding: "1px 6px", background: "#EDE9FE", color: "#5B21B6", borderRadius: 99, fontWeight: 700 }}>{room.badge}</div>}
              </div>
            ))}
          </div>

          {/* Data rows */}
          {rows.map((row, ri) => (
            <div key={row.label} style={{ display: "grid", gridTemplateColumns: "200px repeat(3, 1fr)", borderBottom: "1px solid #F4F4F5" }}>
              <div style={{ padding: "12px 16px", background: ri % 2 === 0 ? "#FAFAFA" : "#fff", borderRight: "1px solid #F4F4F5", display: "flex", alignItems: "center", fontSize: 12, fontWeight: 600, color: "#374151" }}>{row.label}</div>
              {compareRooms.map((room, ci) => {
                let cellContent: React.ReactNode;
                if (row.render) {
                  cellContent = row.render(room);
                } else if (row.key) {
                  cellContent = room.amenities.includes(row.key)
                    ? <CheckCircle size={16} color="#059669" />
                    : <X size={16} color="#E4E4E7" />;
                } else {
                  cellContent = "—";
                }
                return (
                  <div key={room.id} style={{ padding: "12px 16px", borderRight: ci < compareRooms.length - 1 ? "1px solid #F4F4F5" : "none", background: ci === bestValueIdx ? (ri % 2 === 0 ? "#F9F7FF" : "#F5F3FF") : (ri % 2 === 0 ? "#FAFAFA" : "#fff"), display: "flex", alignItems: "center", fontSize: 13, color: "#374151" }}>
                    {cellContent}
                  </div>
                );
              })}
            </div>
          ))}

          {/* Action row */}
          <div style={{ display: "grid", gridTemplateColumns: "200px repeat(3, 1fr)", background: "#FAFAFA", borderTop: "1px solid #E4E4E7" }}>
            <div style={{ padding: "16px", display: "flex", alignItems: "center", fontSize: 12, fontWeight: 600, color: "#374151" }}>Actions</div>
            {compareRooms.map((room, i) => (
              <div key={room.id} style={{ padding: "14px 16px", borderLeft: "1px solid #F4F4F5", display: "flex", flexDirection: "column" as const, gap: 8, background: i === bestValueIdx ? "#F5F3FF" : "#FAFAFA" }}>
                <Link to={`/listing/${room.id}`} style={{ textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#7C3AED", color: "#fff", borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 600 }}>View Listing</Link>
                <button style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#fff", color: "#4C1D95", border: "1px solid #DDD6FE", borderRadius: 8, padding: "7px 12px", fontSize: 12, fontWeight: 500, cursor: "pointer" }}>
                  <MessageSquare size={12} />Contact
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center" as const, marginTop: 24 }}>
          <Link to="/browse" style={{ textDecoration: "none", fontSize: 13, color: "#7C3AED", fontWeight: 600 }}>Browse more rooms →</Link>
        </div>
      </div>
    </div>
  );
}
