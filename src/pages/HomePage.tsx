import { Link } from "react-router";
import { Search, MapPin, Shield, Star, ArrowRight, CheckCircle, Wifi, Car, ChevronRight } from "lucide-react";
import { rooms, testimonials } from "../data/mockData";

const S = {
  hero: { background: "linear-gradient(135deg, #2E1065 0%, #4C1D95 50%, #5B21B6 100%)", padding: "80px 32px 100px", textAlign: "center" as const },
  heroBadge: { display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(167,139,250,0.2)", border: "1px solid rgba(196,181,253,0.3)", borderRadius: 99, padding: "4px 12px", marginBottom: 20 },
  heroTitle: { fontSize: 48, fontWeight: 800, color: "#fff", lineHeight: 1.15, margin: "0 0 16px" },
  heroSub: { fontSize: 18, color: "#C4B5FD", marginBottom: 36, maxWidth: 560, margin: "0 auto 36px" },
  searchBar: { background: "#fff", borderRadius: 16, padding: "6px 6px 6px 20px", display: "flex", alignItems: "center", gap: 8, maxWidth: 640, margin: "0 auto", boxShadow: "0 20px 40px rgba(0,0,0,0.3)" },
  searchInput: { flex: 1, border: "none", outline: "none", fontSize: 14, color: "#374151", background: "transparent", padding: "8px 0" },
  searchBtn: { background: "#7C3AED", color: "#fff", border: "none", borderRadius: 12, padding: "10px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" as const },
};

function HeroStats() {
  const stats = [
    { label: "Verified Listings", value: "2,400+" },
    { label: "Happy Renters", value: "8,500+" },
    { label: "Avg. Response", value: "< 2 hrs" },
    { label: "Cities Covered", value: "3" },
  ];
  return (
    <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 48, flexWrap: "wrap" as const }}>
      {stats.map(s => (
        <div key={s.label} style={{ textAlign: "center" as const }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#fff" }}>{s.value}</div>
          <div style={{ fontSize: 12, color: "#A78BFA", marginTop: 2 }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function FilterChips() {
  const chips = ["All", "1BHK", "2BHK", "Studio", "Single Room", "Shared", "Furnished", "Near TU"];
  return (
    <div style={{ background: "#fff", borderBottom: "1px solid #E4E4E7", padding: "12px 32px", display: "flex", gap: 8, overflowX: "auto" as const, justifyContent: "center" }}>
      {chips.map((c, i) => (
        <button key={c} style={{ padding: "6px 16px", borderRadius: 99, fontSize: 13, fontWeight: 500, border: i === 0 ? "none" : "1px solid #E4E4E7", background: i === 0 ? "#7C3AED" : "#fff", color: i === 0 ? "#fff" : "#6B7280", cursor: "pointer", whiteSpace: "nowrap" as const }}>
          {c}
        </button>
      ))}
    </div>
  );
}

function RoomCard({ room }: { room: typeof rooms[0] }) {
  const amenityIcons: Record<string, JSX.Element> = {
    "WiFi": <Wifi size={12} />,
    "Parking": <Car size={12} />,
  };
  return (
    <Link to={`/listing/${room.id}`} style={{ textDecoration: "none", display: "block", background: "#fff", borderRadius: 16, border: "1px solid #E4E4E7", overflow: "hidden", transition: "box-shadow .2s", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
      <div style={{ height: 180, background: `linear-gradient(135deg, #${Math.floor(Math.random()*0x555555+0x666666).toString(16)} 0%, #4C1D95 100%)`, position: "relative" as const, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 40 }}>🏠</div>
        {room.badge && (
          <div style={{ position: "absolute" as const, top: 10, left: 10, background: room.badge === "Featured" ? "#7C3AED" : room.badge === "Best Value" ? "#059669" : "#374151", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 99 }}>{room.badge}</div>
        )}
        {room.verified && (
          <div style={{ position: "absolute" as const, top: 10, right: 10, background: "#fff", borderRadius: 99, padding: "3px 8px", display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 600, color: "#059669" }}>
            <CheckCircle size={10} />Verified
          </div>
        )}
      </div>
      <div style={{ padding: "14px 16px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{room.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#6B7280", marginBottom: 10 }}>
          <MapPin size={11} />{room.location}
        </div>
        <div style={{ display: "flex", gap: 4, marginBottom: 12, flexWrap: "wrap" as const }}>
          {room.amenities.slice(0, 3).map(a => (
            <span key={a} style={{ fontSize: 10, padding: "2px 7px", background: "#F5F3FF", color: "#5B21B6", borderRadius: 99, display: "flex", alignItems: "center", gap: 3 }}>
              {amenityIcons[a] || null}{a}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontSize: 18, fontWeight: 800, color: "#4C1D95" }}>Rs {room.price.toLocaleString()}</span>
            <span style={{ fontSize: 11, color: "#6B7280" }}>/mo</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 12, color: "#374151", fontWeight: 600 }}>
            <Star size={12} fill="#F59E0B" color="#F59E0B" />{room.rating}
          </div>
        </div>
      </div>
    </Link>
  );
}

function HowItWorks() {
  const steps = [
    { icon: "🔍", title: "Search & Filter", desc: "Browse hundreds of verified listings in Kathmandu, Lalitpur, and Bhaktapur. Filter by price, type, and amenities." },
    { icon: "✅", title: "Verify & Trust", desc: "Every listing shows a Verified badge when the landlord and property have been checked by our team." },
    { icon: "💬", title: "Contact Safely", desc: "Chat directly through our secure in-app messaging. No need to share your phone number." },
  ];
  return (
    <section style={{ padding: "72px 32px", background: "#FAFAFA" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center" as const, marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#7C3AED", letterSpacing: 2, textTransform: "uppercase" as const, marginBottom: 8 }}>HOW IT WORKS</div>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: "#111827", margin: 0 }}>Find a room in 3 simple steps</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, position: "relative" as const }}>
          <div style={{ position: "absolute" as const, top: 36, left: "17%", right: "17%", height: 1, borderTop: "2px dashed #DDD6FE", zIndex: 0 }} />
          {steps.map((s, i) => (
            <div key={i} style={{ textAlign: "center" as const, position: "relative" as const, zIndex: 1 }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#fff", border: "2px solid #DDD6FE", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 28, boxShadow: "0 4px 12px rgba(124,58,237,0.1)" }}>{s.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#7C3AED", marginBottom: 6 }}>STEP {i + 1}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" as const, marginTop: 40 }}>
          <Link to="/how-it-works" style={{ display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#7C3AED" }}>
            Learn more <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section style={{ padding: "72px 32px", background: "#fff" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center" as const, marginBottom: 40 }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#111827" }}>What renters are saying</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {testimonials.map(t => (
            <div key={t.id} style={{ background: "#F5F3FF", borderRadius: 16, padding: "24px", border: "1px solid #DDD6FE" }}>
              <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, marginBottom: 16 }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff" }}>{t.initials}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustBand() {
  const items = [
    { icon: <Shield size={22} color="#7C3AED" />, title: "Verified Listings", desc: "Every landlord and property is manually reviewed" },
    { icon: <CheckCircle size={22} color="#059669" />, title: "No Hidden Fees", desc: "Transparent pricing with no booking charges" },
    { icon: <Star size={22} color="#F59E0B" />, title: "Genuine Reviews", desc: "Only tenants who lived there can leave reviews" },
  ];
  return (
    <section style={{ padding: "48px 32px", background: "#fff", borderTop: "1px solid #E4E4E7", borderBottom: "1px solid #E4E4E7" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
        {items.map(item => (
          <div key={item.title} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#F5F3FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{item.icon}</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5 }}>{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section style={{ background: "#4C1D95", padding: "64px 32px", textAlign: "center" as const }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h2 style={{ fontSize: 30, fontWeight: 800, color: "#fff", marginBottom: 12 }}>Have a room to rent?</h2>
        <p style={{ fontSize: 15, color: "#C4B5FD", marginBottom: 28 }}>List your property for free and reach thousands of verified renters in Kathmandu Valley.</p>
        <Link to="/post" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", background: "#fff", color: "#4C1D95", padding: "12px 28px", borderRadius: 12, fontSize: 14, fontWeight: 700 }}>
          Post a Room <ChevronRight size={16} />
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#2E1065", padding: "48px 32px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#A78BFA" }} />
              <span style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>RoomRent Nepal</span>
            </div>
            <p style={{ fontSize: 12, color: "#C4B5FD", lineHeight: 1.7 }}>The trusted platform for finding verified rooms and flats in Kathmandu Valley. Safe, transparent, and built for Nepal.</p>
          </div>
          {[
            { title: "For Renters", links: ["Browse Rooms", "Map View", "How It Works", "Testimonials"] },
            { title: "For Landlords", links: ["Post a Room", "Pricing", "Verified Badge", "Landlord FAQ"] },
            { title: "Company", links: ["About Us", "Blog", "Contact", "Privacy Policy"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#A78BFA", marginBottom: 12, textTransform: "uppercase" as const, letterSpacing: 1 }}>{col.title}</div>
              {col.links.map(l => <div key={l} style={{ fontSize: 12, color: "#C4B5FD", marginBottom: 8, cursor: "pointer" }}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(167,139,250,0.2)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#7C3AED" }}>© 2025 RoomRent Nepal. All rights reserved.</span>
          <span style={{ fontSize: 11, color: "#6B7280" }}>Made with ♥ in Kathmandu</span>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <div>
      <div style={S.hero}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={S.heroBadge}>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#C4B5FD" }}>🇳🇵 Nepal's Most Trusted Rental Platform</span>
          </div>
          <h1 style={S.heroTitle}>Find Your Perfect Room<br />in Kathmandu Valley</h1>
          <p style={S.heroSub}>Browse verified rooms, flats, and studios across Kathmandu, Lalitpur, and Bhaktapur. No hidden fees, no scams.</p>
          <div style={S.searchBar}>
            <MapPin size={16} color="#7C3AED" />
            <input style={S.searchInput} placeholder="Search by area, landmark, or room type..." />
            <Link to="/browse" style={{ ...S.searchBtn, textDecoration: "none" }}>
              <Search size={14} />Search Rooms
            </Link>
          </div>
          <div style={{ marginTop: 16, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" as const }}>
            {["Thamel", "Kupondole", "New Baneshwor", "Kirtipur", "Sanepa"].map(area => (
              <Link key={area} to={`/browse?area=${area}`} style={{ textDecoration: "none", fontSize: 12, color: "#C4B5FD", background: "rgba(255,255,255,0.1)", padding: "4px 12px", borderRadius: 99, border: "1px solid rgba(196,181,253,0.2)" }}>{area}</Link>
            ))}
          </div>
          <HeroStats />
        </div>
      </div>

      <FilterChips />

      <section style={{ padding: "60px 32px", background: "#FAFAFA" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#7C3AED", letterSpacing: 2, textTransform: "uppercase" as const, marginBottom: 4 }}>FEATURED</div>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: "#111827", margin: 0 }}>Top listings right now</h2>
            </div>
            <Link to="/browse" style={{ display: "flex", alignItems: "center", gap: 6, textDecoration: "none", fontSize: 13, fontWeight: 600, color: "#7C3AED" }}>
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {rooms.filter(r => r.badge).slice(0, 4).map(r => <RoomCard key={r.id} room={r} />)}
          </div>
        </div>
      </section>

      <TrustBand />
      <HowItWorks />
      <Testimonials />
      <CTABanner />
      <Footer />
    </div>
  );
}
