export interface AuthCredentials {
  email: string;
  password: string;
  username?: string;
  full_name?: string;
}
export class ShowYourSkillApi {
  private baseUrl: string;
  private token: string | null = null;
  constructor(baseUrl = "http://localhost:3000", initialToken: string | null = null) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
    this.token = initialToken;
  }
  setToken(token: string | null) { this.token = token; }
  getToken(): string | null { return this.token; }
  private async request<T>(method: string, routePath: string, body?: unknown, requiresAuth = false): Promise<T> {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (requiresAuth && !this.token) { throw new Error("AUTH_REQUIRED: Missing access_token"); }
    if (this.token) { headers["Authorization"] = `Bearer ` + this.token; }
    const res = await fetch(`${this.baseUrl}${routePath}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    let data: unknown = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    if (!res.ok) {
      const msg = typeof data === "object" && data !== null && "message" in data ? String((data as { message: unknown }).message) : `HTTP_${res.status}`;
      throw new Error(`${res.status}: ${msg}`);
    }
    return data as T;
  }
  signup(payload: AuthCredentials) { return this.request<unknown>("POST", "/auth/signup", payload, false); }
  async login(email: string, password: string): Promise<string> {
    const res = await this.request<{ access_token?: string }>("POST", "/auth/login", { email, password }, false);
    if (!res?.access_token) throw new Error("LOGIN_NO_TOKEN");
    this.setToken(res.access_token);
    return res.access_token;
  }
  getMyProfile() { return this.request<unknown>("GET", "/users/profile", undefined, true); }
  updateMyProfile(payload: Record<string, unknown>) { return this.request<unknown>("PATCH", "/users/profile", payload, true); }
  getPublicProfile(userId: string) { return this.request<unknown>("GET", `/users/${encodeURIComponent(userId)}`, undefined, false); }
  getAllPosts() { return this.request<unknown>("GET", "/posts", undefined, false); }
  getComments(postId: string) { return this.request<unknown>("GET", `/posts/comments/${encodeURIComponent(postId)}`, undefined, false); }
  addComment(postId: string, payload: Record<string, unknown>) { return this.request<unknown>("POST", `/posts/comment/${encodeURIComponent(postId)}`, payload, true); }
  getPostScore(postId: string) { return this.request<unknown>("GET", `/scores/${encodeURIComponent(postId)}`, undefined, false); }
  ratePost(postId: string, payload: Record<string, unknown>) { return this.request<unknown>("POST", `/scores/${encodeURIComponent(postId)}`, payload, true); }
  getSkills() { return this.request<unknown>("GET", "/skills", undefined, false); }
  createSkill(payload: Record<string, unknown>) { return this.request<unknown>("POST", "/skills", payload, true); }
  getOpportunities() { return this.request<unknown>("GET", "/opportunities", undefined, false); }
  getOpportunity(id: string) { return this.request<unknown>("GET", `/opportunities/${encodeURIComponent(id)}`, undefined, false); }
  createOpportunity(payload: Record<string, unknown>) { return this.request<unknown>("POST", "/opportunities", payload, true); }
  createSponsorship(payload: Record<string, unknown>) { return this.request<unknown>("POST", "/sponsorships", payload, true); }
  getSentSponsorships() { return this.request<unknown>("GET", "/sponsorships/sent", undefined, true); }
  getReceivedSponsorships() { return this.request<unknown>("GET", "/sponsorships/received", undefined, true); }
  updateSponsorshipStatus(id: string, payload: Record<string, unknown>) { return this.request<unknown>("PATCH", `/sponsorships/${encodeURIComponent(id)}/status`, payload, true); }
  getUniversities() { return this.request<unknown>("GET", "/universities", undefined, false); }
  getUniversity(id: string) { return this.request<unknown>("GET", `/universities/${encodeURIComponent(id)}`, undefined, false); }
  createUniversity(payload: Record<string, unknown>) { return this.request<unknown>("POST", "/universities", payload, true); }
  verifyUniversity(id: string, payload: Record<string, unknown> = {}) { return this.request<unknown>("PATCH", `/universities/${encodeURIComponent(id)}/verify`, payload, true); }
}