import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Ersatz für Claudes window.storage.
// Gespeicherte Zusammensetzungen ("bt:…") liegen auf dem Server (gate.php?api=saved),
// damit sie in jedem Browser und auf jedem Gerät da sind. localStorage dient als Kopie/Fallback.
// Einträge, die bisher nur in diesem Browser lagen, werden beim ersten Laden hochgeladen.
if (!window.storage) {
  const API = "gate.php?api=saved";
  const local = {
    get: k => localStorage.getItem(k),
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
    del: k => { try { localStorage.removeItem(k); } catch (e) {} },
    keys: p => { try { return Object.keys(localStorage).filter(k => k.startsWith(p)); } catch (e) { return []; } },
  };
  const post = async body => { const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json", "X-Backtest": "1" }, body: JSON.stringify(body) }); if (!r.ok) throw new Error("Server " + r.status); };
  let server = null; // Promise<object|null>
  const load = () => server || (server = (async () => {
    try {
      const r = await fetch(API, { cache: "no-store" });
      if (!r.ok) return null;
      const d = await r.json();
      if (!d || typeof d !== "object" || Array.isArray(d)) return null;
      for (const k of local.keys("bt:")) if (!(k in d)) { const v = local.get(k); try { await post({ key: k, value: v }); d[k] = v; } catch (e) {} }
      for (const [k, v] of Object.entries(d)) local.set(k, v);
      return d;
    } catch (e) { return null; }
  })());
  const remote = k => k.startsWith("bt:");
  window.storage = {
    async get(k) { if (remote(k)) { const d = await load(); if (d && k in d) return { key: k, value: d[k] }; } const v = local.get(k); return v === null ? null : { key: k, value: v }; },
    async set(k, v) { local.set(k, v); if (remote(k)) { const d = await load(); await post({ key: k, value: v }); if (d) d[k] = v; } return { key: k, value: v }; },
    async delete(k) { local.del(k); if (remote(k)) { const d = await load(); await post({ key: k, delete: true }); if (d) delete d[k]; } return { key: k, deleted: true }; },
    async list(p = "") { const d = p.startsWith("bt:") || p === "" ? await load() : null; return { keys: [...new Set([...(d ? Object.keys(d).filter(k => k.startsWith(p)) : []), ...local.keys(p)])].sort() }; },
  };
}

createRoot(document.getElementById("root")).render(<App />);
