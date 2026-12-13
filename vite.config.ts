import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const target = "http://127.0.0.1:3000";
const routes = ["/auth", "/users", "/posts", "/scores", "/skills", "/opportunities", "/sponsorships", "/universities"];
const proxy = Object.fromEntries(routes.map((r) => [r, { target, changeOrigin: true }]));

export default defineConfig({
  plugins: [react()],
  server: { proxy },
});