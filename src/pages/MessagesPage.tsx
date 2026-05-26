import { useState } from "react";
import { Link } from "react-router";
import { Search, Send, CheckCircle, MapPin } from "lucide-react";
import { conversations, landlords, rooms } from "../data/mockData";
import { useAuth } from "./Root";

const templates = ["Is this still available?", "Can I visit this weekend?", "What's included in the rent?", "Is price negotiable?"];

export default function MessagesPage() {
  const { isLoggedIn } = useAuth();
  const [activeId, setActiveId] = useState(1);
  const [input, setInput] = useState("");
  const [localMessages, setLocalMessages] = useState(conversations);

  if (!isLoggedIn) {
    return (
      <div style={{ textAlign: "center" as const, padding: "80px 20px" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", marginBottom: 8 }}>Sign in to view messages</h2>
        <Link to="/login" style={{ display: "inline-block", background: "#7C3AED", color: "#fff", textDecoration: "none", padding: "10px 28px", borderRadius: 10, fontSize: 14, fontWeight: 600 }}>Sign In</Link>
      </div>
    );
  }

  const activeConv = localMessages.find(c => c.id === activeId)!;
  const activeLandlord = landlords.find(l => l.id === activeConv?.landlordId);
  const activeRoom = rooms.find(r => r.id === activeConv?.roomId);

  const sendMessage = () => {
    if (!input.trim()) return;
    setLocalMessages(prev => prev.map(c => c.id === activeId ? {
      ...c,
      messages: [...c.messages, { id: c.messages.length + 1, text: input, sent: true, time: "Just now" }],
      lastMessage: input,
      lastTime: "Just now",
      unread: 0,
    } : c));
    setInput("");
  };

  return (
    <div style={{ display: "flex", height: "calc(100vh - 64px)", overflow: "hidden", background: "#FAFAFA" }}>
      {/* Left: Conversation list */}
      <div style={{ width: 300, background: "#fff", borderRight: "1px solid #E4E4E7", display: "flex", flexDirection: "column" as const }}>
        <div style={{ padding: "16px", borderBottom: "1px solid #E4E4E7" }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: "0 0 10px" }}>Messages</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#F4F4F5", borderRadius: 10, padding: "7px 12px" }}>
            <Search size={13} color="#6B7280" />
            <input placeholder="Search conversations..." style={{ border: "none", background: "transparent", outline: "none", fontSize: 12, color: "#374151", flex: 1 }} />
          </div>
        </div>
        <div style={{ overflowY: "auto" as const, flex: 1 }}>
          {localMessages.map(conv => {
            const landlord = landlords.find(l => l.id === conv.landlordId);
            const room = rooms.find(r => r.id === conv.roomId);
            const isActive = conv.id === activeId;
            return (
              <div key={conv.id} onClick={() => setActiveId(conv.id)} style={{ padding: "14px 16px", cursor: "pointer", background: isActive ? "#F5F3FF" : "#fff", borderBottom: "1px solid #F4F4F5", borderLeft: `3px solid ${isActive ? "#7C3AED" : "transparent"}` }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#4C1D95", flexShrink: 0 }}>{landlord?.initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{landlord?.name}</span>
                      <span style={{ fontSize: 10, color: "#6B7280" }}>{conv.lastTime}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{room?.title}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 11, color: "#9CA3AF", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const, maxWidth: 160 }}>{conv.lastMessage}</span>
                      {conv.unread > 0 && <span style={{ background: "#7C3AED", color: "#fff", borderRadius: 99, fontSize: 9, fontWeight: 700, padding: "1px 6px", flexShrink: 0 }}>{conv.unread}</span>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Chat */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" as const }}>
        {/* Header */}
        <div style={{ background: "#fff", borderBottom: "1px solid #E4E4E7", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#4C1D95" }}>{activeLandlord?.initials}</div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{activeLandlord?.name}</span>
                {activeLandlord?.verified && <CheckCircle size={13} color="#059669" />}
              </div>
              <div style={{ fontSize: 11, color: "#059669", fontWeight: 500 }}>Usually responds in {activeLandlord?.responseTime}</div>
            </div>
          </div>
          {activeRoom && (
            <Link to={`/listing/${activeRoom.id}`} style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8, background: "#F5F3FF", border: "1px solid #DDD6FE", borderRadius: 10, padding: "8px 12px" }}>
              <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #4C1D95, #7C3AED)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🏠</div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#4C1D95" }}>{activeRoom.title}</div>
                <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 2 }}><MapPin size={9} />{activeRoom.area}</div>
              </div>
            </Link>
          )}
        </div>

        {/* Response rate banner */}
        <div style={{ background: "#FFFBEB", borderBottom: "1px solid #FEF3C7", padding: "8px 20px", fontSize: 12, color: "#92400E", display: "flex", alignItems: "center", gap: 6 }}>
          <span>⚡</span> {activeLandlord?.name} has a {activeLandlord?.responseRate}% response rate. Messages are usually answered within {activeLandlord?.responseTime}.
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto" as const, padding: "20px", display: "flex", flexDirection: "column" as const, gap: 12 }}>
          {activeConv?.messages.map(msg => (
            <div key={msg.id} style={{ display: "flex", justifyContent: msg.sent ? "flex-end" : "flex-start" }}>
              {!msg.sent && (
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#4C1D95", marginRight: 8, flexShrink: 0, alignSelf: "flex-end" }}>{activeLandlord?.initials}</div>
              )}
              <div style={{ maxWidth: "65%" }}>
                <div style={{ background: msg.sent ? "#7C3AED" : "#fff", color: msg.sent ? "#fff" : "#374151", padding: "10px 14px", borderRadius: msg.sent ? "18px 18px 4px 18px" : "18px 18px 18px 4px", fontSize: 13, lineHeight: 1.5, border: msg.sent ? "none" : "1px solid #E4E4E7", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                  {msg.text}
                </div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 3, textAlign: msg.sent ? "right" : "left" as const }}>{msg.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Template chips */}
        <div style={{ padding: "8px 20px 0", display: "flex", gap: 6, overflowX: "auto" as const }}>
          {templates.map(t => (
            <button key={t} onClick={() => setInput(t)} style={{ whiteSpace: "nowrap" as const, padding: "4px 12px", border: "1px solid #DDD6FE", borderRadius: 99, background: "#F5F3FF", color: "#5B21B6", fontSize: 11, cursor: "pointer" }}>{t}</button>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: "12px 20px 16px", background: "#fff", borderTop: "1px solid #E4E4E7", display: "flex", gap: 10, alignItems: "flex-end" }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Type a message..."
            rows={1}
            style={{ flex: 1, border: "1px solid #E4E4E7", borderRadius: 12, padding: "10px 14px", fontSize: 13, resize: "none" as const, outline: "none", fontFamily: "inherit", maxHeight: 100 }}
          />
          <button onClick={sendMessage} style={{ width: 40, height: 40, background: "#7C3AED", border: "none", borderRadius: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Send size={16} color="#fff" />
          </button>
        </div>
      </div>
    </div>
  );
}
