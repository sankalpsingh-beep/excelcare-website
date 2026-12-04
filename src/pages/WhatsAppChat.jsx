import { useEffect, useRef, useState } from "react";
import { Activity, ArrowLeft, Bot, Check, CircleHelp, Clock3, HeartPulse, MessageCircle, Phone, RotateCcw, Send, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import "./WhatsAppChat.css";

const API = (import.meta.env.VITE_WHATSAPP_API_BASE_URL || "/api/whatsapp").replace(/\/+$/, "");
const MENU = ["Book Appointment", "Our Specialities", "Hospital Services", "Diagnostics", "Home Services", "Second Opinion", "Location & Directions", "Talk to Reception"];
const SHORTCUTS = [
  { label: "Appointment", text: "Book Appointment", menu: "1", icon: Clock3 },
  { label: "Specialities", text: "Our Specialities", menu: "2", icon: CircleHelp },
  { label: "Diagnostics", text: "Diagnostics", menu: "4", icon: Activity },
  { label: "Reception", text: "Talk to Reception", menu: "8", icon: UserRound },
  { label: "Emergency", text: "I have chest pain", icon: HeartPulse },
  { label: "STOP", text: "STOP", icon: ShieldCheck },
];

function newSession() { return `CHAT-${crypto.randomUUID()}`; }
function timeLabel(date) { return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }

function renderMessageText(text) {
  const parts = text.split(/(https?:\/\/[^\s<>]+[\w\/#=&%-]|tel:\+?[1-9]\d{6,14})/g);
  return parts.map((part, index) => {
    if (!/^(https?:\/\/|tel:)/i.test(part)) return part;
    try {
      const url = new URL(part);
      if (!["http:", "https:", "tel:"].includes(url.protocol)) return part;
      return <a key={`${part}-${index}`} href={url.href} target="_blank" rel="noopener noreferrer">{part}</a>;
    } catch { return part; }
  });
}

export default function WhatsAppChat() {
  const [sessionId, setSessionId] = useState(newSession);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [state, setState] = useState("NEW");
  const [workflowContext, setWorkflowContext] = useState({});
  const [doctors, setDoctors] = useState([]);
  const [typing, setTyping] = useState(false);
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);
  useEffect(() => {
    fetch(`${API}/hospital/doctors`).then((r) => r.json()).then((result) => {
      if (result?.success && Array.isArray(result.data)) setDoctors(result.data);
    }).catch(() => setDoctors([]));
  }, []);

  async function sendMessage(value = input) {
    const text = value.trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);
    setMessages((current) => [...current, { role: "patient", text, time: new Date() }]);
    setTyping(true);
    try {
      const response = await fetch(`${API}/chat/process`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: text }),
      });
      if (!response.ok) throw new Error(`Backend returned ${response.status}`);
      const payload = await response.json();
      if (!payload?.success || !payload?.data?.state || typeof payload.data.reply !== "string") {
        throw new Error("Chat service returned an invalid workflow response");
      }
      const result = payload.data;
      setState(result.state.state);
      setWorkflowContext(result.state.context || {});
      window.setTimeout(() => {
        setMessages((current) => [...current, { role: "bot", text: result.reply, time: new Date() }]);
        setTyping(false);
        setBusy(false);
      }, 500);
    } catch {
      setMessages((current) => [...current, { role: "system", text: "Chat service is unavailable. Start the backend with npm run server, then try again.", time: new Date() }]);
      setTyping(false);
      setBusy(false);
    }
  }

  async function reset() {
    setBusy(true);
    try { await fetch(`${API}/chat/reset/${sessionId}`, { method: "POST" }); } catch { /* reset local view regardless */ }
    setSessionId(newSession());
    setMessages([]); setInput(""); setState("NEW"); setWorkflowContext({}); setTyping(false); setBusy(false);
  }

  const stateOptions = {
    SPECIALITIES: ["Orthopaedics", "Cardiology", "General Medicine", "Pulmonology", "General Surgery", "Sports Medicine", "Neuro & Spine Surgery", "Oncology", "Geriatrics", "Other"],
    SECOND_OPINION: ["Orthopaedics", "Cardiology", "General Medicine", "Pulmonology", "General Surgery", "Sports Medicine", "Neuro & Spine Surgery", "Oncology", "Geriatrics", "Other"],
    HOSPITAL_SERVICES: ["Emergency", "ICU & Critical Care", "Surgery", "Dialysis", "Other"],
    DIAGNOSTICS: ["Lab Tests", "Imaging & Scans", "Health Packages", "Home Sample Collection"],
    HOME_SERVICES: ["Home Sleep Study", "Home Sample Collection", "Other"],
    RECEPTION: ["Appointments", "Insurance", "Admissions", "Service Enquiries", "Other Questions"],
  };
  const associatedDoctors = doctors.filter((doctor) => workflowContext.doctorOptions?.includes(doctor.id));
  const quickReplies = state === "NEW" ? [{ label: "Hi", value: "Hi" }] : state === "CONSENT" ? ["YES", "NO"].map((value) => ({ label: value, value })) : state === "MAIN_MENU" ? MENU.map((label, i) => ({ label: `${i + 1}. ${label}`, value: String(i + 1) })) : state === "RECEPTION" ? ["Appointments", "Insurance", "Admissions", "Service Enquiries", "Other Questions", "BACK"].map((value) => ({ label: value, value })) : state === "CLOSED" ? [{ label: "Restart", value: "Hi" }] : state === "EMERGENCY" || state === "HANDED_OVER" ? [] : workflowContext.selectedDoctor ? [{ label: "8. Talk to Reception", value: "8" }, { label: "BACK", value: "BACK" }, { label: "MAIN MENU", value: "MAIN MENU" }] : associatedDoctors.length ? [...associatedDoctors.map((doctor) => ({ label: doctor.name, value: doctor.name })), { label: "8. Talk to Reception", value: "8" }, { label: "BACK", value: "BACK" }, { label: "MAIN MENU", value: "MAIN MENU" }] : [...(stateOptions[state] || []).map((value) => ({ label: value, value })), { label: "8. Talk to Reception", value: "8" }, { label: "BACK", value: "BACK" }, { label: "MAIN MENU", value: "MAIN MENU" }];

  return <main className="wa-preview">
    <header className="preview-topbar"><a className="preview-brand" href="/"><span className="brand-mark">E</span><span><strong>Excelcare</strong><small>Patient support automation</small></span></a><div className="preview-top-actions"><span className="preview-pill"><span className="preview-live-dot"/> LOCAL PREVIEW</span><button className="reset-top" onClick={reset}><RotateCcw size={16}/> Reset chat</button></div></header>
    <section className="preview-heading"><div><div className="preview-eyebrow"><Sparkles size={14}/> PATIENT JOURNEY PREVIEW</div><h1>WhatsApp patient support</h1><p>Explore the conversation flow in an isolated local preview.</p></div><div className="preview-disclaimer"><ShieldCheck size={18}/><span><strong>Preview mode</strong><small>No real messages or patient records</small></span></div></section>
    <div className="preview-grid">
      <section className="chat-card" aria-label="WhatsApp chat simulator">
        <div className="chat-header"><div className="hospital-avatar">E</div><div className="chat-contact"><strong>Excelcare Hospital</strong><span><i/> Patient support · Preview</span></div><div className="chat-head-icons"><Phone size={18}/><span>⋮</span></div></div>
        <div className="chat-scroll">
          <div className="secure-note"><ShieldCheck size={13}/> This is an isolated preview conversation</div>
          {messages.length === 0 && <div className="empty-chat"><div className="empty-chat-icon"><MessageCircle size={24}/></div><strong>Start a conversation</strong><span>Send a message to see the chatbot workflow in action.</span><button onClick={() => sendMessage("Hi")}>Say hello <span>→</span></button></div>}
          {messages.map((message, index) => <div key={`${index}-${message.time.getTime()}`} className={`message-row ${message.role}`}><div className={`message-bubble ${message.role}`}>
            {message.role === "bot" && <div className="bubble-sender"><Bot size={13}/> Excelcare Assistant</div>}
            <p>{renderMessageText(message.text)}</p><div className="bubble-meta"><time>{timeLabel(message.time)}</time>{message.role === "patient" && <Check size={14}/>}</div>
          </div></div>)}
          {typing && <div className="message-row bot"><div className="message-bubble bot typing-bubble"><span/><span/><span/></div></div>}
          <div ref={endRef}/>
        </div>
        {quickReplies.length > 0 && messages.length > 0 && <div className="quick-replies">{quickReplies.map((reply) => <button key={reply.value} disabled={busy} onClick={() => sendMessage(reply.value)}>{reply.label}</button>)}</div>}
        <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Type a message" aria-label="Type a message"/><button type="submit" disabled={busy || !input.trim()} aria-label="Send message"><Send size={18}/></button></form>
        <div className="chat-footer"><ShieldCheck size={13}/> Preview only · No message will be sent to WhatsApp</div>
      </section>
      <aside className="preview-sidebar">
        <section className="side-card shortcuts-card"><div className="side-card-title"><span className="title-icon"><Sparkles size={16}/></span><strong>Scenario shortcuts</strong></div><p>Jump straight into a workflow scenario.</p><div className="shortcut-list">{SHORTCUTS.map(({ label, text, menu, icon: Icon }) => <button key={label} onClick={() => state === "MAIN_MENU" && menu ? sendMessage(menu) : sendMessage(text)} disabled={busy}><Icon size={16}/><span>{label}</span><span className="shortcut-arrow">↗</span></button>)}</div></section>
        <button className="reset-session" onClick={reset} disabled={busy}><RotateCcw size={16}/> Reset preview session</button>
        <div className="privacy-note"><ShieldCheck size={15}/><span><strong>Privacy by design</strong>Messages use a temporary local session and are not stored in the patient database.</span></div>
      </aside>
    </div>
    <footer className="preview-bottom"><span>Excelcare Hospital · Patient support preview</span><span>Local session <span className="bottom-dot">•</span> {sessionId.slice(0, 12)}</span></footer>
  </main>;
}
