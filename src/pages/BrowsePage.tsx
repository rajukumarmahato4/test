import { useState, useMemo } from "react";
import { Link } from "react-router";
import { Search, MapPin, Star, CheckCircle, Grid, List, SlidersHorizontal, ChevronDown, Wifi, Car, Thermometer, Utensils, X } from "lucide-react";
import { rooms, Room } from "../data/mockData";

const amenityList = ["WiFi", "Parking", "AC", "Water Heater", "Kitchen", "Meals", "Laundry", "Balcony", "Furnished"];
const roomTypes = ["Single", "Shared", "Studio", "1BHK", "2BHK"];
const sortOptions = ["Newest First", "Price: Low to High", "Price: High to Low", "Top Rated"];
const areas = ["All Areas", "New Baneshwor", "Patan", "Lagankhel", "Kirtipur", "Thamel", "Koteshwor", "Suryabinayak", "Sanepa"];

function RoomCard({ room, view }: { room: Room; view: "grid" | "list" }) {
  if (view === "list") {
    return (
      <Link to={`/listing/${room.id}`} style={{ textDecoration: "none", display: "flex", background: "#fff", borderRadius: 12, border: "1px solid #E4E4E7", overflow: "hidden", gap: 0 }}>
        <div style={{ width: 180, minHeight: 130, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative" as const }}>
          <span style={{ fontSize: 36 }}>🏠</span>
          {room.badge && <div style={{ position: "absolute" as const, top: 8, left: 8, background: "#7C3AED", color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 99 }}>{room.badge}</div>}
        </div>
        <div style={{ padding: "16px 20px", flex: 1, display: "flex", flexDirection: "column" as const, justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{room.title}</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#4C1D95", whiteSpace: "nowrap" as const }}>Rs {room.price.toLocaleString()}<span style={{ fontSize: 11, fontWeight: 400, color: "#6B7280" }}>/mo</span></div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#6B7280", marginBottom: 8 }}>
              <MapPin size={11} />{room.location}
              {room.verified && <span style={{ marginLeft: 8, display: "flex", alignItems: "center", gap: 3, fontSize: 11, color: "#059669", fontWeight: 600 }}><CheckCircle size={10} />Verified</span>}
            </div>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" as const }}>
              {room.amenities.slice(0, 5).map(a => <span key={a} style={{ fontSize: 10, padding: "2px 7px", background: "#F5F3FF", color: "#5B21B6", borderRadius: 99 }}>{a}</span>)}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 12, color: "#374151", fontWeight: 600 }}><Star size={12} fill="#F59E0B" color="#F59E0B" />{room.rating} ({room.ratingCount})</div>
            {room.sqft && <span style={{ fontSize: 11, color: "#6B7280" }}>{room.sqft} sqft</span>}
            {room.negotiable && <span style={{ fontSize: 11, color: "#059669", fontWeight: 600 }}>Negotiable</span>}
          </div>
        </div>
      </Link>
    );
  }
  return (
    <Link to={`/listing/${room.id}`} style={{ textDecoration: "none", display: "block", background: "#fff", borderRadius: 14, border: "1px solid #E4E4E7", overflow: "hidden" }}>
      <div style={{ height: 160, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" as const }}>
        <span style={{ fontSize: 36 }}>🏠</span>
        {room.badge && <div style={{ position: "absolute" as const, top: 8, left: 8, background: room.badge === "Featured" ? "#7C3AED" : room.badge === "Best Value" ? "#059669" : "#374151", color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 99 }}>{room.badge}</div>}
        {room.verified && <div style={{ position: "absolute" as const, top: 8, right: 8, background: "#fff", borderRadius: 99, padding: "2px 7px", display: "flex", alignItems: "center", gap: 3, fontSize: 10, fontWeight: 600, color: "#059669" }}><CheckCircle size={9} />Verified</div>}
      </div>
      <div style={{ padding: "12px 14px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{room.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 11, color: "#6B7280", marginBottom: 8 }}><MapPin size={10} />{room.area}</div>
        <div style={{ display: "flex", gap: 3, flexWrap: "wrap" as const, marginBottom: 10 }}>
          {room.amenities.slice(0, 3).map(a => <span key={a} style={{ fontSize: 9, padding: "1px 6px", background: "#F5F3FF", color: "#5B21B6", borderRadius: 99 }}>{a}</span>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div><span style={{ fontSize: 16, fontWeight: 800, color: "#4C1D95" }}>Rs {room.price.toLocaleString()}</span><span style={{ fontSize: 10, color: "#6B7280" }}>/mo</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 2, fontSize: 11, fontWeight: 600, color: "#374151" }}><Star size={11} fill="#F59E0B" color="#F59E0B" />{room.rating}</div>
        </div>
      </div>
    </Link>
  );
}

export default function BrowsePage() {
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(30000);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState("Newest First");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = rooms.filter(r => {
      if (search && !r.title.toLowerCase().includes(search.toLowerCase()) && !r.location.toLowerCase().includes(search.toLowerCase())) return false;
      if (r.price < minPrice || r.price > maxPrice) return false;
      if (selectedTypes.length && !selectedTypes.includes(r.type)) return false;
      if (selectedAmenities.length && !selectedAmenities.every(a => r.amenities.includes(a))) return false;
      if (verifiedOnly && !r.verified) return false;
      if (selectedArea !== "All Areas" && r.area !== selectedArea) return false;
      return true;
    });
    if (sort === "Price: Low to High") result = [...result].sort((a, b) => a.price - b.price);
    else if (sort === "Price: High to Low") result = [...result].sort((a, b) => b.price - a.price);
    else if (sort === "Top Rated") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [search, minPrice, maxPrice, selectedTypes, selectedAmenities, verifiedOnly, sort, selectedArea]);

  const toggleType = (t: string) => setSelectedTypes(p => p.includes(t) ? p.filter(x => x !== t) : [...p, t]);
  const toggleAmenity = (a: string) => setSelectedAmenities(p => p.includes(a) ? p.filter(x => x !== a) : [...p, a]);

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAFA" }}>
      {/* Search bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #E4E4E7", padding: "12px 32px", display: "flex", gap: 10, alignItems: "center" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#F4F4F5", borderRadius: 10, padding: "8px 14px" }}>
          <Search size={15} color="#6B7280" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search location, room type..." style={{ flex: 1, border: "none", background: "transparent", outline: "none", fontSize: 13, color: "#374151" }} />
        </div>
        <select value={selectedArea} onChange={e => setSelectedArea(e.target.value)} style={{ border: "1px solid #E4E4E7", borderRadius: 8, padding: "8px 12px", fontSize: 13, color: "#374151", background: "#fff", cursor: "pointer" }}>
          {areas.map(a => <option key={a}>{a}</option>)}
        </select>
        <button onClick={() => setShowFilters(!showFilters)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", border: `1px solid ${showFilters ? "#7C3AED" : "#E4E4E7"}`, borderRadius: 8, background: showFilters ? "#F5F3FF" : "#fff", color: showFilters ? "#7C3AED" : "#374151", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>
          <SlidersHorizontal size={14} />Filters {(selectedTypes.length + selectedAmenities.length + (verifiedOnly ? 1 : 0)) > 0 && <span style={{ background: "#7C3AED", color: "#fff", borderRadius: 99, width: 16, height: 16, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>{selectedTypes.length + selectedAmenities.length + (verifiedOnly ? 1 : 0)}</span>}
        </button>
      </div>

      {/* Inline filter panel */}
      {showFilters && (
        <div style={{ background: "#fff", borderBottom: "1px solid #E4E4E7", padding: "20px 32px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: 32 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Price Range (Rs)</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input type="number" value={minPrice} onChange={e => setMinPrice(Number(e.target.value))} style={{ width: 90, border: "1px solid #E4E4E7", borderRadius: 8, padding: "6px 10px", fontSize: 12 }} placeholder="Min" />
              <span style={{ color: "#6B7280" }}>—</span>
              <input type="number" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} style={{ width: 90, border: "1px solid #E4E4E7", borderRadius: 8, padding: "6px 10px", fontSize: 12 }} placeholder="Max" />
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Room Type</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" as const }}>
              {roomTypes.map(t => (
                <button key={t} onClick={() => toggleType(t)} style={{ padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: 500, border: "1px solid", borderColor: selectedTypes.includes(t) ? "#7C3AED" : "#E4E4E7", background: selectedTypes.includes(t) ? "#F5F3FF" : "#fff", color: selectedTypes.includes(t) ? "#7C3AED" : "#6B7280", cursor: "pointer" }}>{t}</button>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Amenities</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" as const }}>
              {["WiFi", "Parking", "AC", "Kitchen", "Meals", "Furnished"].map(a => (
                <button key={a} onClick={() => toggleAmenity(a)} style={{ padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: 500, border: "1px solid", borderColor: selectedAmenities.includes(a) ? "#7C3AED" : "#E4E4E7", background: selectedAmenities.includes(a) ? "#F5F3FF" : "#fff", color: selectedAmenities.includes(a) ? "#7C3AED" : "#6B7280", cursor: "pointer" }}>{a}</button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" as const, gap: 10, justifyContent: "center" }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 12, fontWeight: 600, color: "#374151" }}>
              <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} style={{ accentColor: "#7C3AED" }} />Verified Only
            </label>
            <button onClick={() => { setSelectedTypes([]); setSelectedAmenities([]); setVerifiedOnly(false); setMinPrice(0); setMaxPrice(30000); }} style={{ padding: "6px 12px", border: "none", background: "none", color: "#DC2626", fontSize: 12, cursor: "pointer", fontWeight: 600 }}>Clear all</button>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 32px" }}>
        {/* Toolbar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div style={{ fontSize: 13, color: "#6B7280" }}><span style={{ fontWeight: 700, color: "#111827" }}>{filtered.length}</span> rooms found</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#374151" }}>
              <span>Sort by:</span>
              <div style={{ position: "relative" as const }}>
                <select value={sort} onChange={e => setSort(e.target.value)} style={{ appearance: "none" as const, border: "1px solid #E4E4E7", borderRadius: 8, padding: "6px 28px 6px 10px", fontSize: 12, background: "#fff", cursor: "pointer", color: "#374151" }}>
                  {sortOptions.map(o => <option key={o}>{o}</option>)}
                </select>
                <ChevronDown size={12} style={{ position: "absolute" as const, right: 8, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" as const, color: "#6B7280" }} />
              </div>
            </div>
            <div style={{ display: "flex", border: "1px solid #E4E4E7", borderRadius: 8, overflow: "hidden" }}>
              <button onClick={() => setView("grid")} style={{ padding: "6px 10px", background: view === "grid" ? "#F5F3FF" : "#fff", border: "none", cursor: "pointer", color: view === "grid" ? "#7C3AED" : "#6B7280" }}><Grid size={14} /></button>
              <button onClick={() => setView("list")} style={{ padding: "6px 10px", background: view === "list" ? "#F5F3FF" : "#fff", border: "none", cursor: "pointer", color: view === "list" ? "#7C3AED" : "#6B7280", borderLeft: "1px solid #E4E4E7" }}><List size={14} /></button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center" as const, padding: "80px 20px", color: "#6B7280" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#374151", marginBottom: 8 }}>No rooms found</div>
            <div style={{ fontSize: 13 }}>Try adjusting your filters or search term</div>
            <button onClick={() => { setSearch(""); setSelectedTypes([]); setSelectedAmenities([]); setVerifiedOnly(false); setMinPrice(0); setMaxPrice(30000); setSelectedArea("All Areas"); }} style={{ marginTop: 20, padding: "10px 24px", background: "#7C3AED", color: "#fff", border: "none", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Clear all filters</button>
          </div>
        ) : (
          <div style={view === "grid" ? { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 } : { display: "flex", flexDirection: "column" as const, gap: 12 }}>
            {filtered.map(r => <RoomCard key={r.id} room={r} view={view} />)}
          </div>
        )}
      </div>
    </div>
  );
}
