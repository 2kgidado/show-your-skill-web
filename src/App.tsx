import { OpportunitiesHub } from './components/OpportunitiesHub';
import type { HubCategoryKey } from './components/OpportunitiesHub';
import { useEffect, useState } from "react";
import { api, API, RID, PID } from "./api";
export function App() {
  const [email, setEmail] = useState("test@showyourskill.app");
  const [pass, setPass] = useState("123456");
  const [token, setToken] = useState(function(){return localStorage.getItem("sys_token")||"";});
  const [tab, setTab] = useState("feed");
  const [selectedHubCategory, setSelectedHubCategory] = useState<HubCategoryKey | null>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [muted, setMuted] = useState<Record<string, boolean>>({}); const [starred, setStarred] = useState<Record<string, boolean>>({}); const [showLog, setShowLog] = useState(false);
  const [bio, setBio] = useState("");
  const [opps, setOpps] = useState<any[]>([]);
  const [applyForId, setApplyForId] = useState<string | null>(null);
  const [coverMessage, setCoverMessage] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [unis, setUnis] = useState<any[]>([]); const [skills, setSkills] = useState<any[]>([]);
  async function loadSkills(){try{const r=await fetch(API+"/skills");const d=await r.json();const arr=Array.isArray(d)?d:(d&&Array.isArray(d.items)?d.items:(d&&Array.isArray(d.data)?d.data:[]));setSkills(arr);show("Skills ["+r.status+"]",d);}catch(e){show("Skills Err",String(e));}}
  const [log, setLog] = useState("Ready");
  const [sponsorForId, setSponsorForId] = useState<string | null>(null);
  const [spTitle, setSpTitle] = useState("Skill Showcase Sponsorship");
  const [spMessage, setSpMessage] = useState("");
  const [spType, setSpType] = useState("Financial");
  const [spAmount, setSpAmount] = useState("");
  const [spCurrency, setSpCurrency] = useState("USD");
  const [isDark, setIsDark] = useState(() => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  /* sys_token_mount_sync */ useEffect(function(){var t=localStorage.getItem("sys_token")||"";if(t){setToken(t);api.setToken(t);}},[]); useEffect(() => { if (!window.matchMedia) return; const mq = window.matchMedia("(prefers-color-scheme: dark)"); const fn = () => setIsDark(mq.matches); fn(); mq.addEventListener("change", fn); return () => mq.removeEventListener("change", fn); }, []);
  const show = (l: string, d: unknown) => setLog(l + ": " + (typeof d === "string" ? d : JSON.stringify(d, null, 2)));
  const login = async () => { try { const d: any = await api.login(email, pass); const t = d.access_token || d.token || ""; localStorage.setItem("sys_token",t); api.setToken(t); setToken(t); show("Login", d); } catch (e) { show("Login Err", String(e)); } };
  const loadPosts = async () => { try { const d: any = await api.getAllPosts(); const list = Array.isArray(d) ? d : (d && Array.isArray(d.items) ? d.items : (d && Array.isArray(d.data) ? d.data : [])); setPosts(list); show("Posts (" + list.length + ")", d); } catch (e) { show("Posts Err", String(e)); } };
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
  const saveBio = async () => { try { const r = await fetch(API + "/users/profile", { method: "PATCH", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify({ bio }) }); const txt = await r.text(); show("Profile [" + r.status + "]", txt); } catch (e) { show("Profile Err", String(e)); } };
  const submitApplication = async (oppId: string) => { if (!token) { show("Apply Err", "Login first"); return; } if (!oppId) { show("Apply Err", "Missing opportunity id"); return; } try { const payload: { cover_message?: string; portfolio_url?: string; resume_url?: string } = {}; if (coverMessage.trim()) payload.cover_message = coverMessage.trim(); if (portfolioUrl.trim()) payload.portfolio_url = portfolioUrl.trim(); if (resumeUrl.trim()) payload.resume_url = resumeUrl.trim(); const r = await fetch(API + "/opportunities/" + encodeURIComponent(oppId) + "/apply", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify(payload) }); const txt = await r.text(); show("Apply [" + r.status + "]", txt); setApplyForId(null); setCoverMessage(""); setPortfolioUrl(""); setResumeUrl(""); } catch (e) { show("Apply Err", String(e)); } };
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
  const filteredOpps = selectedHubCategory
    ? opps.filter((o) => {
        const rawCat = String(o.category_key || o.category_slug || o.category || o.opportunity_type || "").toLowerCase();
        if (!rawCat) return true;
        return rawCat.includes(String(selectedHubCategory).toLowerCase());
      })
    : opps;
  const visibleOpps = filteredOpps.length > 0 ? filteredOpps : opps;
  return (
    <div style={{ minHeight: "100vh", background: bg, color: fg, fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: 940, margin: "0 auto", padding: 16 }}>
        <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, borderBottom: "1px solid " + borderCol, paddingBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, borderRadius: 8, background: gold, color: goldText, fontWeight: 800 }}>S★</span><h1 style={{ margin: 0, fontSize: 22 }}>Show Your Skill</h1></div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><input value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: 6, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /><input type="password" value={pass} onChange={(e) => setPass(e.target.value)} style={{ padding: 6, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /><button onClick={login} style={{ padding: "6px 12px", borderRadius: 6, border: "none", background: gold, color: goldText, fontWeight: 700, cursor: "pointer" }}>{token ? "Token active" : "Login"}</button></div>
        </header>
        <nav style={{ display: "flex", gap: 8, margin: "12px 0", flexWrap: "wrap" }}>{["feed", "skills", "opportunities", "universities"].map((t) => <button key={t} onClick={() => { setTab(t); if (t === "opportunities") { setSelectedHubCategory(null); setApplyForId(null); loadOpps(); } if (t === "universities") loadUnis(); }} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid " + borderCol, background: tab === t ? gold : cardBg, color: tab === t ? goldText : fg, fontWeight: tab === t ? 700 : 500, cursor: "pointer" }}>{t.toUpperCase()}</button>)}<button onClick={loadPosts} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg, cursor: "pointer" }}>Refresh Posts</button><button onClick={saveBio} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg, cursor: "pointer" }}>Save Bio</button></nav>
        <div style={{ marginBottom: 14 }}><input value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Update bio..." style={{ width: "100%", maxWidth: 460, padding: 8, borderRadius: 6, border: "1px solid " + borderCol, background: cardBg, color: fg }} /></div>
        {tab === "feed" && (<main style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>{posts.map((p, i) => { const pid = p.post_id || p.id || PID; const raw = p.media_url || ""; const src = raw.startsWith("http") ? raw : (raw.startsWith("/") ? API + raw : (raw ? API + "/" + raw : "")); const isMut = !!muted[pid]; const rawOwner = p.user_id || (p.user && (p.user.user_id || p.user.id)) || p.author_id || RID || ""; const ownerId = typeof rawOwner === "string" ? rawOwner : String(rawOwner || ""); return (<article key={pid + "-" + i} style={{ width: "100%", maxWidth: 500, background: cardBg, border: "1px solid " + borderCol, borderRadius: 12, overflow: "hidden" }}><div style={{ padding: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}><strong>@{p.user && p.user.username ? p.user.username : "creator"}</strong><button onClick={() => setMuted((prev) => ({ ...prev, [pid]: !isMut }))} style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid " + borderCol, background: bg, color: fg, cursor: "pointer" }}>{isMut ? "Unmute" : "Mute"}</button></div><div style={{ background: "#000" }}>{src ? <video src={src} controls loop muted={isMut} playsInline preload="metadata" style={{ width: "100%", maxHeight: 500, display: "block" }} /> : <div style={{ color: "#fff", padding: 30, textAlign: "center" }}>No media</div>}</div><div style={{ padding: 12 }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}><button type="button" onClick={() => setStarred(prev => ({ ...prev, [pid]: !prev[pid] }))} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid " + borderCol, background: starred[pid] ? gold : bg, color: starred[pid] ? goldText : fg, fontWeight: 700, cursor: "pointer" }}>{starred[pid] ? "★ Starred" : "☆ Star"}</button><button onClick={() => { setSponsorForId(sponsorForId === pid ? null : pid); if (!spTitle.trim()) setSpTitle("Skill Showcase Sponsorship"); }} style={{ padding: "6px 12px", borderRadius: 6, border: "none", background: gold
