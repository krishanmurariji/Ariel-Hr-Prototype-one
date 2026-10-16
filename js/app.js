/* App shell (sidebar + navbar) and the Recruitment dashboard.
   Redesign only: every menu item, navbar control and widget below mirrors the existing Ariel HR app.
   Demo data lives in js/data.js. */
const D = window.DEMO;

const I = (d, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONS = {
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7M3 13h18"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M16 4.6a3.5 3.5 0 010 6.8M18 14.2a6.5 6.5 0 013.5 5.8"/>',
  pipeline: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="9.5" y="4" width="5" height="10" rx="1.5"/><rect x="16" y="4" width="5" height="13" rx="1.5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  offer: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13l2 2 4-4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  leave: '<path d="M4 20c0-9 6-15 16-16 0 10-6 16-16 16zM4 20l9-9"/>',
  pay: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/>',
  star: '<path d="M12 3.5l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.9l6-.9z"/>',
  exit: '<path d="M10 4H6a2 2 0 00-2 2v12a2 2 0 002 2h4M15 8l4 4-4 4M19 12H9"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  bell: '<path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15zM10 20.5a2 2 0 004 0"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  rocket: '<path d="M5 15c-1.5 1-2 4-2 5 1 0 4-.5 5-2M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5zM9 9H5l-2 2 4 1M15 15v4l-2 2-1-4"/><circle cx="15.5" cy="8.5" r="1.3"/>',
  box: '<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9"/>',
  headset: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19a3 3 0 01-3 2h-2"/>',
  folder: '<path d="M3 7a2 2 0 012-2h4l2 2.5h8a2 2 0 012 2V18a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  wallet: '<path d="M4 7a2 2 0 012-2h11v3"/><rect x="3" y="7" width="18" height="13" rx="2.5"/><circle cx="16.5" cy="13.5" r="1.2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
  enter: '<path d="M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4M10 8l4 4-4 4M14 12H4"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  refresh: '<path d="M20 11a8 8 0 00-14.5-3.5L3 10M3 5v5h5M4 13a8 8 0 0014.5 3.5L21 14M21 19v-5h-5"/>',
  vacancy: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>',
  ongoing: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0114.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0020.5 15"/>',
  hired: '<path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M17 11l2 2 4-4"/>',
  trend: '<path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
  doc: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M9 18l2 2 4-4"/>',
};
const ic = (n, s) => I(ICONS[n], s);

/* Real modules and sub-menus of the existing application (from each app's sidebar.py). */
const MODULES = [
  { name: "Employee", icon: "users", subs: ["My Dashboard", "Employees", "Organization Chart", "Work Structure", "Work Requests", "Work Schedules", "Policies & Discipline"] },
  { name: "Recruitment", icon: "briefcase", active: "Dashboard", links: { "Dashboard": "dashboard.html", "Job Openings": "jobs.html", "Open Jobs": "open-jobs.html", "Candidates": "candidates.html", "Interview": "interviews.html", "Recruitment Pipeline": "pipeline.html", "Recruitment Survey": "survey.html" }, subs: [
    "Dashboard", "Job Openings", "Open Jobs", "Candidates", "Interview",
    // "Recruitment Pipeline",   // hidden: reached by opening a job in Job Openings (pipeline.html?job=ID)
    "Recruitment Survey",
    // "Stages", "Skill Zone", "Email Applications", "Candidate Intake Mailbox",   // hidden for now
  ] },
  { name: "Onboarding", icon: "rocket", subs: ["Dashboard", "My Tasks", "Candidates", "Task Templates"] },
  { name: "Attendance", icon: "time", subs: ["Dashboard", "My Attendances", "Attendances", "Attendance Requests", "Hour Account", "Work Records", "Attendance Activities", "Late Come Early Out"] },
  { name: "Leave", icon: "leave", subs: ["Dashboard", "My Leave Requests", "Compensatory Leave Requests", "Leave Requests", "Leave Allocation Request", "Assigned Leave", "Leave Types", "Holidays", "Company Leaves"] },
  { name: "Payroll Pro", icon: "wallet", subs: ["Tax Regime", "Salary Structure", "Salary Overview", "Pay Revisions", "Run Payroll", "My Finance"] },
  { name: "Performance", icon: "star", subs: ["Dashboard", "Objectives", "Key Results", "360 Feedback", "Meetings", "Bonus Points", "Objective Template", "Question Template", "Period"] },
  { name: "Offboarding", icon: "exit", subs: ["Dashboard", "Exit Process", "My Exit Tasks", "My Exit Survey"] },
  { name: "Assets", icon: "box", subs: ["Dashboard", "Assets", "Asset Batches", "Requests & Allocation", "Asset History"] },
  { name: "Helpdesk", icon: "headset", subs: ["Dashboard", "Tickets", "FAQs"] },
  { name: "Project", icon: "folder", subs: ["Dashboard", "Projects", "Tasks", "Timesheet"] },
  { name: "Reports", icon: "chart", subs: ["Recruitment", "Employee", "Attendance", "Leave", "Payroll", "Asset", "Performance"] },
];

/* ---------- Shell ---------- */
function renderShell() {
  const u = D.user;
  document.getElementById("app").innerHTML = `
  <aside class="sidebar" id="sidebar">
    <div class="brand"><button class="rail bell" id="bellBtn" title="Notifications" aria-label="Notifications">${ic("bell", 21)}<span class="dot" id="bellDot"></span><span class="lb">Notifications</span></button></div>
    <nav class="nav" id="nav">
      ${MODULES.map((m, i) => `<button class="rail ${m.active ? "active" : ""}" data-i="${i}" aria-label="${m.name}">${ic(m.icon, 21)}<span class="lb">${m.name}</span></button>`).join("")}
    </nav>
    <div class="side-foot"><button class="rail me-btn" id="meBtn" aria-label="Account"><span class="avatar">${faceImg(u.name || u.first + " " + (u.last || ""))}</span><span class="lb">${u.first}</span></button></div>
    <div class="resizer" id="resizer" role="separator" aria-orientation="vertical" aria-label="Resize sidebar" tabindex="0" title="Drag to resize"><i></i></div>
  </aside>
  <div class="dd tray side-tray" id="bellMenu">
            <div class="tray-head"><b>Notifications</b><span id="trayLinks"><a href="#" id="markRead">Mark as read</a><a href="#" id="clearAll" class="danger">Clear</a></span></div>
            <ul id="trayList">${D.notifications.map(n => `<li class="unread"><i class="ni">${ic(n.icon, 16)}</i><div><p>${n.text}</p><span>${n.date}</span></div></li>`).join("")}</ul>
            <div class="tray-empty" id="trayEmpty">All caught up!<span>You have no new notifications at the moment.</span></div>
          </div>
  <div class="dd user-menu" id="meMenu">
            <a href="#" data-soon="My Profile">My Profile</a>
            <a href="#" data-soon="Change Username">Change Username</a>
            <a href="#" data-soon="Change Password">Change Password</a>
            <a href="login.html">Logout</a>
          </div>
  <div class="flyout" id="flyout" role="menu"></div>
  <div class="scrim" id="scrim"></div>
  <div class="main">
    <header class="topbar">
      <button class="burger" id="burger" aria-label="Toggle sidebar">${ic("menu", 22)}</button>
      <div class="top-actions">
        <button class="checkin" id="checkin" hidden>${ic("enter", 17)}<span id="checkinText">Check-In</span></button>
        <div class="dd-wrap" hidden>
          <button class="icon-btn" id="langBtn" title="Languages" aria-label="Languages">${ic("globe", 19)}</button>
          <div class="dd" id="langMenu">${D.languages.map((l, i) => `<a href="#" class="${i === 0 ? "on" : ""}" data-lang="${l}">${l}</a>`).join("")}</div>
        </div>
      </div>
    </header>
    <main class="content" id="content"></main>
  </div>
  <div class="toast" id="toast"></div>`;

  /* flyout sub-menus on the rail */
  const fly = document.getElementById("flyout"); let flyT, flyFor = null;
  const openFly = btn => {
    clearTimeout(flyT);
    const m = MODULES[btn.dataset.i];
    flyFor = btn; document.querySelectorAll(".rail").forEach(r => r.classList.toggle("hover", r === btn));
    fly.innerHTML = `<div class="fh">${m.name}</div>` + (m.subs.length ? `<div class="fl">${m.subs.map(s => (() => { const href = m.links && m.links[s]; return `<a href="${href || "#"}" class="${m.active === s ? "active" : ""}" ${href ? "" : `data-soon="${m.name} › ${s}"`}>${s}</a>`; })()).join("")}</div>` : "");
    const r = btn.getBoundingClientRect();
    fly.classList.add("open"); fly.classList.toggle("tip", !m.subs.length);
    fly.style.top = Math.max(8, Math.min(r.top - 6, innerHeight - fly.offsetHeight - 12)) + "px";
  };
  const closeFly = (delay = 140) => { flyT = setTimeout(() => { fly.classList.remove("open"); document.querySelectorAll(".rail").forEach(r => r.classList.remove("hover")); }, delay); };
  document.querySelectorAll(".rail[data-i]").forEach(b => {
    b.addEventListener("mouseenter", () => openFly(b)); b.addEventListener("mouseleave", () => closeFly());
    b.addEventListener("click", e => { e.stopPropagation(); openFly(b); });
    b.addEventListener("focus", () => openFly(b));
  });
  fly.addEventListener("mouseenter", () => clearTimeout(flyT)); fly.addEventListener("mouseleave", () => closeFly());

  /* sidebar resize: drag the grip on the sidebar edge (double-click toggles icons-only / full) */
  const MIN = 64, MAX = 320, LABELS_AT = 150, rz = document.getElementById("resizer");
  const setSide = (w, save = true) => {
    w = Math.max(MIN, Math.min(MAX, Math.round(w)));
    document.body.style.setProperty("--side", w + "px"); document.body.classList.toggle("wide", w >= LABELS_AT);
    rz.setAttribute("aria-valuenow", w); if (save) { try { localStorage.setItem("ariel_side", w); } catch {} }
    return w;
  };
  let cur = MIN; try { cur = +localStorage.getItem("ariel_side") || MIN; } catch {}
  cur = setSide(cur, false);
  rz.addEventListener("pointerdown", e => {
    e.preventDefault(); rz.setPointerCapture(e.pointerId); document.body.classList.add("resizing");
    const move = ev => { cur = setSide(ev.clientX - 12, false); closeFly(0); };
    const up = () => { rz.removeEventListener("pointermove", move); rz.removeEventListener("pointerup", up); document.body.classList.remove("resizing"); setSide(cur); };
    rz.addEventListener("pointermove", move); rz.addEventListener("pointerup", up);
  });
  rz.addEventListener("dblclick", () => { cur = setSide(cur > MIN ? MIN : 232); });
  rz.addEventListener("keydown", e => { if (e.key === "ArrowLeft") cur = setSide(cur - 16); if (e.key === "ArrowRight") cur = setSide(cur + 16); });
  /* phones: the menu button opens the sidebar as a drawer */
  document.getElementById("burger").onclick = () => document.body.classList.toggle("mnav");
  document.getElementById("scrim").onclick = () => document.body.classList.remove("mnav");

  /* navbar dropdowns */
  const dds = [["bellBtn", "bellMenu"], ["langBtn", "langMenu"], ["meBtn", "meMenu"]];
  const closeDD = except => dds.forEach(([b, m]) => { if (m !== except) document.getElementById(m).classList.remove("open"); });
  dds.forEach(([b, m]) => document.getElementById(b).addEventListener("click", e => { e.stopPropagation(); closeDD(m); document.getElementById(m).classList.toggle("open"); }));
  document.addEventListener("click", e => { closeFly(0); if (!e.target.closest(".tray")) closeDD(); });
  document.getElementById("langMenu").addEventListener("click", e => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); document.querySelectorAll("#langMenu a").forEach(x => x.classList.toggle("on", x === a)); });

  /* notifications tray */
  document.getElementById("markRead").onclick = e => { e.preventDefault(); e.stopPropagation(); document.querySelectorAll("#trayList li").forEach(li => li.classList.remove("unread")); document.getElementById("bellDot").style.display = "none"; };
  document.getElementById("clearAll").onclick = e => { e.preventDefault(); e.stopPropagation(); document.getElementById("trayList").style.display = "none"; document.getElementById("trayLinks").style.display = "none"; document.getElementById("trayEmpty").style.display = "flex"; document.getElementById("bellDot").style.display = "none"; };

  /* check-in / check-out */
  let checked = false;
  document.getElementById("checkin").onclick = e => { checked = !checked; e.currentTarget.classList.toggle("out", checked); document.getElementById("checkinText").textContent = checked ? "Check-Out" : "Check-In"; };

  /* placeholder links */
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-soon]");
    if (t) { e.preventDefault(); if (t.dataset.soon) toast(`${t.dataset.soon}: this screen is coming in the next prototype step`); }
  });
}

let toastTimer;
/* the same person always gets the same photo (7 photos in assets/people) */
const photoOf = n => "assets/people/p" + (1 + [...String(n)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 7) + ".jpg";
const faceImg = n => `<img src="${photoOf(n)}" alt="">`;

function toast(msg) {
  const el = document.getElementById("toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ---------- Chart helpers (hand-built SVG/HTML in the new style) ---------- */
const STAGE_COLOR = { initial: "#94a3b8", test: "#3b82f6", interview: "#f59e0b", hired: "#22c55e", cancelled: "#ef4444" };
const fmt = n => n.toLocaleString("en-IN");
const empty = msg => `<div class="empty">${msg}</div>`;

function vbar(values, labels, { colors, color = "#1e88f5", h = 240, suffix = "", showVals = true } = {}) {
  const W = 560, pl = 34, pr = 8, pt = 16, pb = labels.some(l => l.length > 10) ? 56 : 28, n = values.length;
  const max = Math.max(...values, 1), top = Math.ceil(max / 5) * 5 || 5, bw = (W - pl - pr) / n, y = v => pt + (1 - v / top) * (h - pt - pb);
  const grid = [0, .25, .5, .75, 1].map(f => { const v = Math.round(top * f), yy = y(v); return `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" stroke="#eef1f6"/><text x="${pl - 6}" y="${yy + 4}" text-anchor="end">${v}</text>`; }).join("");
  const rot = labels.some(l => l.length > 10);
  const bars = values.map((v, i) => {
    const x = pl + i * bw + bw * .2, w = bw * .6, yy = y(v), c = colors ? colors[i] : color;
    return `<rect x="${x}" y="${yy}" width="${w}" height="${Math.max(h - pb - yy, 0)}" rx="${Math.min(6, w / 2)}" fill="${c}"><title>${labels[i]}: ${v}${suffix}</title></rect>`
      + (showVals && v > 0 && n <= 16 ? `<text x="${x + w / 2}" y="${yy - 5}" text-anchor="middle" class="vl">${v}</text>` : "")
      + `<text x="${x + w / 2}" y="${h - pb + 16}" text-anchor="${rot ? "end" : "middle"}" ${rot ? `transform="rotate(-35 ${x + w / 2} ${h - pb + 16})"` : ""}>${labels[i]}</text>`;
  }).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${h}" width="100%">${grid}${bars}</svg>`;
}

function hbarRows(rows, { max, color = "#1e88f5", fmtVal = v => v } = {}) {
  const m = max || Math.max(...rows.map(r => r.value), 1);
  return `<div class="hrows">${rows.map(r => `<div class="hrow"><span class="hl" title="${r.label}">${r.label}</span><div class="ht"><i style="width:${(r.value / m) * 100}%;background:${r.color || color}"></i></div><b>${fmtVal(r.value, r)}</b></div>`).join("")}</div>`;
}

function stackedRows(rows, keys, colors) {
  const m = Math.max(...rows.map(r => keys.reduce((a, k) => a + r[k.k], 0)), 1);
  return `<div class="legend-row">${keys.map((k, i) => `<span><i style="background:${colors[i]}"></i>${k.label}</span>`).join("")}</div>`
    + `<div class="hrows">${rows.map(r => `<div class="hrow"><span class="hl">${r.label}</span><div class="ht stack">${keys.map((k, i) => `<i style="width:${(r[k.k] / m) * 100}%;background:${colors[i]}" title="${k.label}: ${r[k.k]}">${r[k.k] || ""}</i>`).join("")}</div></div>`).join("")}</div>`;
}

function donut(values, labels, colors, center) {
  const total = values.reduce((a, b) => a + b, 0), r = 52, c = 2 * Math.PI * r; let off = 0;
  const arcs = values.map((v, i) => { const len = (v / total) * c, a = `<circle r="${r}" cx="70" cy="70" fill="none" stroke="${colors[i]}" stroke-width="16" stroke-dasharray="${Math.max(len - 2, 0)} ${c - len + 2}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"><title>${labels[i]}: ${v}</title></circle>`; off += len; return a; }).join("");
  return `<div class="donut-wrap"><svg width="150" height="150" viewBox="0 0 140 140" style="flex:none"><circle r="${r}" cx="70" cy="70" fill="none" stroke="#f1f5f9" stroke-width="16"/>${arcs}
    <text x="70" y="68" text-anchor="middle" font-size="24" font-weight="300" fill="#0a0a0a" font-family="Outfit">${fmt(total)}</text><text x="70" y="86" text-anchor="middle" font-size="10" fill="#98a2b3" font-family="Outfit">${center}</text></svg>
    <div class="legend">${labels.map((l, i) => `<div><i style="background:${colors[i]}"></i>${l}<b>${fmt(values[i])}</b></div>`).join("")}</div></div>`;
}

const initials = n => n.split(" ").map(s => s[0]).slice(0, 2).join("");

/* ---------- Dashboard widgets (same set and order as the existing app) ---------- */
const WIDGETS = [
  { id: "candidates_by_date", label: "Candidates Applied by Date", sub: "In selected period", wide: true, render: () =>
    vbar(D.byDate.data, D.byDate.labels, { color: "#1e88f5", h: 230, suffix: " candidate(s)" }) },
  { id: "pending_candidates", label: "Candidates Awaiting Response", sub: "No note, interview, or stage movement yet - oldest first", wide: true, render: () => {
    const cls = d => d >= 7 ? "red" : d >= 3 ? "amber" : "";
    return `<div class="table-wrap"><table><thead><tr><th>Candidate</th><th>Recruitment</th><th class="c">Applied On</th><th class="c">Days Waiting</th></tr></thead><tbody>${D.pending.map(p => `<tr><td><a class="lnk" href="#" data-soon="Candidate profile">${p.name}</a></td><td>${p.recruitment}</td><td class="c">${p.applied_on}</td><td class="c"><span class="cell ${cls(p.days_waiting)}">${p.days_waiting}</span></td></tr>`).join("")}</tbody></table></div>`; } },
  { id: "stage_summary", label: "Candidates by Stage", sub: "All active recruitments", render: () =>
    vbar(D.conversions.map(c => c.count), D.conversions.map(c => c.stage), { colors: D.conversions.map(c => STAGE_COLOR[c.type]), suffix: " candidate(s)" }) },
  { id: "offer_status", label: "Offer Letter Status", sub: "All candidates", render: () =>
    donut(D.offerStatus.data, D.offerStatus.labels, ["#94a3b8", "#f59e0b", "#22c55e", "#ef4444", "#1e88f5"], "Total") },
  { id: "response_status", label: "Candidate Response Status", sub: "Assisted vs. still waiting, in selected period", render: () =>
    donut([D.response.assisted, D.response.not_assisted], ["Assisted", "Not Assisted Yet"], ["#22c55e", "#ef4444"], "Total") },
  { id: "stage_conversion", label: "Stage Conversion Funnel", sub: "Drop-off rate between stages", wide: true, render: () => {
    const max = Math.max(...D.conversions.map(c => c.count));
    return `<div class="funnel">${D.conversions.map(c => `<div class="f-row"><span class="fl">${c.stage}</span><div class="f-bar"><i style="width:${Math.max(18, (c.count / max) * 100)}%;background:${STAGE_COLOR[c.type]}">${c.count}</i></div><b class="fr">${c.conversion_rate}%</b></div>`).join("")}</div>`; } },
  { id: "open_by_dept", label: "Open Positions by Department", sub: "Filled vs open vacancies", render: () =>
    stackedRows(D.openDept.map(d => ({ label: d.department, filled: d.filled, open: d.open })), [{ k: "filled", label: "Filled" }, { k: "open", label: "Open" }], ["#22c55e", "#f59e0b"]) },
  { id: "hiring_pipeline", label: "Hiring Pipeline", sub: "Candidates per stage per recruitment", wide: true, render: () => {
    const types = Object.entries(D.stageTypes);
    return `<div class="table-wrap"><table><thead><tr><th>Recruitment</th>${types.map(([, v]) => `<th class="c">${v}</th>`).join("")}<th class="c">Total</th></tr></thead><tbody>${D.pipeline.map(p => `<tr><td><a class="lnk" href="#" data-soon="Candidates">${p.recruitment}</a></td>${types.map(([k]) => `<td class="c"><span class="cell ${k}">${p.stages[k] || 0}</span></td>`).join("")}<td class="c"><b>${p.total}</b></td></tr>`).join("")}</tbody></table></div>`; } },
  { id: "hire_rate", label: "Hire Rate by Recruitment", sub: "Conversion efficiency", render: () =>
    hbarRows(D.hireRate.map(r => ({ label: r.recruitment, value: r.rate, hired: r.hired, total: r.total })), { max: 100, color: "#22c55e", fmtVal: (v, r) => `${v}%` }) },
  { id: "time_to_hire", label: "Time to Hire", sub: "Average days from application to hire", render: () =>
    vbar(D.timeToHire.map(t => t.avg_days), D.timeToHire.map(t => t.recruitment), { color: "#1e88f5", suffix: " days" }) },
  { id: "joinings_monthly", label: "Joinings Per Month", sub: "In selected period", wide: true, render: () =>
    vbar(D.joinings.data, D.joinings.labels, { color: "#0a0a0a", h: 230, suffix: " employee(s)" }) },
  { id: "managers_table", label: "Ongoing Recruitments & Interviewers", sub: "Active hiring with assigned interviewers", wide: true, render: () =>
    `<div class="table-wrap"><table><thead><tr><th>Recruitment</th><th class="c">Vacancy</th><th class="c">Candidates</th><th>Interviewers</th></tr></thead><tbody>${D.managers.map(r => `<tr><td><a class="lnk" href="#" data-soon="Candidates">${r.recruitment}</a></td><td class="c"><b>${r.vacancy}</b></td><td class="c"><b>${r.candidates}</b></td><td>${r.managers.map(m => `<span class="chip">${m}</span>`).join("") || '<span class="mute">—</span>'}</td></tr>`).join("")}</tbody></table></div>` },
  { id: "source_conversion", label: "Source Conversion Rate", sub: "Hire rate per candidate source", wide: true, render: () =>
    hbarRows(D.platforms.map(p => ({ label: p.source, value: p.rate, hired: p.hired, total: p.total })), { max: 20, color: "#1e88f5", fmtVal: (v, r) => `${v}% <small>(${r.hired}/${r.total})</small>` }) },
  { id: "ai_effectiveness", label: "AI Effectiveness", sub: "Email intake, resume scoring, and job-match suggestions in selected period", wide: true, render: () => {
    const a = D.ai;
    return `<div class="tiles">
      <div class="tile"><span>Intake conversion</span><b>${a.intake_conversion_pct}%</b><small>${a.intake_created} of ${a.intake_total} emails</small></div>
      <div class="tile"><span>Avg AI score</span><b>${a.avg_score}/100</b><small>${a.scored_count} candidates scored</small></div>
      <div class="tile"><span>Flagged low-confidence</span><b class="amber">${a.low_confidence_pct}%</b><small>${a.low_confidence_count} need manual review</small></div>
      <div class="tile"><span>Suggestions acted on</span><b class="green">${a.acted_on_pct}%</b><small>${a.acted_on_count} of ${a.suggested_count} better-match hits</small></div></div>
      <div class="why"><span>Why intake emails did not convert</span>${a.intake_breakdown.map(r => `<div><i></i>${r.label}<b>${r.count}</b></div>`).join("")}</div>`; } },
];

const PREF_KEY = "ariel_rd_prefs";
const loadPrefs = () => { try { return JSON.parse(localStorage.getItem(PREF_KEY)) || null; } catch { return null; } };
const savePrefs = p => { try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch {} };

function ivTimeline() {
  const days = []; D.interviews.forEach(i => { let d = days.find(x => x.date === i.date); if (!d) days.push(d = { date: i.date, items: [] }); d.items.push(i); });
  const hue = ["#1e88f5", "#8b5cf6", "#0ea5a4", "#f59e0b", "#ec4899", "#6366f1"], col = n => hue[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % hue.length];
  return `<div class="ivt">${days.map(d => { const [dd, mm] = d.date.split(" "); return `<div class="ivday"><div class="ivd"><b>${dd}</b><span>${mm}</span></div><div class="ivl">${d.items.map(i => `<div class="ivi" style="--c:${col(i.candidate)}"><span class="ivav">${faceImg(i.candidate)}</span><div class="grow"><b>${i.candidate}</b><span>${i.stage}</span></div><em>${i.time}</em></div>`).join("")}</div></div>`; }).join("")}</div>`;
}

function renderDashboard() {
  const k = D.kpi, today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  const kpis = [
    ["Total vacancies", k.total_vacancy, `across ${k.ongoing_recruitments} openings`, "vacancy", "amber", "Job Openings"],
    ["Ongoing", k.ongoing_recruitments, "", "ongoing", "red", "Job Openings"],
    ["Hired", k.total_hired, `of ${k.total_candidates} candidates`, "hired", "green", "Candidates"],
    ["Conversion rate", k.conversion_rate + "%", "", "trend", "blue", "Candidates"],
    ["Offer acceptance", k.acceptance_rate + "%", "", "doc", "purple", "Candidates"],
  ];
  document.getElementById("content").innerHTML = `
  <header class="phead dhead"><h1>Recruitment Dashboard</h1>
    <div class="head-tools">
      <div class="period"><div class="presets" id="presets"><button data-p="this_month" class="on">This Month</button><button data-p="last_month">Last Month</button><button data-p="this_quarter">Quarter</button></div>
        <input type="date" id="fromD" value="2026-10-01" title="From"><span>→</span><input type="date" id="toD" value="2026-10-31" title="To"></div>
      <button class="btn ghost" id="custBtn">${ic("sliders", 16)} Customize</button>
      <button class="rbtn" id="rtoggle" title="Toggle auto-refresh"><span class="rl"><span class="rdot pulse" id="rdot"></span><span id="rtext">Just now</span></span>${ic("refresh", 15)}</button>
    </div>
  </header>

  <div class="kpis">${kpis.map(([l, v, sub, i, c, to]) => `<a href="#" class="card kpi ${c}" data-soon="${to}"><span class="kwm">${ic(i, 54)}</span><div class="label">${l}</div><div class="val">${v}</div><div class="sub">${sub || "&nbsp;"}</div></a>`).join("")}</div>

  <div class="layout">
    <div class="charts" id="charts"></div>
    <aside class="side-panel"><div class="card ivcard"><div class="card-head"><h3>Interviews</h3><small>In selected period</small></div>${ivTimeline()}</div></aside>
  </div>

  <div class="scrim2" id="custScrim"></div>
  <div class="cust" id="cust"><div class="cust-head"><h3>Customize Dashboard</h3><button id="custClose" aria-label="Close">×</button></div><div class="cust-body" id="custList"></div>
    <div class="cust-foot"><button class="btn ghost" id="custReset">Reset</button><button class="btn primary" id="custSave">Save</button></div></div>`;

  drawCharts();

  /* period picker */
  document.getElementById("presets").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#presets button").forEach(x => x.classList.toggle("on", x === b));
    const r = { this_month: ["2026-10-01", "2026-10-31"], last_month: ["2026-09-01", "2026-09-30"], this_quarter: ["2026-10-01", "2026-12-31"] }[b.dataset.p];
    document.getElementById("fromD").value = r[0]; document.getElementById("toD").value = r[1];
  });
  /* auto refresh indicator */
  let on = true; const dot = document.getElementById("rdot");
  document.getElementById("rtoggle").onclick = () => { on = !on; dot.classList.toggle("pulse", on); dot.classList.toggle("off", !on); document.getElementById("rtext").textContent = on ? "Just now" : "Paused"; };

  /* customize panel: show / hide / reorder widgets */
  const cust = document.getElementById("cust"), scrim = document.getElementById("custScrim"), list = document.getElementById("custList");
  const openCust = () => {
    const order = currentOrder();
    list.innerHTML = order.map(o => { const w = WIDGETS.find(x => x.id === o.id); return `<div class="ci" draggable="true" data-id="${o.id}"><span class="h">☰</span><div class="lbl">${w.label}</div><button class="tg ${o.visible ? "on" : ""}" aria-label="Toggle"></button></div>`; }).join("");
    let drag = null;
    list.querySelectorAll(".ci").forEach(it => {
      it.addEventListener("dragstart", e => { drag = it; it.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", ""); });
      it.addEventListener("dragend", () => { it.classList.remove("dragging"); list.querySelectorAll(".ci").forEach(x => x.classList.remove("over")); });
      it.addEventListener("dragover", e => { e.preventDefault(); if (it !== drag) it.classList.add("over"); });
      it.addEventListener("dragleave", () => it.classList.remove("over"));
      it.addEventListener("drop", e => { e.preventDefault(); it.classList.remove("over"); if (!drag || drag === it) return; const items = [...list.children]; items.indexOf(drag) < items.indexOf(it) ? it.after(drag) : it.before(drag); });
      it.querySelector(".tg").addEventListener("click", e => e.currentTarget.classList.toggle("on"));
    });
    cust.classList.add("open"); scrim.classList.add("open");
  };
  const closeCust = () => { cust.classList.remove("open"); scrim.classList.remove("open"); };
  document.getElementById("custBtn").onclick = openCust; document.getElementById("custClose").onclick = closeCust; scrim.onclick = closeCust;
  document.getElementById("custSave").onclick = () => { savePrefs([...list.children].map(c => ({ id: c.dataset.id, visible: c.querySelector(".tg").classList.contains("on") }))); drawCharts(); closeCust(); };
  document.getElementById("custReset").onclick = () => { try { localStorage.removeItem(PREF_KEY); } catch {} drawCharts(); closeCust(); };
}

function currentOrder() {
  const saved = loadPrefs(), ids = WIDGETS.map(w => w.id);
  if (!saved) return ids.map(id => ({ id, visible: true }));
  const out = saved.filter(p => ids.includes(p.id)); ids.forEach(id => { if (!out.find(p => p.id === id)) out.push({ id, visible: true }); });
  return out;
}

function drawCharts() {
  document.getElementById("charts").innerHTML = currentOrder().filter(o => o.visible).map(o => {
    const w = WIDGETS.find(x => x.id === o.id);
    return `<div class="card ${w.wide ? "wide" : ""}"><div class="card-head"><div><h3>${w.label}</h3><small>${w.sub}</small></div></div>${w.render()}</div>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderShell(); (window.PAGE_RENDER || renderDashboard)();
});
