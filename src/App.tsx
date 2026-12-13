import { useEffect, useState } from "react";
import { api, API, RID, PID } from "./api";
export function App() {
  const [email, setEmail] = useState("test@showyourskill.app");
  const [pass, setPass] = useState("123456");
  const [token, setToken] = useState("");
  const [tab, setTab] = useState("feed");
  const [posts, setPosts] = useState<any[]>([]);
  const [muted, setMuted] = useState<Record<string, boolean>>({});
  const [bio, setBio] = useState("");
  const [opps, setOpps] = useState<any[]>([]);
  const [unis, setUnis] = useState<any[]>([]);
  const [log, setLog] = useState("Ready");
  const [sponsorForId, setSponsorForId] = useState<string | null>(null);
  const [spTitle, setSpTitle] = useState("Skill Showcase Sponsorship");
  const [spMessage, setSpMessage] = useState("");
  const [spType, setSpType] = useState("Financial");
  const [spAmount, setSpAmount] = useState("");
  const [spCurrency, setSpCurrency] = useState("USD");
  const [isDark, setIsDark] = useState(() => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(() => { if (!window.matchMedia) return; const mq = window.matchMedia("(prefers-color-scheme: dark)"); const fn = () => setIsDark(mq.matches); fn(); mq.addEventListener("change", fn); return () => mq.removeEventListener("change", fn); }, []);
  const show = (l: string, d: unknown) => setLog(l + ": " + (typeof d === "string" ? d : JSON.stringify(d, null, 2)));
  const login = async () => { try { const d: any = await api.login(email, pass); const t = d.access_token || d.token || ""; api.setToken(t); setToken(t); show("Login", d); } catch (e) { show("Login Err", String(e)); } };
  const loadPosts = async () => { try { const d: any = await api.getAllPosts(); const list = Array.isArray(d) ? d : (d && Array.isArray(d.data) ? d.data : []); setPosts(list); show("Posts (" + list.length + ")", d); } catch (e) { show("Posts Err", String(e)); } };
  async function ratePost(id: string, val: number) { if (!token) { show("Score Err", "Login first"); return; } const n = Number(val); try { const r = await fetch(API + "/scores/" + encodeURIComponent(id), { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify({ score_value: n, scoreValue: n, score: n }) }); const txt = await r.text(); show("Score " + n + " [" + r.status + "]", txt); } catch (e) { show("Score Err", String(e)); } }
  async function submitSponsor(targetId: unknown) {
    if (!token) { show("Sponsor Err", "Login first"); return; }
    const raw = typeof targetId === "string" && targetId.trim() ? targetId.trim() : (typeof RID === "string" ? RID.trim() : "");
    const rid = String(raw || "").trim();
    if (!rid) { show("Sponsor Err", "Missing recipient_user_id"); return; }
    if (!spTitle.trim()) { show("Sponsor Err", "Title is required"); return; }
    const amt = spAmount.trim() ? Number(spAmount) : undefined;
    const payload: Record<string, unknown> = { title: spTitle.trim(), recipient_user_id: rid, recipientUserId: rid, message: spMessage.trim(), sponsorship_type: spType, currency_code: (spCurrency || "USD").trim().toUpperCase() };
    if (amt !== undefined && !Number.isNaN(amt)) payload.amount = amt;
    try {
      const r = await fetch(API + "/sponsorships", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify(payload) });
      const txt = await r.text();
      show("Sponsor [" + r.status + "]", txt);
      if (r.ok) { setSponsorForId(null); setSpMessage(""); setSpAmount(""); }
    } catch (e) { show("Sponsor Err", String(e)); }
  }
  const saveBio = async () => { try { const r = await api.updateMyProfile({ bio }); show("Profile", r); } catch (e) { show("Profile Err", String(e)); } };
  const loadOpps = async () => { try { const r = await fetch(API + "/opportunities"); const d = await r.json(); setOpps(Array.isArray(d) ? d : []); show("Opps", d); } catch (e) { show("Opps Err", String(e)); } };
  const loadUnis = async () => { try { const r = await api.getUniversities(); setUnis(Array.isArray(r) ? r : []); show("Unis", r); } catch (e) { show("Unis Err", String(e)); } };
  useEffect(() => { loadPosts(); }, []);
  const bg = isDark ? "#0B0F19" : "#FFFFFF";
  const cardBg = isDark ? "#111827" : "#F8FAFC";
  const fg = isDark ? "#F9FAFB" : "#0F172A";
  const mutedFg = isDark ? "#9CA3AF" : "#475569";
  const borderCol = isDark ? "#1F2937" : "#E2E8F0";
  const gold = "#FBBF24";
  const goldText = "#111827";
  return (
    <div style={{ minHeight: "100vh", background: bg, color: fg, fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: 940, margin: "0 auto", padding: 16 }}>
        <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, borderBottom: "1px solid " + borderCol, paddingBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, borderRadius: 8, background: gold, color: goldText, fontWeight: 800 }}>S★</span><h1 style={{ margin: 0, fontSize: 22 }}>Show Your Skill</h1></div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><input value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: 6, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /><input type="password" value={pass} onChange={(e) => setPass(e.target.value)} style={{ padding: 6, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /><button onClick={login} style={{ padding: "6px 12px", borderRadius: 6, border: "none", background: gold, color: goldText, fontWeight: 700, cursor: "pointer" }}>{token ? "Token active" : "Login"}</button></div>
        </header>
        <nav style={{ display: "flex", gap: 8, margin: "12px 0", flexWrap: "wrap" }}>{["feed", "skills", "opportunities", "universities"].map((t) => <button key={t} onClick={() => { setTab(t); if (t === "opportunities") loadOpps(); if (t === "universities") loadUnis(); }} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid " + borderCol, background: tab === t ? gold : cardBg, color: tab === t ? goldText : fg, fontWeight: tab === t ? 700 : 500, cursor: "pointer" }}>{t.toUpperCase()}</button>)}<button onClick={loadPosts} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg, cursor: "pointer" }}>Refresh Posts</button><button onClick={saveBio} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg, cursor: "pointer" }}>Save Bio</button></nav>
        <div style={{ marginBottom: 14 }}><input value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Update bio..." style={{ width: "100%", maxWidth: 460, padding: 8, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /></div>
        {(tab === "feed" || tab === "skills") && (<main style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>{posts.map((p, i) => { const pid = p.post_id || p.id || PID; const raw = p.media_url || ""; const src = raw.startsWith("http") ? raw : (raw.startsWith("/") ? API + raw : (raw ? API + "/" + raw : "")); const isMut = !!muted[pid]; const rawOwner = p.user_id || (p.user && (p.user.user_id || p.user.id)) || p.author_id || RID || ""; const ownerId = typeof rawOwner === "string" ? rawOwner : String(rawOwner || ""); return (<article key={pid + "-" + i} style={{ width: "100%", maxWidth: 500, background: cardBg, border: "1px solid " + borderCol, borderRadius: 12, overflow: "hidden" }}><div style={{ padding: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}><strong>@{p.user && p.user.username ? p.user.username : "creator"}</strong><button onClick={() => setMuted((prev) => ({ ...prev, [pid]: !isMut }))} style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid " + borderCol, background: bg, color: fg, cursor: "pointer" }}>{isMut ? "Unmute" : "Mute"}</button></div><div style={{ background: "#000" }}>{src ? <video src={src} controls loop muted={isMut} playsInline preload="metadata" style={{ width: "100%", maxHeight: 500, display: "block" }} /> : <div style={{ color: "#fff", padding: 30, textAlign: "center" }}>No media</div>}</div><div style={{ padding: 12 }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}><button onClick={() => { setSponsorForId(sponsorForId === pid ? null : pid); if (!spTitle.trim()) setSpTitle("Skill Showcase Sponsorship"); }} style={{ padding: "6px 12px", borderRadius: 6, border: "none", background: gold, color: goldText, fontWeight: 700, cursor: "pointer" }}>Sponsor</button><div style={{ display: "flex", gap: 4 }}>{[1, 2, 3, 4, 5].map((n) => <button key={n} onClick={() => ratePost(pid, n)} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid " + borderCol, background: bg, color: fg, cursor: "pointer" }}>{n}★</button>)}</div></div>{p.caption && <p style={{ margin: "8px 0 4px" }}>{p.caption}</p>}{sponsorForId === pid && (<div style={{ marginTop: 10, padding: 10, borderRadius: 8, border: "1px solid " + borderCol, background: bg, display: "flex", flexDirection: "column", gap: 8 }}><input value={spTitle} onChange={(e) => setSpTitle(e.target.value)} placeholder="Sponsorship title" style={{ padding: 6, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><select value={spType} onChange={(e) => setSpType(e.target.value)} style={{ padding: 6, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }}><option value="Financial">Financial</option><option value="Equipment">Equipment</option><option value="Mentorship">Mentorship</option></select><input value={spAmount} onChange={(e) => setSpAmount(e.target.value)} placeholder="Amount (optional)" type="number" style={{ width: 130, padding: 6, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /><input value={spCurrency} onChange={(e) => setSpCurrency(e.target.value)} placeholder="USD" style={{ width: 75, padding: 6, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /></div><textarea value={spMessage} onChange={(e) => setSpMessage(e.target.value)} placeholder="Message to creator..." rows={2} style={{ padding: 6, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /><div style={{ display: "flex", gap: 8 }}><button onClick={() => submitSponsor(ownerId)} style={{ padding: "6px 12px", borderRadius: 6, border: "none", background: gold, color: goldText, fontWeight: 700, cursor: "pointer" }}>Send Sponsorship</button><button onClick={() => setSponsorForId(null)} style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg, cursor: "pointer" }}>Cancel</button></div></div>)}<small style={{ color: mutedFg }}>ID: {pid}</small></div></article>); })}</main>)}
        {tab === "opportunities" && (<section><h2>Opportunities</h2>{opps.map((o, i) => <div key={(o.opportunity_id || o.id || i) + "-o"} style={{ borderTop: "1px solid " + borderCol, padding: 10 }}><strong>{o.title || "Opportunity"}</strong> - {o.location || ""}<div>{o.description || ""}</div></div>)}</section>)}
        {tab === "universities" && (<section><h2>Universities</h2>{unis.map((u, i) => <div key={(u.university_id || u.id || i) + "-u"} style={{ borderTop: "1px solid " + borderCol, padding: 10 }}><strong>{u.name || "University"}</strong><div style={{ color: mutedFg }}>{[u.city, u.country].filter(Boolean).join(", ")}</div></div>)}</section>)}
        <pre style={{ marginTop: 18, padding: 12, background: "#111827", color: "#F9FAFB", borderRadius: 8, maxHeight: 220, overflow: "auto", fontSize: 12 }}>{log}</pre>
      </div>
    </div>
  );
}
export default App;
