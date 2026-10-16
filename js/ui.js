/* Shared helpers for the Candidates and Candidate Profile pages: formatting, avatars, modals and popover menus.
   (Jobs and Pipeline pages carry their own copies. Merge them into this file when the prototype is tidied.) */
const PJ = window.JOBS, PS = window.PIPE, TODAY = "2026-10-15";
const PAL = ["#8b5cf6", "#0ea5a4", "#f59e0b", "#ef4444", "#1e88f5", "#ec4899", "#14b8a6", "#6366f1"];
const colorOf = s => PAL[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % PAL.length];
const ini = n => n.split(/\s+/).map(s => s[0]).slice(0, 2).join("").toUpperCase();
const av = (n, cls = "") => `<span class="avatar ${cls}" style="background:${colorOf(n)}">${ini(n)}</span>`;
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const mdy = iso => { const d = iso.split("-"); return MON[+d[1] - 1] + " " + (+d[2]) + ", " + d[0]; };
const fmtDate = d => d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const shortDate = d => d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "";
const daysAgo = d => Math.round((new Date(TODAY) - new Date(d + "T00:00:00")) / 864e5);
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const POS_DEPT = { "Backend Engineer": "Engineering", "Frontend Engineer": "Engineering", "DevOps Engineer": "Engineering", "QA Lead": "Engineering", "Engineering Manager": "Engineering", "Product Designer": "Design", "Data Analyst": "Analytics", "HR Business Partner": "People", "Sales Development Rep": "Sales", "Technical Writer": "Content" };
const jobOf = c => PJ.list.find(j => j.id === c.job);
const deptOf = j => POS_DEPT[j.positions[0]] || "General";
const stageOf = key => PS.STAGES.find(s => s.key === key) || PS.STAGES[0];
const STAGE_HUE = { applied: "#64748b", initial: "#d97706", test: "#c026d3", interview: "#2563eb", offer: "#0d9488", hired: "#16a34a", cancelled: "#dc2626" };
const pill = key => `<span class="spill" style="--sc:${STAGE_HUE[key] || "#64748b"}">${esc(stageOf(key).name)}</span>`;
const stars = n => `<span class="stars">${[1, 2, 3, 4, 5].map(i => `<span style="color:${i <= n ? "#f5a524" : "#d5dbe5"}">★</span>`).join("")}</span>`;
const liIcon = () => '<svg width="16" height="16" viewBox="0 0 24 24" role="img" aria-label="LinkedIn"><path fill="#0a66c2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>';
function srcLogo(src) {
  const k = String(src || "").toLowerCase();
  const inner = k === "linkedin" ? liIcon() : k === "indeed" ? '<svg width="16" height="16" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#2164f3"/><circle cx="12" cy="6.6" r="1.9" fill="#fff"/><path d="M10.3 10.2h3.4V19h-3.4z" fill="#fff"/></svg>'
    : k === "naukri" ? '<b class="nk">N</b>' : k === "website" ? ic("globe", 16) : k === "referral" ? ic("userplus", 16) : k === "email" ? ic("mail", 16) : ic("file", 16);
  return `<span class="slogo" title="Source: ${esc(src)}">${inner}</span>`;
}
const cand = id => PS.cands.find(c => c.id === id);
const $ = (s, r) => (r || document).querySelector(s);

Object.assign(ICONS, {
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  userplus: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M19 8v6M16 11h6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/>',
  file: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16zM13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 002 2h10a2 2 0 002-2V9M10 13h4"/>',
  refresh: '<path d="M20 11a8 8 0 00-14.5-3.5L3 10M3 5v5h5M4 13a8 8 0 0014.5 3.5L21 14M21 19v-5h-5"/>',
  download: '<path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 20h14"/>',
  upload: '<path d="M12 16V5M7.5 9L12 4.5 16.5 9M5 20h14"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', down: '<path d="M6 9l6 6 6-6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  chevL: '<path d="M15 6l-6 6 6 6"/>', chevR: '<path d="M9 6l6 6-6 6"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  panel: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M14.5 4.5v15"/>', updown: '<path d="M8 4v16M8 4L4.5 7.5M8 4l3.5 3.5M16 20V4M16 20l-3.5-3.5M16 20l3.5-3.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>', gear: ICONS.settings, flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', calendar: ICONS.calendar, users: ICONS.users,
  inbox: '<path d="M3 13l2.5-8h13L21 13v6H3zM3 13h5l1 3h6l1-3h5"/>', tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>', male: '<circle cx="10" cy="14" r="5"/><path d="M14 10l6-6M15 4h5v5"/>', female: '<circle cx="12" cy="9" r="5"/><path d="M12 14v8M9 19h6"/>',
});

/* ---------- modals ---------- */
const modals = [];
function openModal(html, size = "") {
  const s = document.createElement("div"); s.className = "mscrim";
  s.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(s); modals.push(s); requestAnimationFrame(() => s.classList.add("show"));
  s.addEventListener("mousedown", e => { if (e.target === s) closeModal(s); });
  s.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => closeModal(s)));
  return s;
}
function closeModal(s) { s.classList.remove("show"); const i = modals.indexOf(s); if (i > -1) modals.splice(i, 1); setTimeout(() => s.remove(), 180); }
let menu = null, menuAnchor = null;
function closeMenu() { if (menu) { menu.remove(); menu = null; } if (menuAnchor) { menuAnchor.classList.remove("open"); menuAnchor = null; } }
function openMenu(anchor, html, onPick, cls = "") {
  if (menuAnchor === anchor) { closeMenu(); return null; }
  closeMenu();
  const r = anchor.getBoundingClientRect(); menu = document.createElement("div"); menu.className = "pop2 " + cls; menu.innerHTML = html; document.body.appendChild(menu);
  const mw = menu.offsetWidth; menu.style.left = Math.max(12, Math.min(innerWidth - mw - 12, r.right - mw)) + "px"; menu.style.top = (r.bottom + 6) + "px"; menu.style.maxHeight = Math.max(240, innerHeight - r.bottom - 20) + "px";
  anchor.classList.add("open"); menuAnchor = anchor;
  menu.addEventListener("click", e => { const it = e.target.closest("[data-pick]"); if (it && onPick) { const v = it.dataset.pick; closeMenu(); onPick(v); } });
  return menu;
}
document.addEventListener("click", e => { if (menu && !e.target.closest(".pop2") && !(menuAnchor && menuAnchor.contains(e.target))) closeMenu(); });
document.addEventListener("keydown", e => { if (e.key !== "Escape") return; closeMenu(); if (modals.length) closeModal(modals[modals.length - 1]); });
function confirmBox(title, msg, label, danger, onYes) {
  const m = openModal(`<div class="mhead"><h2>${title}</h2><button class="mx" data-close aria-label="Close">×</button></div><div class="mbody"><p style="color:#475467;line-height:1.6">${msg}</p></div>
    <div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn ${danger ? "danger" : "blue"}" id="cfYes">${label}</button></div>`, "sm");
  m.querySelector("#cfYes").onclick = () => { closeModal(m); onYes(); };
}
