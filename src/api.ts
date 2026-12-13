export const API = (import.meta as any).env?.VITE_API_URL || "http://localhost:3000";
export const RID = "";
export const PID = "";
let authToken = "";
export const api = {
  setToken(t: string) { authToken = t; },
  async login(email: string, password: string) { const r = await fetch(API + "/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) }); return r.json(); },
  async getAllPosts() { const r = await fetch(API + "/posts"); return r.json(); },
  async updateMyProfile(body: Record<string, unknown>) { const r = await fetch(API + "/users/profile", { method: "PATCH", headers: { "Content-Type": "application/json", ...(authToken ? { Authorization: "Bearer " + authToken } : {}) }, body: JSON.stringify(body) }); return r.json(); },
  async getUniversities() { const r = await fetch(API + "/universities"); return r.json(); }
};
