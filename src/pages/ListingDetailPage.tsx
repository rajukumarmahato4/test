import { useState } from "react";
import { useParams, Link } from "react-router";
import { MapPin, Star, CheckCircle, Heart, Share2, Flag, Wifi, Car, Thermometer, Zap, Utensils, ShowerHead, MessageSquare, Calendar, ChevronRight, X, Send } from "lucide-react";
import { rooms, landlords } from "../data/mockData";

const amenityIconMap: Record<string, JSX.Element> = {
  "WiFi": <Wifi size={16} color="#7C3AED" />,
  "Parking": <Car size={16} color="#7C3AED" />,
  "AC": <Thermometer size={16} color="#7C3AED" />,
  "Water Heater": <Zap size={16} color="#7C3AED" />,
  "Kitchen": <Utensils size={16} color="#7C3AED" />,
  "Meals": <Utensils size={16} color="#059669" />,
  "Laundry": <ShowerHead size={16} color="#7C3AED" />,
  "Furnished": <CheckCircle size={16} color="#7C3AED" />,
  "Balcony": <Star size={16} color="#7C3AED" />,
};

const reviews = [
  { name: "Rajesh T.", initials: "RT", rating: 5, text: "Great location, very responsive landlord. Exactly as described — no surprises.", time: "2 months ago" },
  { name: "Sita L.", initials: "SL", rating: 4, text: "Clean and comfortable. The neighborhood is quiet. Would recommend.", time: "4 months ago" },
  { name: "Binod K.", initials: "BK", rating: 4, text: "Good value for the price. The WiFi is fast and parking is convenient.", time: "6 months ago" },
];

function PhotoGallery() {
  const [main, setMain] = useState(0);
  const photos = ["🏠", "🛏️", "🚿", "🍳", "🌇"];
  const colors = ["#4C1D95", "#5B21B6", "#3730A3", "#6D28D9", "#1E1B4B"];
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ height: 360, background: `linear-gradient(135deg, ${colors[main]}, #7C3AED)`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, marginBottom: 10 }}>
        {photos[main]}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {photos.map((p, i) => (
          <div key={i} onClick={() => setMain(i)} style={{ flex: 1, height: 72, background: `linear-gradient(135deg, ${colors[i]}, #7C3AED)`, borderRadius: 10, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, border: main === i ? "3px solid #7C3AED" : "2px solid transparent", opacity: main === i ? 1 : 0.7 }}>
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}

function MessageModal({ landlordName, roomTitle, onClose }: { landlordName: string; roomTitle: string; onClose: () => void }) {
  const [message, setMessage] = useState(`Hi, I'm interested in your listing "${roomTitle}". Is it still available?`);
  const [sent, setSent] = useState(false);

  return (
    <div style={{ position: "fixed" as const, inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: "#fff", borderRadius: 20, padding: 28, width: 440, boxShadow: "0 24px 60px rgba(0,0,0,0.2)" }}>
        {sent ? (
          <div style={{ textAlign: "center" as const, padding: "20px 0" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✉️</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 8 }}>Message sent!</h3>
            <p style={{ fontSize: 13, color: "#6B7280", marginBottom: 24 }}>Your message to {landlordName} has been sent. They typically respond within 2 hours.</p>
            <button onClick={onClose} style={{ background: "#7C3AED", color: "#fff", border: "none", borderRadius: 10, padding: "10px 28px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Done</button>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", margin: 0 }}>Message {landlordName}</h3>
              <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}><X size={18} /></button>
            </div>
            <textarea value={message} onChange={e => setMessage(e.target.value)} rows={5} style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 10, padding: "12px 14px", fontSize: 13, resize: "none" as const, outline: "none", fontFamily: "inherit", boxSizing: "border-box" as const }} />
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button onClick={onClose} style={{ flex: 1, padding: "10px", border: "1px solid #E4E4E7", borderRadius: 10, background: "#fff", color: "#374151", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Cancel</button>
              <button onClick={() => setSent(true)} style={{ flex: 2, padding: "10px", background: "#7C3AED", color: "#fff", border: "none", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <Send size={13} />Send Message
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function ListingDetailPage() {
  const { id } = useParams();
  const room = rooms.find(r => r.id === Number(id)) || rooms[0];
  const landlord = landlords.find(l => l.id === room.landlordId) || landlords[0];
  const [saved, setSaved] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const similar = rooms.filter(r => r.id !== room.id && r.type === room.type).slice(0, 3);

  return (
    <div style={{ background: "#FAFAFA", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div style={{ background: "#fff", borderBottom: "1px solid #E4E4E7", padding: "10px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6B7280" }}>
          <Link to="/" style={{ textDecoration: "none", color: "#6B7280" }}>Home</Link>
          <ChevronRight size={12} />
          <Link to="/browse" style={{ textDecoration: "none", color: "#6B7280" }}>Browse</Link>
          <ChevronRight size={12} />
          <span style={{ color: "#374151", fontWeight: 500 }}>{room.title}</span>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 28 }}>
          {/* Left */}
          <div>
            <PhotoGallery />

            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", border: "1px solid #E4E4E7", marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                <div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                    {room.badge && <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", background: "#7C3AED", color: "#fff", borderRadius: 99 }}>{room.badge}</span>}
                    {room.verified && <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", background: "#DCFCE7", color: "#059669", borderRadius: 99, display: "flex", alignItems: "center", gap: 3 }}><CheckCircle size={9} />Verified</span>}
                    {room.negotiable && <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", background: "#FEF3C7", color: "#D97706", borderRadius: 99 }}>Negotiable</span>}
                  </div>
                  <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111827", margin: "0 0 6px" }}>{room.title}</h1>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: "#6B7280" }}><MapPin size={13} />{room.location}</div>
                </div>
                <div style={{ textAlign: "right" as const }}>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#4C1D95" }}>Rs {room.price.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: "#6B7280" }}>per month</div>
                  {room.sqft && <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{room.sqft} sqft · {room.type}</div>}
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 20, padding: "12px 0", borderTop: "1px solid #F4F4F5", borderBottom: "1px solid #F4F4F5" }}>
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                <span style={{ fontWeight: 700, color: "#111827", fontSize: 14 }}>{room.rating}</span>
                <span style={{ color: "#6B7280", fontSize: 13 }}>({room.ratingCount} reviews)</span>
              </div>

              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 14 }}>Amenities</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 20 }}>
                {room.amenities.map(a => (
                  <div key={a} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", background: "#F5F3FF", borderRadius: 10 }}>
                    {amenityIconMap[a] || <CheckCircle size={16} color="#7C3AED" />}
                    <span style={{ fontSize: 12, fontWeight: 500, color: "#374151" }}>{a}</span>
                  </div>
                ))}
              </div>

              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 12 }}>Price Breakdown</h3>
              <div style={{ border: "1px solid #E4E4E7", borderRadius: 10, overflow: "hidden", marginBottom: 20 }}>
                {[
                  { label: "Monthly Rent", value: `Rs ${room.price.toLocaleString()}` },
                  { label: "Security Deposit (2 months)", value: `Rs ${(room.price * 2).toLocaleString()}` },
                  { label: "Platform Fee", value: "Free" },
                ].map((row, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", background: i % 2 === 0 ? "#fff" : "#FAFAFA", borderBottom: i < 2 ? "1px solid #F4F4F5" : "none", fontSize: 13 }}>
                    <span style={{ color: "#6B7280" }}>{row.label}</span>
                    <span style={{ fontWeight: 600, color: "#111827" }}>{row.value}</span>
                  </div>
                ))}
              </div>

              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 10 }}>About this room</h3>
              <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: 0 }}>
                {expanded ? room.description : room.description.slice(0, 150) + "..."}
              </p>
              <button onClick={() => setExpanded(!expanded)} style={{ background: "none", border: "none", color: "#7C3AED", fontSize: 13, fontWeight: 600, cursor: "pointer", marginTop: 8, padding: 0 }}>
                {expanded ? "Show less" : "Read more"}
              </button>
            </div>

            {/* Reviews */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", border: "1px solid #E4E4E7" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ fontSize: 40, fontWeight: 800, color: "#111827" }}>{room.rating}</div>
                <div>
                  <div style={{ display: "flex", gap: 3, marginBottom: 4 }}>
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill={i < Math.floor(room.rating) ? "#F59E0B" : "#E4E4E7"} color={i < Math.floor(room.rating) ? "#F59E0B" : "#E4E4E7"} />)}
                  </div>
                  <div style={{ fontSize: 12, color: "#6B7280" }}>{room.ratingCount} reviews</div>
                </div>
                <div style={{ flex: 1, marginLeft: 20 }}>
                  {[5, 4, 3, 2, 1].map(n => (
                    <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                      <span style={{ fontSize: 11, color: "#6B7280", width: 8 }}>{n}</span>
                      <div style={{ flex: 1, height: 4, background: "#F4F4F5", borderRadius: 99 }}>
                        <div style={{ width: `${n === 5 ? 60 : n === 4 ? 25 : n === 3 ? 10 : 5}%`, height: "100%", background: "#F59E0B", borderRadius: 99 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {reviews.map((r, i) => (
                <div key={i} style={{ paddingTop: 16, borderTop: "1px solid #F4F4F5", marginTop: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#4C1D95" }}>{r.initials}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{r.name}</div>
                      <div style={{ display: "flex", gap: 3, marginTop: 2 }}>
                        {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={10} fill="#F59E0B" color="#F59E0B" />)}
                        <span style={{ fontSize: 11, color: "#6B7280", marginLeft: 4 }}>{r.time}</span>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, margin: 0 }}>{r.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sticky sidebar */}
          <div>
            <div style={{ position: "sticky" as const, top: 80 }}>
              {/* Landlord card */}
              <div style={{ background: "#fff", borderRadius: 16, padding: "20px", border: "1px solid #E4E4E7", marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <Link to={`/landlord/${landlord.id}`} style={{ width: 52, height: 52, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: "#4C1D95", textDecoration: "none" }}>{landlord.initials}</Link>
                  <div>
                    <Link to={`/landlord/${landlord.id}`} style={{ textDecoration: "none", fontSize: 14, fontWeight: 700, color: "#111827" }}>{landlord.name}</Link>
                    {landlord.verified && <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 11, color: "#059669", fontWeight: 600, marginTop: 2 }}><CheckCircle size={10} />Verified landlord</div>}
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                  {[
                    { label: "Response Time", value: landlord.responseTime },
                    { label: "Response Rate", value: `${landlord.responseRate}%` },
                    { label: "Rating", value: `${landlord.rating} ★` },
                    { label: "Member Since", value: landlord.memberSince.split(" ")[1] },
                  ].map(stat => (
                    <div key={stat.label} style={{ background: "#FAFAFA", borderRadius: 10, padding: "10px 12px" }}>
                      <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 2 }}>{stat.label}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{stat.value}</div>
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 6 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6B7280", marginBottom: 4 }}><span>Response rate</span><span style={{ fontWeight: 600 }}>{landlord.responseRate}%</span></div>
                  <div style={{ height: 4, background: "#F4F4F5", borderRadius: 99 }}><div style={{ width: `${landlord.responseRate}%`, height: "100%", background: "#7C3AED", borderRadius: 99 }} /></div>
                </div>
              </div>

              <button onClick={() => setShowModal(true)} style={{ width: "100%", background: "#7C3AED", color: "#fff", border: "none", borderRadius: 12, padding: "13px", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 10 }}>
                <MessageSquare size={16} />Send Message
              </button>
              <button style={{ width: "100%", background: "#fff", color: "#4C1D95", border: "2px solid #DDD6FE", borderRadius: 12, padding: "11px", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 16 }}>
                <Calendar size={16} />Book a Viewing
              </button>

              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setSaved(!saved)} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px", border: `1px solid ${saved ? "#7C3AED" : "#E4E4E7"}`, borderRadius: 10, background: saved ? "#F5F3FF" : "#fff", color: saved ? "#7C3AED" : "#6B7280", cursor: "pointer", fontSize: 12, fontWeight: 500 }}>
                  <Heart size={14} fill={saved ? "#7C3AED" : "none"} />Save
                </button>
                <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px", border: "1px solid #E4E4E7", borderRadius: 10, background: "#fff", color: "#6B7280", cursor: "pointer", fontSize: 12, fontWeight: 500 }}>
                  <Share2 size={14} />Share
                </button>
                <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px", border: "1px solid #E4E4E7", borderRadius: 10, background: "#fff", color: "#6B7280", cursor: "pointer", fontSize: 12, fontWeight: 500 }}>
                  <Flag size={14} />Report
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Similar rooms */}
        {similar.length > 0 && (
          <div style={{ marginTop: 40 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", marginBottom: 20 }}>Similar rooms nearby</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {similar.map(r => (
                <Link key={r.id} to={`/listing/${r.id}`} style={{ textDecoration: "none", background: "#fff", borderRadius: 14, border: "1px solid #E4E4E7", overflow: "hidden", display: "block" }}>
                  <div style={{ height: 140, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>🏠</div>
                  <div style={{ padding: "12px 14px" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 3 }}>{r.title}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 8 }}>{r.location}</div>
                    <div><span style={{ fontSize: 15, fontWeight: 800, color: "#4C1D95" }}>Rs {r.price.toLocaleString()}</span><span style={{ fontSize: 10, color: "#6B7280" }}>/mo</span></div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {showModal && <MessageModal landlordName={landlord.name} roomTitle={room.title} onClose={() => setShowModal(false)} />}
    </div>
  );
}
