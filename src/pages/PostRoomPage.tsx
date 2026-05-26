import { useState } from "react";
import { Link } from "react-router";
import { CheckCircle, Plus, Minus, Upload, Wifi, Car, Thermometer, Zap, Utensils, ShowerHead } from "lucide-react";

const steps = ["Basic Info", "Location", "Photos", "Details", "Preview"];

const amenityOptions = [
  { key: "WiFi", icon: <Wifi size={18} />, label: "WiFi" },
  { key: "Parking", icon: <Car size={18} />, label: "Parking" },
  { key: "AC", icon: <Thermometer size={18} />, label: "AC" },
  { key: "Water Heater", icon: <Zap size={18} />, label: "Water Heater" },
  { key: "Kitchen", icon: <Utensils size={18} />, label: "Kitchen" },
  { key: "Laundry", icon: <ShowerHead size={18} />, label: "Laundry" },
  { key: "Meals", icon: <Utensils size={18} color="#059669" />, label: "Meals Included" },
  { key: "Furnished", icon: <CheckCircle size={18} />, label: "Furnished" },
  { key: "Balcony", icon: <CheckCircle size={18} />, label: "Balcony" },
];

const roomTypes = ["Single", "Shared", "Studio", "1BHK", "2BHK", "3BHK+"];
const wards = Array.from({ length: 32 }, (_, i) => `Ward ${i + 1}`);

export default function PostRoomPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    title: "",
    type: "",
    price: 8000,
    utilities: 0,
    address: "",
    ward: "",
    amenities: [] as string[],
    smoking: false,
    pets: false,
    visitors: false,
    gender: "any",
    availableFrom: "",
    description: "",
  });
  const [photoCount, setPhotoCount] = useState(0);
  const [published, setPublished] = useState(false);

  const toggleAmenity = (key: string) => {
    setForm(f => ({ ...f, amenities: f.amenities.includes(key) ? f.amenities.filter(a => a !== key) : [...f.amenities, key] }));
  };

  if (published) {
    return (
      <div style={{ minHeight: "calc(100vh - 64px)", background: "#F5F3FF", display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ background: "#fff", borderRadius: 20, padding: "48px 40px", textAlign: "center" as const, maxWidth: 440, boxShadow: "0 8px 32px rgba(124,58,237,0.1)" }}>
          <div style={{ width: 72, height: 72, background: "#DCFCE7", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 32 }}>✅</div>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#111827", marginBottom: 8 }}>Room listed successfully!</h2>
          <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.7, marginBottom: 28 }}>Your listing is now live. Our team will review and add the Verified badge within 24–48 hours.</p>
          <div style={{ display: "flex", gap: 10 }}>
            <Link to="/browse" style={{ flex: 1, textDecoration: "none", display: "block", background: "#F5F3FF", color: "#4C1D95", border: "1px solid #DDD6FE", borderRadius: 12, padding: "12px", fontSize: 13, fontWeight: 600, textAlign: "center" as const }}>Browse Rooms</Link>
            <Link to="/dashboard" style={{ flex: 1, textDecoration: "none", display: "block", background: "#7C3AED", color: "#fff", borderRadius: 12, padding: "12px", fontSize: 13, fontWeight: 600, textAlign: "center" as const }}>Go to Dashboard</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAFAFA", padding: "32px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Post a Room</h1>
        <p style={{ fontSize: 13, color: "#6B7280", marginBottom: 28 }}>Fill in the details to list your property on RoomRent Nepal.</p>

        {/* Progress */}
        <div style={{ background: "#fff", borderRadius: 14, padding: "20px 24px", border: "1px solid #E4E4E7", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {steps.map((s, i) => (
              <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "auto" }}>
                <div style={{ display: "flex", flexDirection: "column" as const, alignItems: "center", gap: 4 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: i < step ? "#7C3AED" : i === step ? "#4C1D95" : "#F4F4F5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: i <= step ? "#fff" : "#9CA3AF", border: i === step ? "2px solid #7C3AED" : "none" }}>
                    {i < step ? "✓" : i + 1}
                  </div>
                  <span style={{ fontSize: 10, fontWeight: i === step ? 700 : 400, color: i === step ? "#4C1D95" : "#9CA3AF", whiteSpace: "nowrap" as const }}>{s}</span>
                </div>
                {i < steps.length - 1 && <div style={{ flex: 1, height: 2, background: i < step ? "#7C3AED" : "#E4E4E7", margin: "0 8px", marginBottom: 20 }} />}
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: "#fff", borderRadius: 16, padding: "28px", border: "1px solid #E4E4E7" }}>
          {/* Step 1: Basic Info */}
          {step === 0 && (
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: "#111827", marginBottom: 20 }}>Basic Information</h2>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Listing Title <span style={{ color: "#9CA3AF", fontWeight: 400 }}>({form.title.length}/60)</span></label>
                <input value={form.title} onChange={e => e.target.value.length <= 60 && setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Bright 1BHK flat near Civil Mall with balcony" style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none", boxSizing: "border-box" as const }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Room Type</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                  {roomTypes.map(t => (
                    <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))} style={{ padding: "12px", border: `2px solid ${form.type === t ? "#7C3AED" : "#E4E4E7"}`, borderRadius: 10, background: form.type === t ? "#F5F3FF" : "#fff", color: form.type === t ? "#4C1D95" : "#374151", fontWeight: form.type === t ? 700 : 500, cursor: "pointer", fontSize: 13 }}>{t}</button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Monthly Rent (Rs)</label>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <button onClick={() => setForm(f => ({ ...f, price: Math.max(1000, f.price - 500) }))} style={{ width: 36, height: 36, borderRadius: "50%", border: "1px solid #E4E4E7", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Minus size={14} /></button>
                  <div style={{ flex: 1, textAlign: "center" as const, fontSize: 28, fontWeight: 800, color: "#4C1D95" }}>Rs {form.price.toLocaleString()}</div>
                  <button onClick={() => setForm(f => ({ ...f, price: f.price + 500 }))} style={{ width: 36, height: 36, borderRadius: "50%", border: "1px solid #E4E4E7", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={14} /></button>
                </div>
              </div>
              <div style={{ marginBottom: 8 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Utilities per month (Rs, optional)</label>
                <input type="number" value={form.utilities || ""} onChange={e => setForm(f => ({ ...f, utilities: Number(e.target.value) }))} placeholder="0" style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none", boxSizing: "border-box" as const }} />
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: "#111827", marginBottom: 20 }}>Location</h2>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Full Address</label>
                <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="Street address, landmark" style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none", boxSizing: "border-box" as const }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Ward / Area</label>
                <select value={form.ward} onChange={e => setForm(f => ({ ...f, ward: e.target.value }))} style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none", background: "#fff", cursor: "pointer" }}>
                  <option value="">Select ward</option>
                  {wards.map(w => <option key={w}>{w}</option>)}
                </select>
              </div>
              {/* Simulated map pin */}
              <div style={{ background: "#e8e4dc", borderRadius: 14, height: 200, position: "relative" as const, overflow: "hidden", border: "1px solid #E4E4E7" }}>
                <svg width="100%" height="100%">
                  <defs><pattern id="g2" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M 30 0 L 0 0 0 30" fill="none" stroke="#d4cfc5" strokeWidth="0.5" /></pattern></defs>
                  <rect width="100%" height="100%" fill="url(#g2)" />
                  <path d="M 0 50% Q 30% 45% 60% 50% T 100% 48%" stroke="#c9c3b3" strokeWidth="10" fill="none" />
                  <path d="M 0 50% Q 30% 45% 60% 50% T 100% 48%" stroke="#ddd8cc" strokeWidth="8" fill="none" />
                </svg>
                <div style={{ position: "absolute" as const, top: "50%", left: "50%", transform: "translate(-50%, -100%)" }}>
                  <div style={{ width: 28, height: 28, background: "#7C3AED", borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)", border: "2px solid #fff", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }} />
                </div>
                <div style={{ position: "absolute" as const, bottom: 10, right: 10, fontSize: 11, color: "#6B7280", background: "rgba(255,255,255,0.8)", padding: "3px 8px", borderRadius: 6 }}>Click to adjust pin</div>
              </div>
            </div>
          )}

          {/* Step 3: Photos */}
          {step === 2 && (
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: "#111827", marginBottom: 8 }}>Photos</h2>
              <p style={{ fontSize: 13, color: "#6B7280", marginBottom: 20 }}>Upload at least 3 real photos of your room. Listings with real photos get 3x more inquiries.</p>
              <div
                onClick={() => setPhotoCount(p => Math.min(8, p + 1))}
                style={{ border: "2px dashed #DDD6FE", borderRadius: 14, padding: "40px 20px", textAlign: "center" as const, cursor: "pointer", background: "#FAFAFA", marginBottom: 16 }}
              >
                <Upload size={28} color="#7C3AED" style={{ margin: "0 auto 10px" }} />
                <div style={{ fontSize: 14, fontWeight: 600, color: "#4C1D95", marginBottom: 4 }}>Click to upload photos</div>
                <div style={{ fontSize: 12, color: "#6B7280" }}>JPG, PNG up to 5MB each</div>
              </div>
              {photoCount > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {Array.from({ length: photoCount }).map((_, i) => (
                    <div key={i} style={{ aspectRatio: "1", background: `linear-gradient(135deg, hsl(${260 + i * 15},60%,${30 + i * 5}%) 0%, #7C3AED 100%)`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, position: "relative" as const }}>
                      {["🏠", "🛏️", "🚿", "🍳", "🌇", "📦", "🛋️", "🪴"][i]}
                      <button onClick={(e) => { e.stopPropagation(); setPhotoCount(p => p - 1); }} style={{ position: "absolute" as const, top: 4, right: 4, width: 18, height: 18, background: "rgba(0,0,0,0.5)", border: "none", borderRadius: "50%", cursor: "pointer", color: "#fff", fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
                    </div>
                  ))}
                </div>
              )}
              {photoCount < 3 && <p style={{ fontSize: 11, color: "#D97706", marginTop: 10 }}>⚠ Please add at least {3 - photoCount} more photo{3 - photoCount > 1 ? "s" : ""}.</p>}
            </div>
          )}

          {/* Step 4: Details */}
          {step === 3 && (
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: "#111827", marginBottom: 16 }}>Details & Rules</h2>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Amenities</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                  {amenityOptions.map(a => (
                    <button key={a.key} onClick={() => toggleAmenity(a.key)} style={{ padding: "10px 12px", border: `2px solid ${form.amenities.includes(a.key) ? "#7C3AED" : "#E4E4E7"}`, borderRadius: 10, background: form.amenities.includes(a.key) ? "#F5F3FF" : "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 500, color: form.amenities.includes(a.key) ? "#4C1D95" : "#374151" }}>
                      {a.icon}{a.label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 10 }}>House Rules</label>
                <div style={{ display: "flex", flexDirection: "column" as const, gap: 10 }}>
                  {[
                    { key: "smoking", label: "Smoking allowed" },
                    { key: "pets", label: "Pets allowed" },
                    { key: "visitors", label: "Visitors allowed" },
                  ].map(rule => (
                    <label key={rule.key} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 13, color: "#374151" }}>
                      <input type="checkbox" checked={form[rule.key as "smoking" | "pets" | "visitors"]} onChange={e => setForm(f => ({ ...f, [rule.key]: e.target.checked }))} style={{ accentColor: "#7C3AED", width: 16, height: 16 }} />
                      {rule.label}
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Preferred Tenant Gender</label>
                <div style={{ display: "flex", gap: 10 }}>
                  {["any", "male", "female"].map(g => (
                    <button key={g} onClick={() => setForm(f => ({ ...f, gender: g }))} style={{ padding: "8px 18px", border: `2px solid ${form.gender === g ? "#7C3AED" : "#E4E4E7"}`, borderRadius: 99, background: form.gender === g ? "#F5F3FF" : "#fff", color: form.gender === g ? "#4C1D95" : "#374151", cursor: "pointer", fontSize: 12, fontWeight: 500, textTransform: "capitalize" as const }}>{g === "any" ? "Any" : g.charAt(0).toUpperCase() + g.slice(1)}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Available From</label>
                <input type="date" value={form.availableFrom} onChange={e => setForm(f => ({ ...f, availableFrom: e.target.value }))} style={{ border: "1px solid #E4E4E7", borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none" }} />
              </div>
            </div>
          )}

          {/* Step 5: Preview */}
          {step === 4 && (
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: "#111827", marginBottom: 16 }}>Preview & Publish</h2>
              <div style={{ border: "1px solid #E4E4E7", borderRadius: 14, overflow: "hidden", marginBottom: 20 }}>
                <div style={{ height: 180, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56 }}>🏠</div>
                <div style={{ padding: "18px 20px" }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 4 }}>{form.title || "Your Room Title"}</h3>
                  <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 12 }}>{form.address || "Location not set"} · {form.type || "Type not set"}</div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" as const }}>
                    {form.amenities.map(a => <span key={a} style={{ fontSize: 10, padding: "2px 8px", background: "#F5F3FF", color: "#5B21B6", borderRadius: 99 }}>{a}</span>)}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#4C1D95" }}>Rs {form.price.toLocaleString()}<span style={{ fontSize: 12, fontWeight: 400, color: "#6B7280" }}>/month</span></div>
                </div>
              </div>
              <div style={{ background: "#FFFBEB", border: "1px solid #FEF3C7", borderRadius: 10, padding: "12px 16px", fontSize: 12, color: "#92400E", marginBottom: 20 }}>
                ⚡ Our team will review your listing within 24–48 hours to add the Verified badge.
              </div>
              <button onClick={() => setPublished(true)} style={{ width: "100%", background: "#7C3AED", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
                🚀 Publish Listing
              </button>
            </div>
          )}

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, paddingTop: 20, borderTop: "1px solid #F4F4F5" }}>
            <button onClick={() => setStep(s => s - 1)} disabled={step === 0} style={{ padding: "10px 24px", border: "1px solid #E4E4E7", borderRadius: 10, background: "#fff", color: "#374151", cursor: step === 0 ? "default" : "pointer", fontSize: 13, fontWeight: 500, opacity: step === 0 ? 0.4 : 1 }}>← Back</button>
            {step < 4 && (
              <button onClick={() => setStep(s => s + 1)} style={{ padding: "10px 28px", background: "#7C3AED", color: "#fff", border: "none", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Continue →</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
