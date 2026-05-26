import { useState } from "react";
import { useParams, Link } from "react-router";
import { CheckCircle, Star, MapPin, MessageSquare, Clock, BarChart2, Shield } from "lucide-react";
import { landlords, rooms } from "../data/mockData";

const reviewsData = [
  { name: "Aakash T.", initials: "AT", rating: 5, text: "Mohan was super responsive and the flat was exactly as listed. Highly recommend.", time: "1 month ago" },
  { name: "Sita L.", initials: "SL", rating: 4, text: "Good landlord, always available for issues. Nice flat in a convenient location.", time: "3 months ago" },
  { name: "Binod K.", initials: "BK", rating: 5, text: "Transparent pricing, no hidden fees. Very professional.", time: "5 months ago" },
];

export default function LandlordProfilePage() {
  const { id } = useParams();
  const landlord = landlords.find(l => l.id === Number(id)) || landlords[0];
  const listings = rooms.filter(r => r.landlordId === landlord.id);
  const [activeTab, setActiveTab] = useState<"listings" | "reviews" | "about">("listings");

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAFAFA" }}>
      {/* Profile header */}
      <div style={{ background: "#F5F3FF", borderBottom: "1px solid #DDD6FE", padding: "40px 32px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800, color: "#fff", border: "4px solid #fff", boxShadow: "0 4px 16px rgba(124,58,237,0.2)", flexShrink: 0 }}>{landlord.initials}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <h1 style={{ fontSize: 24, fontWeight: 800, color: "#111827", margin: 0 }}>{landlord.name}</h1>
                {landlord.verified && (
                  <span style={{ display: "flex", alignItems: "center", gap: 4, background: "#DCFCE7", color: "#059669", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99, border: "1px solid #BBF7D0" }}>
                    <CheckCircle size={11} />Verified
                  </span>
                )}
                <span style={{ display: "flex", alignItems: "center", gap: 4, background: "#EDE9FE", color: "#4C1D95", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99 }}>
                  <Shield size={11} />ID Checked
                </span>
              </div>
              <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill={i < Math.floor(landlord.rating) ? "#F59E0B" : "#E4E4E7"} color={i < Math.floor(landlord.rating) ? "#F59E0B" : "#E4E4E7"} />)}
                <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{landlord.rating}</span>
                <span style={{ fontSize: 13, color: "#6B7280" }}>({landlord.ratingCount} reviews)</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {[
                  { icon: <Clock size={14} color="#7C3AED" />, label: "Response Time", value: landlord.responseTime },
                  { icon: <BarChart2 size={14} color="#7C3AED" />, label: "Response Rate", value: `${landlord.responseRate}%` },
                  { icon: <MapPin size={14} color="#7C3AED" />, label: "Active Listings", value: `${listings.length} rooms` },
                  { icon: <CheckCircle size={14} color="#7C3AED" />, label: "Member Since", value: landlord.memberSince },
                ].map(stat => (
                  <div key={stat.label} style={{ background: "#fff", borderRadius: 12, padding: "12px 14px", border: "1px solid #DDD6FE" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>{stat.icon}<span style={{ fontSize: 10, color: "#6B7280", fontWeight: 600 }}>{stat.label}</span></div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>
            <button style={{ display: "flex", alignItems: "center", gap: 8, background: "#7C3AED", color: "#fff", border: "none", borderRadius: 12, padding: "12px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", flexShrink: 0 }}>
              <MessageSquare size={15} />Send Message
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "28px 32px" }}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, borderBottom: "2px solid #E4E4E7", marginBottom: 28 }}>
          {(["listings", "reviews", "about"] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "10px 20px", border: "none", background: "none", cursor: "pointer", fontSize: 14, fontWeight: activeTab === tab ? 700 : 500, color: activeTab === tab ? "#7C3AED" : "#6B7280", borderBottom: `2px solid ${activeTab === tab ? "#7C3AED" : "transparent"}`, marginBottom: -2, textTransform: "capitalize" as const }}>
              {tab === "listings" ? `Active Listings (${listings.length})` : tab === "reviews" ? `Reviews (${landlord.ratingCount})` : "About"}
            </button>
          ))}
        </div>

        {/* Listings tab */}
        {activeTab === "listings" && (
          listings.length === 0 ? (
            <div style={{ textAlign: "center" as const, padding: 40, color: "#6B7280" }}>No active listings.</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {listings.map(room => (
                <Link key={room.id} to={`/listing/${room.id}`} style={{ textDecoration: "none", background: "#fff", borderRadius: 14, border: "1px solid #E4E4E7", overflow: "hidden", display: "block" }}>
                  <div style={{ height: 150, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, position: "relative" as const }}>
                    🏠
                    {room.badge && <div style={{ position: "absolute" as const, top: 8, left: 8, background: "#7C3AED", color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 99 }}>{room.badge}</div>}
                    {room.verified && <div style={{ position: "absolute" as const, top: 8, right: 8, background: "#fff", borderRadius: 99, padding: "2px 7px", display: "flex", alignItems: "center", gap: 3, fontSize: 9, fontWeight: 600, color: "#059669" }}><CheckCircle size={9} />Verified</div>}
                  </div>
                  <div style={{ padding: "12px 14px" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 3 }}>{room.title}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 11, color: "#6B7280", marginBottom: 8 }}><MapPin size={10} />{room.location}</div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div><span style={{ fontSize: 15, fontWeight: 800, color: "#4C1D95" }}>Rs {room.price.toLocaleString()}</span><span style={{ fontSize: 10, color: "#6B7280" }}>/mo</span></div>
                      <div style={{ display: "flex", alignItems: "center", gap: 2, fontSize: 11 }}><Star size={11} fill="#F59E0B" color="#F59E0B" />{room.rating}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )
        )}

        {/* Reviews tab */}
        {activeTab === "reviews" && (
          <div>
            <div style={{ display: "flex", gap: 28, marginBottom: 28, padding: "20px", background: "#fff", borderRadius: 16, border: "1px solid #E4E4E7" }}>
              <div style={{ textAlign: "center" as const }}>
                <div style={{ fontSize: 52, fontWeight: 800, color: "#111827" }}>{landlord.rating}</div>
                <div style={{ display: "flex", gap: 3, justifyContent: "center", marginBottom: 4 }}>
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill={i < Math.floor(landlord.rating) ? "#F59E0B" : "#E4E4E7"} color={i < Math.floor(landlord.rating) ? "#F59E0B" : "#E4E4E7"} />)}
                </div>
                <div style={{ fontSize: 12, color: "#6B7280" }}>{landlord.ratingCount} total reviews</div>
              </div>
              <div style={{ flex: 1 }}>
                {[5, 4, 3, 2, 1].map(n => (
                  <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: "#6B7280", width: 12 }}>{n}</span>
                    <div style={{ flex: 1, height: 6, background: "#F4F4F5", borderRadius: 99 }}>
                      <div style={{ width: `${n === 5 ? 65 : n === 4 ? 25 : n === 3 ? 7 : 3}%`, height: "100%", background: "#F59E0B", borderRadius: 99 }} />
                    </div>
                    <span style={{ fontSize: 11, color: "#6B7280", width: 20 }}>{n === 5 ? "65%" : n === 4 ? "25%" : n === 3 ? "7%" : "3%"}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 16 }}>
              {reviewsData.map((r, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 14, padding: "20px", border: "1px solid #E4E4E7" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#4C1D95" }}>{r.initials}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{r.name}</div>
                      <div style={{ display: "flex", gap: 3, marginTop: 2 }}>
                        {Array.from({ length: r.rating }).map((_, j) => <Star key={j} size={11} fill="#F59E0B" color="#F59E0B" />)}
                        <span style={{ fontSize: 11, color: "#6B7280", marginLeft: 4 }}>{r.time}</span>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: 0 }}>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* About tab */}
        {activeTab === "about" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", border: "1px solid #E4E4E7" }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 14 }}>About {landlord.name}</h3>
              <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.8 }}>{landlord.about}</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", border: "1px solid #E4E4E7" }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 14 }}>Quick Info</h3>
              {[
                { label: "Languages", value: "Nepali, English" },
                { label: "Response Time", value: landlord.responseTime },
                { label: "Response Rate", value: `${landlord.responseRate}%` },
                { label: "Member Since", value: landlord.memberSince },
                { label: "Identity Verified", value: landlord.verified ? "✅ Yes" : "❌ Not yet" },
              ].map(item => (
                <div key={item.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #F4F4F5", fontSize: 13 }}>
                  <span style={{ color: "#6B7280" }}>{item.label}</span>
                  <span style={{ fontWeight: 600, color: "#374151" }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
