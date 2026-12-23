let authToken = typeof localStorage !== "undefined" ? (localStorage.getItem("sys_token") || "") : "";
export const API = import.meta.env.DEV ? "/sys-api" : "https://show-your-skill-backend.onrender.com";
export const RID = "";
export const PID = "";
export const api = {
  setToken(t: string) { authToken = t || ""; if (typeof localStorage !== "undefined") { if (authToken) localStorage.setItem("sys_token", authToken); else localStorage.removeItem("sys_token"); } },
  getToken() { return authToken; },
  async login(email: string, password: string) { const r = await fetch(API + "/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) }); return r.json(); },
  async getAllPosts() { const r = await fetch(API + "/posts"); return r.json(); },
  async getUniversities() { const r = await fetch(API + "/universities"); return r.json(); },
  async applyOpportunity(id: string, payload: { cover_message?: string; portfolio_url?: string; resume_url?: string }) { const headers: Record<string, string> = { "Content-Type": "application/json" }; if (authToken) headers.Authorization = "Bearer " + authToken; const r = await fetch(API + "/opportunities/" + encodeURIComponent(id) + "/apply", { method: "POST", headers, body: JSON.stringify(payload) }); return r.json(); }
};
