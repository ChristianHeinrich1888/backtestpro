import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Version = Datum + Commit-Kürzel (wird von GitHub beim Build gesetzt)
const sha = (process.env.GITHUB_SHA || "lokal").slice(0, 7);
const date = new Date().toISOString().slice(0, 10);

export default defineConfig({
  // relative Pfade: läuft in jedem Unterordner, z. B. christian-heinrich.me/invest
  base: "./",
  plugins: [react()],
  define: { __APP_VERSION__: JSON.stringify(`${date} · ${sha}`) },
});
