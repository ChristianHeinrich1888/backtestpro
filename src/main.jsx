import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Ersatz für Claudes window.storage → speichert im Browser (localStorage)
if (!window.storage) {
  window.storage = {
    async get(k) { const v = localStorage.getItem(k); return v === null ? null : { key: k, value: v }; },
    async set(k, v) { localStorage.setItem(k, v); return { key: k, value: v }; },
    async delete(k) { localStorage.removeItem(k); return { key: k, deleted: true }; },
    async list(p = "") { return { keys: Object.keys(localStorage).filter(k => k.startsWith(p)) }; },
  };
}

createRoot(document.getElementById("root")).render(<App />);
