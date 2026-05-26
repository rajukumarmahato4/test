import { useState } from "react";
import { Link } from "react-router";
import { Search, CheckCircle, MessageSquare, Home, Star, Shield, ChevronRight } from "lucide-react";

const renterSteps = [
  { icon: <Search size={24} color="#A78BFA" />, n: "01", title: "Search & Filter", desc: "Browse hundreds of listings using powerful filters — price, area, room type, amenities, and more. Save your searches for instant updates." },
  { icon: <CheckCircle size={24} color="#A78BFA" />, n: "02", title: "Verify & Shortlist", desc: "Every listing shows a Verified badge when the landlord has submitted ID and our team has inspected the property. Shortlist up to 3 rooms to compare side-by-side." },
  { icon: <MessageSquare size={24} color="#A78BFA" />, n: "03", title: "Contact & Move In", desc: "Chat directly through our secure in-app messaging. Book a viewing, negotiate the price, and move in — all without sharing your phone number." },
];

const landlordSteps = [
  { icon: <Home size={24} color="#7C3AED" />, n: "01", title: "Post Your Room", desc: "Create a listing in under 5 minutes. Add real photos, set your price, and describe your amenities. Posting is completely free." },
  { icon: <Shield size={24} color="#7C3AED" />, n: "02", title: "Get Verified", desc: "Submit a government ID and let our team visit your property. Once verified, your listing gets a badge that boosts trust and inquiries by 3x." },
  { icon: <Star size={24} color="#7C3AED" />, n: "03", title: "Receive & Review", desc: "Manage all inquiries in one inbox. Accept viewing requests, chat with potential tenants, and collect verified reviews once they move in." },
];

const accordionItems = [
  { title: "How does verification work?", body: "We require landlords to submit a government-issued ID (citizenship certificate or passport). Our team then schedules a brief property walkthrough — either in person or via video call — to confirm that the listing photos match the actual property." },
  { title: "Is my personal data safe?", body: "Yes. All messages go through our encrypted in-app system. We never share your phone number or email with landlords or renters. You control what information is visible on your profile." },
  { title: "What happens if a listing is fraudulent?", body: "Use the Report button on any listing. Our team investigates within 24 hours and will remove fraudulent listings immediately. Repeat offenders are permanently banned." },
];

const faqs = [
  { q: "Is RoomRent Nepal free to use?", a: "Completely free for renters. Landlords can list for free too — we never charge brokerage or listing fees." },
  { q: "Which cities are covered?", a: "We currently cover Kathmandu, Lalitpur (Patan), and Bhaktapur. More cities coming soon." },
  { q: "Can I list a room in a joint family home?", a: "Yes. Many of our most popular listings are rooms within family homes, often with meals included." },
  { q: "How do I pay rent?", a: "Rent is paid directly to your landlord — we don't handle payments. You can use cash, bank transfer, or eSewa as agreed." },
  { q: "Can I negotiate the listed price?", a: "Many landlords mark their listings as Negotiable. You can always discuss pricing in the in-app chat." },
  { q: "How long does verification take?", a: "Landlord verification typically takes 24–48 hours after all documents are submitted." },
  { q: "What if a landlord doesn't respond?", a: "We show each landlord's average response time. If they haven't responded in 48 hours, try sending a follow-up message or browse other listings." },
  { q: "Do you have a mobile app?", a: "A mobile app for iOS and Android is coming in early 2026. For now, our website is fully responsive and works great on mobile browsers." },
];

export default function HowItWorksPage() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAFAFA" }}>
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #1E1065 0%, #2E1065 50%, #3730A3 100%)", padding: "72px 32px", textAlign: "center" as const }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#A78BFA", letterSpacing: 2, textTransform: "uppercase" as const, marginBottom: 12 }}>HOW IT WORKS</div>
          <h1 style={{ fontSize: 40, fontWeight: 800, color: "#fff", marginBottom: 16, lineHeight: 1.2 }}>Renting in Nepal, reinvented</h1>
          <p style={{ fontSize: 16, color: "#C4B5FD", lineHeight: 1.7 }}>No middlemen, no hidden fees, no fake listings. Just a simple, safe, and transparent way to find or list rooms in Kathmandu Valley.</p>
        </div>
      </div>

      {/* For Renters */}
      <section style={{ padding: "72px 32px", background: "#fff" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center" as const, marginBottom: 48 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#F5F3FF", border: "1px solid #DDD6FE", borderRadius: 99, padding: "4px 14px", marginBottom: 12 }}>
              <Search size={13} color="#7C3AED" /><span style={{ fontSize: 12, fontWeight: 600, color: "#7C3AED" }}>For Renters</span>
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#111827", margin: 0 }}>Find your perfect room in 3 steps</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, position: "relative" as const }}>
            <div style={{ position: "absolute" as const, top: 36, left: "17%", right: "17%", borderTop: "2px dashed #DDD6FE", zIndex: 0 }} />
            {renterSteps.map((step, i) => (
              <div key={i} style={{ textAlign: "center" as const, position: "relative" as const, zIndex: 1 }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#F5F3FF", border: "2px solid #DDD6FE", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", boxShadow: "0 4px 12px rgba(124,58,237,0.1)" }}>{step.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#A78BFA", marginBottom: 8, letterSpacing: 1 }}>STEP {step.n}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 10 }}>{step.title}</h3>
                <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" as const, marginTop: 40 }}>
            <Link to="/browse" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", background: "#7C3AED", color: "#fff", padding: "12px 28px", borderRadius: 12, fontSize: 14, fontWeight: 700 }}>
              Start Browsing <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* For Landlords */}
      <section style={{ padding: "72px 32px", background: "#F5F3FF" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center" as const, marginBottom: 48 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#fff", border: "1px solid #DDD6FE", borderRadius: 99, padding: "4px 14px", marginBottom: 12 }}>
              <Home size={13} color="#7C3AED" /><span style={{ fontSize: 12, fontWeight: 600, color: "#7C3AED" }}>For Landlords</span>
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#111827", margin: 0 }}>List your property in minutes</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
            {landlordSteps.map((step, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "28px 24px", border: "1px solid #DDD6FE", textAlign: "center" as const }}>
                <div style={{ width: 60, height: 60, borderRadius: 16, background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>{step.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#7C3AED", marginBottom: 8, letterSpacing: 1 }}>STEP {step.n}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 10 }}>{step.title}</h3>
                <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" as const, marginTop: 40 }}>
            <Link to="/post" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", background: "#4C1D95", color: "#fff", padding: "12px 28px", borderRadius: 12, fontSize: 14, fontWeight: 700 }}>
              Post a Room Free <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section style={{ padding: "72px 32px", background: "#fff" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center" as const, marginBottom: 36 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#111827", marginBottom: 8 }}>Trust & Safety</h2>
            <p style={{ fontSize: 14, color: "#6B7280" }}>Your security is our top priority.</p>
          </div>
          {accordionItems.map((item, i) => (
            <div key={i} style={{ border: "1px solid #E4E4E7", borderRadius: 12, marginBottom: 10, overflow: "hidden" }}>
              <button onClick={() => setExpanded(expanded === i ? null : i)} style={{ width: "100%", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", border: "none", background: expanded === i ? "#F5F3FF" : "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600, color: "#374151", textAlign: "left" as const }}>
                {item.title}
                <ChevronRight size={16} color="#6B7280" style={{ transform: expanded === i ? "rotate(90deg)" : "none", transition: ".15s" }} />
              </button>
              {expanded === i && <div style={{ padding: "0 20px 16px", fontSize: 13, color: "#6B7280", lineHeight: 1.8, background: "#F5F3FF" }}>{item.body}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Stats band */}
      <section style={{ background: "#4C1D95", padding: "48px 32px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, textAlign: "center" as const }}>
          {[
            { n: "2,400+", label: "Verified Listings" },
            { n: "8,500+", label: "Happy Renters" },
            { n: "95%", label: "No-Fraud Rate" },
            { n: "< 2 hrs", label: "Avg. Response" },
          ].map(stat => (
            <div key={stat.label}>
              <div style={{ fontSize: 36, fontWeight: 800, color: "#fff", marginBottom: 6 }}>{stat.n}</div>
              <div style={{ fontSize: 13, color: "#C4B5FD" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "72px 32px", background: "#FAFAFA" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center" as const, marginBottom: 40 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#111827" }}>Frequently Asked Questions</h2>
          </div>
          {faqs.map((faq, i) => (
            <div key={i} style={{ border: "1px solid #E4E4E7", borderRadius: 12, marginBottom: 8, overflow: "hidden", background: "#fff" }}>
              <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} style={{ width: "100%", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", border: "none", background: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, color: "#374151", textAlign: "left" as const }}>
                {faq.q}
                <ChevronRight size={14} color="#6B7280" style={{ transform: expandedFaq === i ? "rotate(90deg)" : "none", transition: ".15s" }} />
              </button>
              {expandedFaq === i && <div style={{ padding: "0 20px 14px", fontSize: 13, color: "#6B7280", lineHeight: 1.7 }}>{faq.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#7C3AED", padding: "64px 32px", textAlign: "center" as const }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#fff", marginBottom: 12 }}>Ready to find your room?</h2>
          <p style={{ fontSize: 14, color: "#DDD6FE", marginBottom: 28 }}>Join thousands of renters who found their home through RoomRent Nepal.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <Link to="/browse" style={{ textDecoration: "none", background: "#fff", color: "#4C1D95", padding: "12px 24px", borderRadius: 12, fontSize: 14, fontWeight: 700 }}>Browse Rooms</Link>
            <Link to="/register" style={{ textDecoration: "none", background: "rgba(255,255,255,0.15)", color: "#fff", padding: "12px 24px", borderRadius: 12, fontSize: 14, fontWeight: 700, border: "1px solid rgba(255,255,255,0.3)" }}>Create Account</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
