import { useState } from "react";
import { Link } from "react-router";
import { User, Bell, Search, Lock, HelpCircle, Camera, ChevronRight, Trash2, RefreshCw } from "lucide-react";
import { useAuth } from "./Root";

const sidebarItems = [
  { key: "profile", icon: <User size={15} />, label: "My Profile" },
  { key: "notifications", icon: <Bell size={15} />, label: "Notifications" },
  { key: "searches", icon: <Search size={15} />, label: "Saved Searches" },
  { key: "security", icon: <Lock size={15} />, label: "Security" },
  { key: "help", icon: <HelpCircle size={15} />, label: "Help & Support" },
];

const areaOptions = ["Thamel", "Kupondole", "New Baneshwor", "Patan", "Kirtipur", "Koteshwor", "Sanepa", "Lagankhel"];
const savedSearches = [
  { id: 1, query: "1BHK in Patan, max Rs 15,000", results: 4, lastRun: "2d ago" },
  { id: 2, query: "Furnished studio, Thamel", results: 2, lastRun: "5d ago" },
  { id: 3, query: "Single room with meals, under Rs 7,000", results: 6, lastRun: "1w ago" },
];
const faqs = [
  { q: "How do I verify my account?", a: "Upload a government-issued ID from your profile settings. Verification takes 24–48 hours." },
  { q: "Can I list a room for free?", a: "Yes! RoomRent Nepal is completely free for landlords. We never charge brokerage or listing fees." },
  { q: "How do I report a suspicious listing?", a: "Use the 'Report' button on any listing page. Our team reviews all reports within 24 hours." },
  { q: "How do I delete my account?", a: "Go to Security settings and use the 'Delete Account' option. This action is permanent and cannot be undone." },
];

export default function ProfilePage() {
  const { isLoggedIn } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [preferredAreas, setPreferredAreas] = useState<string[]>(["Patan", "Koteshwor"]);
  const [budget, setBudget] = useState(15000);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  if (!isLoggedIn) {
    return (
      <div style={{ textAlign: "center" as const, padding: "80px 20px" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", marginBottom: 8 }}>Sign in to access settings</h2>
        <Link to="/login" style={{ display: "inline-block", background: "#7C3AED", color: "#fff", textDecoration: "none", padding: "10px 28px", borderRadius: 10, fontSize: 14, fontWeight: 600 }}>Sign In</Link>
      </div>
    );
  }

  const toggleArea = (a: string) => setPreferredAreas(p => p.includes(a) ? p.filter(x => x !== a) : [...p, a]);

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 64px)", background: "#FAFAFA" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: "#fff", borderRight: "1px solid #E4E4E7", padding: "28px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 16px 20px", borderBottom: "1px solid #F4F4F5" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>Account Settings</div>
        </div>
        <nav style={{ padding: "12px 0" }}>
          {sidebarItems.map(item => (
            <button key={item.key} onClick={() => setActiveTab(item.key)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", width: "100%", border: "none", background: activeTab === item.key ? "#F5F3FF" : "none", color: activeTab === item.key ? "#7C3AED" : "#374151", fontSize: 13, fontWeight: activeTab === item.key ? 600 : 400, cursor: "pointer", borderLeft: `3px solid ${activeTab === item.key ? "#7C3AED" : "transparent"}` }}>
              {item.icon}{item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "28px 32px", overflowY: "auto" as const }}>
        {/* Profile tab */}
        {activeTab === "profile" && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 24 }}>My Profile</h2>
            {/* Avatar + completion */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", border: "1px solid #E4E4E7", marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 20 }}>
                <div style={{ position: "relative" as const }}>
                  <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: "#4C1D95" }}>PS</div>
                  <button style={{ position: "absolute" as const, bottom: 0, right: 0, width: 24, height: 24, background: "#7C3AED", border: "2px solid #fff", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Camera size={11} color="#fff" /></button>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6B7280", marginBottom: 6 }}>
                    <span>Profile Completion</span><span style={{ fontWeight: 600, color: "#7C3AED" }}>72%</span>
                  </div>
                  <div style={{ height: 6, background: "#F4F4F5", borderRadius: 99 }}><div style={{ width: "72%", height: "100%", background: "#7C3AED", borderRadius: 99 }} /></div>
                  <p style={{ fontSize: 11, color: "#6B7280", margin: "6px 0 0" }}>Add your phone number and bio to reach 100%</p>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { label: "Full Name", value: "Priya Shrestha", type: "text" },
                  { label: "Email Address", value: "priya@example.com", type: "email" },
                  { label: "Phone Number", value: "+977 9812345678", type: "tel" },
                ].map(f => (
                  <div key={f.label}>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>{f.label}</label>
                    <input defaultValue={f.value} type={f.type} style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 8, padding: "9px 12px", fontSize: 13, outline: "none", boxSizing: "border-box" as const }} />
                  </div>
                ))}
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>Bio</label>
                  <textarea rows={3} defaultValue="Looking for a comfortable flat in Patan or Koteshwor." style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 8, padding: "9px 12px", fontSize: 13, outline: "none", resize: "none" as const, boxSizing: "border-box" as const }} />
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", border: "1px solid #E4E4E7" }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 16 }}>Search Preferences</h3>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Preferred Areas</label>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" as const }}>
                  {areaOptions.map(a => (
                    <button key={a} onClick={() => toggleArea(a)} style={{ padding: "4px 12px", borderRadius: 99, fontSize: 11, fontWeight: 500, border: "1px solid", borderColor: preferredAreas.includes(a) ? "#7C3AED" : "#E4E4E7", background: preferredAreas.includes(a) ? "#F5F3FF" : "#fff", color: preferredAreas.includes(a) ? "#7C3AED" : "#6B7280", cursor: "pointer" }}>{a}</button>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>Max Monthly Budget</label>
                  <span style={{ fontSize: 14, fontWeight: 800, color: "#4C1D95" }}>Rs {budget.toLocaleString()}</span>
                </div>
                <input type="range" min={3000} max={40000} step={500} value={budget} onChange={e => setBudget(Number(e.target.value))} style={{ width: "100%", accentColor: "#7C3AED" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#9CA3AF", marginTop: 2 }}><span>Rs 3,000</span><span>Rs 40,000</span></div>
              </div>
              <button style={{ marginTop: 20, background: "#7C3AED", color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Save Preferences</button>
            </div>
          </div>
        )}

        {/* Notifications tab */}
        {activeTab === "notifications" && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 24 }}>Notification Settings</h2>
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", border: "1px solid #E4E4E7" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 16, alignItems: "center" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase" as const, letterSpacing: 0.5, paddingBottom: 8, borderBottom: "1px solid #F4F4F5" }}>Notification Type</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase" as const, letterSpacing: 0.5, paddingBottom: 8, borderBottom: "1px solid #F4F4F5", textAlign: "center" as const }}>Email</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase" as const, letterSpacing: 0.5, paddingBottom: 8, borderBottom: "1px solid #F4F4F5", textAlign: "center" as const }}>Push</div>
                {[
                  { label: "New message from landlord", email: true, push: true },
                  { label: "Price change on saved room", email: true, push: false },
                  { label: "New listing matching saved search", email: false, push: true },
                  { label: "Room becomes available", email: true, push: true },
                  { label: "Weekly digest", email: true, push: false },
                  { label: "Platform announcements", email: false, push: false },
                ].map(n => (
                  <>
                    <div key={n.label} style={{ fontSize: 13, color: "#374151", padding: "10px 0", borderBottom: "1px solid #F4F4F5" }}>{n.label}</div>
                    <div style={{ display: "flex", justifyContent: "center", padding: "10px 0", borderBottom: "1px solid #F4F4F5" }}>
                      <input type="checkbox" defaultChecked={n.email} style={{ accentColor: "#7C3AED", width: 16, height: 16, cursor: "pointer" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "center", padding: "10px 0", borderBottom: "1px solid #F4F4F5" }}>
                      <input type="checkbox" defaultChecked={n.push} style={{ accentColor: "#7C3AED", width: 16, height: 16, cursor: "pointer" }} />
                    </div>
                  </>
                ))}
              </div>
              <button style={{ marginTop: 20, background: "#7C3AED", color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Save Preferences</button>
            </div>
          </div>
        )}

        {/* Saved Searches tab */}
        {activeTab === "searches" && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 24 }}>Saved Searches</h2>
            <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E4E4E7", overflow: "hidden" }}>
              {savedSearches.map((s, i) => (
                <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", borderBottom: i < savedSearches.length - 1 ? "1px solid #F4F4F5" : "none" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{s.query}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>Last run: {s.lastRun} · {s.results} results</div>
                  </div>
                  <Link to="/browse" style={{ display: "flex", alignItems: "center", gap: 4, textDecoration: "none", fontSize: 12, fontWeight: 600, color: "#7C3AED", background: "#F5F3FF", padding: "5px 12px", borderRadius: 99 }}>
                    <RefreshCw size={11} />Run
                  </Link>
                  <button style={{ width: 32, height: 32, border: "none", background: "#FEF2F2", borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#DC2626" }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Security tab */}
        {activeTab === "security" && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 24 }}>Security</h2>
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", border: "1px solid #E4E4E7", marginBottom: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 16 }}>Change Password</h3>
              {["Current Password", "New Password", "Confirm New Password"].map(label => (
                <div key={label} style={{ marginBottom: 14 }}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>{label}</label>
                  <input type="password" placeholder="••••••••" style={{ width: "100%", border: "1px solid #E4E4E7", borderRadius: 8, padding: "9px 12px", fontSize: 13, outline: "none", boxSizing: "border-box" as const }} />
                </div>
              ))}
              <button style={{ background: "#7C3AED", color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Update Password</button>
            </div>
            <div style={{ background: "#FEF2F2", borderRadius: 16, padding: "24px", border: "1px solid #FEE2E2" }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#DC2626", marginBottom: 8 }}>Danger Zone</h3>
              <p style={{ fontSize: 13, color: "#374151", marginBottom: 16, lineHeight: 1.6 }}>Once you delete your account, all your data, saved rooms, and messages will be permanently removed. This cannot be undone.</p>
              <button style={{ display: "flex", alignItems: "center", gap: 8, background: "#DC2626", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                <Trash2 size={14} />Delete Account
              </button>
            </div>
          </div>
        )}

        {/* Help tab */}
        {activeTab === "help" && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 24 }}>Help & Support</h2>
            <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
              {[{ icon: "💬", label: "Live Chat", desc: "Chat with support" }, { icon: "📧", label: "Email Us", desc: "support@roomrent.np" }, { icon: "📞", label: "Call Us", desc: "+977 01-XXXXXXX" }].map(c => (
                <div key={c.label} style={{ flex: 1, background: "#fff", borderRadius: 14, padding: "20px", border: "1px solid #E4E4E7", textAlign: "center" as const, cursor: "pointer" }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{c.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 2 }}>{c.label}</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>{c.desc}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E4E4E7", overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid #F4F4F5" }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: 0 }}>Frequently Asked Questions</h3>
              </div>
              {faqs.map((faq, i) => (
                <div key={i} style={{ borderBottom: i < faqs.length - 1 ? "1px solid #F4F4F5" : "none" }}>
                  <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} style={{ width: "100%", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", border: "none", background: "none", cursor: "pointer", textAlign: "left" as const, fontSize: 13, fontWeight: 600, color: "#374151" }}>
                    {faq.q}<ChevronRight size={15} style={{ transform: expandedFaq === i ? "rotate(90deg)" : "none", transition: ".15s", color: "#6B7280" }} />
                  </button>
                  {expandedFaq === i && <div style={{ padding: "0 20px 14px", fontSize: 13, color: "#6B7280", lineHeight: 1.7 }}>{faq.a}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
