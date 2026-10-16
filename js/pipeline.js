/* Recruitment Pipeline: kanban board for one job opening, based on D:\Offical\ariel-ui-redesign\pipeline.html.
   Header, details card, lanes with drag and drop, quick actions, bulk bar and the candidate drawer.
   Demo data: js/jobs-data.js (openings) and js/pipeline-data.js (candidates). */
MODULES[1].active = "Job Openings";   // the pipeline is opened from a job, so Job Openings stays highlighted
Object.assign(ICONS, {
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16zM13.5 6.5l4 4"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  file: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  updown: '<path d="M8 4v16M8 4L4.5 7.5M8 4l3.5 3.5M16 20V4M16 20l-3.5-3.5M16 20l3.5-3.5"/>',
  chat: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1121 12z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  gear: ICONS.settings,
  chevL: '<path d="M15 6l-6 6 6 6"/>', chevR: '<path d="M9 6l6 6-6 6"/>',
  panel: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M14.5 4.5v15"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', down: '<path d="M6 9l6 6 6-6"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  userplus: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M19 8v6M16 11h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  dotsv: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', star: ICONS.star, check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
});
const PJ = window.JOBS, JOBS_ALL = PJ.list.filter(j => j.active), PS = window.PIPE, TODAY = "2026-10-15";
const PAL = ["#8b5cf6", "#0ea5a4", "#f59e0b", "#ef4444", "#1e88f5", "#ec4899", "#14b8a6", "#6366f1"];
const colorOf = s => PAL[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % PAL.length];
const ini = n => n.split(/\s+/).map(s => s[0]).slice(0, 2).join("").toUpperCase();
const av = n => `<span class="avatar" title="${n}">${faceImg(n)}</span>`;
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmtDate = d => d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const shortDate = d => d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "";
const POS_DEPT = { "Backend Engineer": "Engineering", "Frontend Engineer": "Engineering", "DevOps Engineer": "Engineering", "QA Lead": "Engineering", "Engineering Manager": "Engineering", "Product Designer": "Design", "Data Analyst": "Analytics", "HR Business Partner": "People", "Sales Development Rep": "Sales", "Technical Writer": "Content" };
const liIcon = () => '<svg width="14" height="14" viewBox="0 0 24 24" role="img" aria-label="LinkedIn"><path fill="#0a66c2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>';

/* ---------- state ---------- */
let jobId = +(new URLSearchParams(location.search).get("job")) || JOBS_ALL[0].id;
const S = { min: true, sel: new Set(), rej: false, more: {}, q: "", rate: 0, ai: 0, src: "all" };
const vis = c => (!S.q || (c.name + " " + c.email + " " + c.skills.join(" ")).toLowerCase().includes(S.q)) && c.rating >= S.rate && c.ai >= S.ai && (S.src === "all" || c.source === S.src);
const nFilters = () => (S.rate ? 1 : 0) + (S.ai ? 1 : 0) + (S.src !== "all" ? 1 : 0);
const STG = {}, INTERVIEWS = [];
const job = () => PJ.list.find(j => j.id === jobId);
const stages = () => STG[jobId] || (STG[jobId] = JSON.parse(JSON.stringify(PS.STAGES)));
const laneStages = () => stages().filter(s => s.type !== "cancelled");
const rejStage = () => stages().find(s => s.type === "cancelled");
const stageByKey = k => stages().find(s => s.key === k);
const jobCands = () => PS.cands.filter(c => c.job === jobId);
const typeOf = c => (stageByKey(c.stage) || laneStages()[0]).type;
const closed = () => job().closed;
const syncFilled = () => { job().hired = jobCands().filter(c => typeOf(c) === "hired").length; };

/* ---------- shared helpers: modals, drawer, popover menu ---------- */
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
let drawerEl = null, drawerCand = null;
function openDrawer(title, body, foot) {
  closeDrawer(true);
  const s = document.createElement("div"); s.className = "dscrim";
  s.innerHTML = `<aside class="drawer" role="dialog" aria-modal="true"><div class="dh"><div style="flex:1;min-width:0">${title}</div><button class="mx" data-dclose aria-label="Close">×</button></div><div class="db">${body}</div><div class="df">${foot}</div></aside>`;
  document.body.appendChild(s); drawerEl = s; requestAnimationFrame(() => s.classList.add("show"));
  s.addEventListener("mousedown", e => { if (e.target === s) closeDrawer(); });
  s.querySelector("[data-dclose]").onclick = () => closeDrawer();
  return s;
}
function closeDrawer(now) { if (!drawerEl) return; const s = drawerEl; drawerEl = null; drawerCand = null; s.classList.remove("show"); setTimeout(() => s.remove(), now ? 0 : 280); }
let menu = null, menuAnchor = null;
function closeMenu() { if (menu) { menu.remove(); menu = null; } if (menuAnchor) { menuAnchor.classList.remove("open"); menuAnchor = null; } }
function openMenu(anchor, html, onPick) {
  if (menuAnchor === anchor) { closeMenu(); return; }
  closeMenu();
  const r = anchor.getBoundingClientRect(); menu = document.createElement("div"); menu.className = "pop2"; menu.innerHTML = html; document.body.appendChild(menu);
  const mw = menu.offsetWidth, mh = menu.offsetHeight;
  menu.style.left = Math.max(12, Math.min(innerWidth - mw - 12, r.left)) + "px";
  menu.style.top = (r.bottom + 6 + mh > innerHeight ? Math.max(12, r.top - mh - 6) : r.bottom + 6) + "px";
  anchor.classList.add("open"); menuAnchor = anchor;
  menu.addEventListener("click", e => { const it = e.target.closest("[data-pick]"); if (it && onPick) { const v = it.dataset.pick; closeMenu(); onPick(v); } });
  return menu;
}
document.addEventListener("click", e => { if (menu && !e.target.closest(".pop2") && !(menuAnchor && menuAnchor.contains(e.target))) closeMenu(); });
document.addEventListener("keydown", e => { if (e.key !== "Escape") return; closeMenu(); if (modals.length) closeModal(modals[modals.length - 1]); else closeDrawer(); });
const $ = (s, r) => (r || document).querySelector(s);

/* ---------- header ---------- */
function drawTop() {
  const j = job(), idx = JOBS_ALL.findIndex(x => x.id === jobId), n = JOBS_ALL.length;
  const prev = JOBS_ALL[(idx - 1 + n) % n], next = JOBS_ALL[(idx + 1) % n], nf = nFilters();
  $("#pt").innerHTML = `<h1 title="${esc(j.title)}">${esc(j.title)}</h1>`;
  $("#tools").innerHTML = `<div class="flip" role="group" aria-label="Switch pipeline"><button id="prevJob" aria-label="Previous: ${esc(prev.title)}" title="Previous: ${esc(prev.title)}">${ic("chevL", 16)}</button><span class="cnt">${idx + 1} / ${n}</span><button id="nextJob" aria-label="Next: ${esc(next.title)}" title="Next: ${esc(next.title)}">${ic("chevR", 16)}</button></div>
    <button class="xbtn ${nf ? "on" : ""}" id="filterBtn" aria-label="Filter candidates" aria-haspopup="menu">${ic("filter", 19)}<span class="xl">Filter</span>${nf ? `<span class="n">${nf}</span>` : ""}</button>
    <button class="xbtn" id="editRecBtn" aria-label="Edit recruitment">${ic("edit", 19)}<span class="xl">Edit recruitment</span></button>
    <button class="xbtn primary" id="addStageBtn" aria-label="Add stage">${ic("plus", 19)}<span class="xl">Add stage</span></button>`;
}
function filterMenu(btn) {
  const o = (arr, cur) => arr.map(([v, l]) => `<option value="${v}" ${String(v) === String(cur) ? "selected" : ""}>${l}</option>`).join("");
  const m = openMenu(btn, `<div class="fpad"><label>Min AI match</label><select class="in" data-f="ai">${o([[0, "Any"], [60, "60+"], [70, "70+"], [80, "80+"], [90, "90+"]], S.ai)}</select>
    <label>Min rating</label><select class="in" data-f="rate">${o([[0, "Any"], [1, "1+"], [2, "2+"], [3, "3+"], [4, "4+"], [5, "5"]], S.rate)}</select>
    <label>Source</label><select class="in" data-f="src">${o([["all", "All sources"], ...PS.SOURCES.map(s => [s, s])], S.src)}</select>
    <div class="ffoot"><button class="btn ghost" data-fclear>Clear</button><button class="btn blue" data-fapply>Filter</button></div></div>`, null);
  if (!m) return; m.classList.add("fmenu2");
  m.addEventListener("click", e => {
    if (e.target.closest("[data-fclear]")) { S.ai = 0; S.rate = 0; S.src = "all"; closeMenu(); redraw(); }
    else if (e.target.closest("[data-fapply]")) { S.ai = +m.querySelector('[data-f="ai"]').value; S.rate = +m.querySelector('[data-f="rate"]').value; S.src = m.querySelector('[data-f="src"]').value; closeMenu(); redraw(); }
  });
}
function editRecModal() {
  const j = job(), m = openModal(`<div class="mhead"><h2>Edit recruitment</h2><button class="mx" data-close aria-label="Close">×</button></div><div class="mbody"><div class="fgrid">
    <div class="fld f12" id="erT"><label>Title <em>*</em></label><input class="in" id="erTitle" value="${esc(j.title)}" maxlength="50"><div class="ferr">Please enter a title.</div></div>
    <div class="fld"><label>Vacancy</label><input class="in" type="number" min="${Math.max(1, j.hired)}" id="erVac" value="${j.vacancy}"></div><div class="fld"><label>End date</label><input class="in" type="date" id="erEnd" value="${j.end || ""}"></div>
    <div class="fld f12"><label>Interviewers</label><select class="in" id="erMgr" multiple style="height:104px;padding:6px">${PJ.employees.map(e => `<option ${j.managers.includes(e) ? "selected" : ""}>${esc(e)}</option>`).join("")}</select></div>
    <label class="chk f12"><input type="checkbox" id="erLi" ${j.accounts.length ? "checked" : ""}> Also post on LinkedIn</label><label class="chk f12"><input type="checkbox" id="erClosed" ${j.closed ? "checked" : ""}> Closed (stop accepting applications)</label>
  </div></div><div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="erSave">Save changes</button></div>`, "md");
  m.querySelector("#erSave").onclick = () => {
    const t = m.querySelector("#erTitle").value.trim(); if (!t) { m.querySelector("#erT").classList.add("err"); return; }
    const mg = [...m.querySelector("#erMgr").selectedOptions].map(o => o.value);
    j.title = t; j.vacancy = Math.max(+m.querySelector("#erVac").value || 1, j.hired); j.end = m.querySelector("#erEnd").value || j.end; if (mg.length) j.managers = mg;
    j.accounts = m.querySelector("#erLi").checked ? (j.accounts.length ? j.accounts : [PJ.linkedinAccounts[0]]) : []; j.closed = m.querySelector("#erClosed").checked;
    closeModal(m); toast("Recruitment updated"); redraw();
  };
}function drawBrief() {
  const j = job(), pct = j.vacancy ? Math.min(100, j.hired / j.vacancy * 100) : 0, b = $("#brief");
  b.classList.toggle("show", !S.min);
  const stack = (list, label) => `<span class="pg" title="${label}">${label}<span class="faces">${list.slice(0, 5).map(x => `<span class="pav" data-tip="${esc(x)}" >${faceImg(x)}</span>`).join("")}${list.length > 5 ? `<span class="pav more" data-tip="${esc(list.slice(5).join(", "))}">+${list.length - 5}</span>` : ""}</span></span>`;
  b.innerHTML = `<div class="about2" id="about2">${j.description || "No description added yet."}</div>
    <div class="brow"><div class="vac" title="${j.hired} of ${j.vacancy} vacancies filled"><span class="l"><b>${j.hired}</b> filled</span><div class="bar ${pct >= 100 ? "good" : ""}"><i style="width:${pct}%"></i></div><span class="r"><b>${j.vacancy}</b> vacancies</span></div>
    ${stack(j.heads.length ? j.heads : j.managers, "Heads")}<div class="skl">${j.skills.map(s => `<span class="jtag">${esc(s)}</span>`).join("")}</div>${stack(j.managers, "Interviewers")}</div>`;
}

/* ---------- board ---------- */
function srcLogo(src) {
  const k = String(src || "").toLowerCase(); let inner;
  if (k === "linkedin") inner = liIcon();
  else if (k === "indeed") inner = '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#2164f3"/><circle cx="12" cy="6.6" r="1.9" fill="#fff"/><path d="M10.3 10.2h3.4V19h-3.4z" fill="#fff"/></svg>';
  else if (k === "naukri") inner = '<b class="nk">N</b>';
  else if (k === "website") inner = ic("globe", 16); else if (k === "referral") inner = ic("userplus", 16); else if (k === "email") inner = ic("mail", 16); else inner = ic("file", 16);
  return `<span class="slogo" title="Source: ${esc(src)}">${inner}</span>`;
}
/* AI resume match as a small progress ring inside the card (replaces the old corner ribbon) */
const ribbon = n => `<span class="aiscore ${n >= 80 ? "ai-hi" : n >= 70 ? "ai-mid" : "ai-lo"}" style="--p:${n}" title="AI resume match: ${n} of 100"><b>${n}</b></span>`;
function cardHTML(c) {
  const st = typeOf(c), picked = S.sel.has(c.id);
  return `<div class="pc ${picked ? "sel" : ""}" draggable="true" data-id="${c.id}" tabindex="0">
    <label class="ck"><input type="checkbox" data-sel="${c.id}" ${picked ? "checked" : ""} aria-label="Select ${esc(c.name)}"></label>
    <div class="top">${av(c.name)}<div class="who"><b>${esc(c.name)}</b>${st === "hired" ? '<span class="hbadge">Hired</span>' : ""}</div></div>${ribbon(c.ai)}
    <div class="meta"><span class="em" title="${esc(c.email)}">${ic("mail", 14)}<span>${esc(c.email)}</span></span>${srcLogo(c.source)}</div>
    ${st === "cancelled" ? `<div class="rj">${esc(c.reason || "Rejected")}</div>` : ""}
    <div class="foot"><span class="when" title="Applied on ${fmtDate(c.applied)}">${shortDate(c.applied)}</span><span class="qa">
      <button data-q="sched" title="Schedule interview" aria-label="Schedule interview">${ic("calendar", 15)}</button><button data-q="loi" title="Send LOI" aria-label="Send LOI">${ic("send", 15)}</button>
      <button data-q="docs" title="Document request" aria-label="Document request">${ic("file", 15)}</button><button data-q="status" title="Update status" aria-label="Update status">${ic("updown", 15)}</button>
      <button data-q="note" title="Chat and notes" aria-label="Chat and notes">${ic("chat", 15)}</button></span></div></div>`;
}
function laneHTML(st, isRej) {
  const all = (isRej ? jobCands().filter(c => typeOf(c) === "cancelled") : jobCands().filter(c => c.stage === st.key)).filter(vis), lim = S.more[st.key] || 6, mini = isRej && !S.rej;
  return `<section class="lane ${mini ? "mini" : ""}" style="--sc:${st.color}" data-stage="${st.key}">
    <div class="lane-head" ${isRej ? 'data-togrej="1"' : ""}><span class="n">${all.length}</span><b>${esc(st.name)}</b>${isRej ? "" : `<button class="gear" data-smenu="${st.key}" title="Stage actions" aria-label="Actions for ${esc(st.name)}" aria-haspopup="menu">${ic("gear", 16)}</button>`}</div>
    <div class="lane-cards">${all.slice(0, lim).map(cardHTML).join("") || `<div class="lane-empty">${isRej ? "Drop here to reject" : "Drop candidates here"}</div>`}</div>
    ${all.length > lim ? `<button class="lane-more" data-more="${st.key}">Show ${Math.min(6, all.length - lim)} more of ${all.length - lim}</button>` : ""}</section>`;
}
function drawBoard() {
  if (!jobCands().length) { $("#out").innerHTML = `<div class="empty2">No candidates in this recruitment yet.<div style="margin-top:14px"><button class="btn blue" data-empty="add">${ic("plus", 16)} Add candidate</button></div></div>`; return; }
  const keep = $("#board") ? $("#board").scrollLeft : 0;
  $("#out").innerHTML = `<div class="board" id="board">${laneStages().map(s => laneHTML(s, false)).join("")}${laneHTML(rejStage(), true)}</div>`;
  const b = $("#board"); b.scrollLeft = keep; fitBoard();
}
function fitBoard() { const b = $("#board"); if (b) b.style.height = Math.max(320, innerHeight - b.getBoundingClientRect().top - 14) + "px"; }
addEventListener("resize", fitBoard);
function drawBulk() {
  const n = S.sel.size, b = $("#bulk"); b.classList.toggle("show", n > 0);
  b.innerHTML = `<b>${n} selected</b><button data-b="move">Move to ${ic("down", 14)}</button><button data-b="mail">${ic("mail", 14)} Send mail</button><button data-b="reject">${ic("x", 14)} Reject</button><button class="x" data-b="clear" aria-label="Clear selection">${ic("x", 14)}</button>`;
}
function redraw() { syncFilled(); drawTop(); drawBrief(); drawBoard(); drawBulk(); }

/* ---------- moving candidates ---------- */
const guard = () => { if (closed()) { toast("This recruitment is closed. Reopen it first."); return true; } return false; };
const cand = id => PS.cands.find(c => c.id === id);
function moveTo(ids, key, extra) {
  const st = stageByKey(key); if (!st) return;
  ids.forEach(id => { const c = cand(id); c.stage = key; c.hist.push({ t: st.type === "cancelled" ? "Rejected: " + ((extra && extra.reason) || "Not a good fit") : "Moved to " + st.name, at: TODAY }); if (st.type === "cancelled") c.reason = (extra && extra.reason) || "Not a good fit"; });
  syncFilled();
  toast(ids.length === 1 ? `${cand(ids[0]).name} moved to ${st.name}` : `${ids.length} candidates moved to ${st.name}${st.type === "hired" ? `. ${job().hired} of ${job().vacancy} filled` : ""}`);
  S.sel.clear(); redraw(); if (drawerCand) fillDrawer();
}
function requestMove(ids, key) {
  if (guard()) { redraw(); return; }
  const st = stageByKey(key); if (!st) return;
  const cur = ids.filter(id => cand(id).stage !== key); if (!cur.length) { redraw(); return; }
  if (st.type === "cancelled") { rejectModal(cur); return; }
  if (st.type === "interview") { scheduleModal(cur[0], () => moveTo([cur[0]], key)); return; }
  moveTo(cur, key);
}

/* ---------- modals ---------- */
const opts = (arr, sel) => arr.map(x => `<option ${x === sel ? "selected" : ""}>${esc(x)}</option>`).join("");
function scheduleModal(cid, done) {
  const c = cand(cid);
  const m = openModal(`<div class="mhead"><div><h2>Schedule interview</h2><p>${esc(c.name)} · ${esc(job().title)}</p></div><button class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody"><div class="fgrid">
      <div class="fld f12"><label>Round</label><input class="in" id="sRound" value="${typeOf(c) === "interview" ? "Technical round 2" : "Technical round 1"}"></div>
      <div class="fld"><label>Date</label><input class="in" id="sDate" type="date" value="2026-10-19"></div><div class="fld"><label>Time</label><input class="in" id="sTime" type="time" value="11:00"></div>
      <div class="fld"><label>Mode</label><select class="in" id="sMode"><option>Video call</option><option>On-site</option><option>Phone</option></select></div>
      <div class="fld"><label>Length</label><select class="in" id="sDur"><option>30 min</option><option selected>45 min</option><option>60 min</option></select></div>
      <div class="fld f12"><label>Interviewers</label><select class="in" id="sWho" multiple style="height:96px;padding:6px">${PJ.employees.map(e => `<option ${job().managers.includes(e) ? "selected" : ""}>${esc(e)}</option>`).join("")}</select></div>
    </div></div><div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="sSave">Send invite</button></div>`);
  m.querySelector("#sSave").onclick = () => {
    const who = [...m.querySelector("#sWho").selectedOptions].map(o => o.value); if (!who.length) { toast("Pick at least one interviewer"); return; }
    const round = m.querySelector("#sRound").value || "Interview";
    INTERVIEWS.push({ cand: c.id, round, date: m.querySelector("#sDate").value, time: m.querySelector("#sTime").value, mode: m.querySelector("#sMode").value, who, status: "Scheduled" });
    c.hist.push({ t: "Interview scheduled: " + round, at: TODAY }); c.mail = "Interview invitation sent"; closeModal(m);
    if (done) done(); else { toast("Invite sent to " + c.name); redraw(); if (drawerCand) fillDrawer(); }
  };
  m.addEventListener("mousedown", e => { if (e.target === m && done) redraw(); }); m.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => { if (done) redraw(); }));
}
function rejectModal(ids) {
  const m = openModal(`<div class="mhead"><h2>Reject ${ids.length === 1 ? esc(cand(ids[0]).name) : ids.length + " candidates"}?</h2><button class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody"><div class="fgrid"><div class="fld f12"><label>Reason</label><select class="in" id="rReason">${opts(PS.REASONS, "")}</select></div>
    <div class="fld f12"><label>Note (optional)</label><textarea class="textarea" id="rNote"></textarea></div>
    <label class="chk f12"><input type="checkbox" id="rMail"> Send a rejection mail</label></div></div>
    <div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn danger" id="rSave">Reject</button></div>`, "md");
  m.querySelector("#rSave").onclick = () => { const reason = m.querySelector("#rReason").value; if (m.querySelector("#rMail").checked) ids.forEach(id => { cand(id).mail = "Rejection mail sent"; }); closeModal(m); moveTo(ids, rejStage().key, { reason }); };
  m.addEventListener("mousedown", e => { if (e.target === m) redraw(); }); m.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", redraw));
}
function mailModal(ids, tpl = "invite") {
  const names = ids.map(id => cand(id).name), T = PS.TEMPLATES;
  const fill = (k, nm) => T[k][1].replace("{name}", nm).replace("{job}", job().title), first = names.length === 1 ? names[0].split(" ")[0] : "there";
  const m = openModal(`<div class="mhead"><h2>Send mail</h2><button class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody"><div class="fgrid">
      <div class="fld f12"><label>To</label><div style="display:flex;gap:6px;flex-wrap:wrap">${names.map(n => `<span class="ms-chip" style="padding-right:10px">${esc(n)}</span>`).join("")}</div></div>
      <div class="fld"><label>Template</label><select class="in" id="mTpl">${Object.keys(T).map(k => `<option value="${k}" ${k === tpl ? "selected" : ""}>${T[k][0]}</option>`).join("")}</select></div>
      <div class="fld"><label>Subject</label><input class="in" id="mSub" value="${esc(T[tpl][0])} · ${esc(job().title)}"></div>
      <div class="fld f12"><label>Message</label><textarea class="textarea" id="mBody" style="min-height:170px">${esc(fill(tpl, first))}</textarea>${names.length > 1 ? '<div style="color:var(--muted);font-size:.76rem;margin-top:4px">{name} is replaced for each person.</div>' : ""}</div>
    </div></div><div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="mSend">${ic("send", 15)} Send</button></div>`, "md");
  m.querySelector("#mTpl").onchange = e => { const k = e.target.value; m.querySelector("#mSub").value = T[k][0] + " · " + job().title; m.querySelector("#mBody").value = fill(k, first); };
  m.querySelector("#mSend").onclick = () => { const k = m.querySelector("#mTpl").value; ids.forEach(id => { const c = cand(id); c.mail = T[k][0] + " sent"; c.hist.push({ t: "Mail sent: " + T[k][0], at: TODAY }); }); closeModal(m); toast("Mail sent to " + (ids.length === 1 ? names[0] : ids.length + " candidates")); redraw(); if (drawerCand) fillDrawer(); };
}
function noteModal(cid) {
  const c = cand(cid), m = openModal(`<div class="mhead"><h2>Add note for ${esc(c.name)}</h2><button class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody"><textarea class="textarea" id="nText" placeholder="What should the team know?" style="min-height:120px"></textarea></div><div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="nSave">Save note</button></div>`, "sm");
  m.querySelector("#nText").focus();
  m.querySelector("#nSave").onclick = () => { const t = m.querySelector("#nText").value.trim(); if (!t) return; c.notes.unshift({ by: "Priya Sharma", at: TODAY, text: t }); closeModal(m); toast("Note added"); if (drawerCand) fillDrawer(); };
}
function addCandModal(stageKey) {
  if (guard()) return;
  const m = openModal(`<div class="mhead"><h2>Add candidate</h2><button class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody"><div class="fgrid">
      <div class="fld" id="cnF"><label>Full name <em>*</em></label><input class="in" id="cName"><div class="ferr">Please enter a name.</div></div><div class="fld"><label>Email</label><input class="in" id="cMail" type="email"></div>
      <div class="fld"><label>Mobile</label><input class="in" id="cPhone"></div><div class="fld"><label>Source</label><select class="in" id="cSrc">${opts(PS.SOURCES, "Website")}</select></div>
      <div class="fld"><label>Stage</label><select class="in" id="cStage">${laneStages().map(s => `<option value="${s.key}" ${s.key === stageKey ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select></div>
      <div class="fld"><label>Resume</label><input class="in" type="file" style="padding-top:7px"></div>
    </div></div><div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="cSave">Add candidate</button></div>`, "md");
  m.querySelector("#cSave").onclick = () => {
    const n = m.querySelector("#cName").value.trim(); if (!n) { m.querySelector("#cnF").classList.add("err"); return; }
    const id = Math.max(...PS.cands.map(c => c.id)) + 1;
    PS.cands.push({ id, job: jobId, name: n, email: m.querySelector("#cMail").value || "not.set@mail.com", phone: m.querySelector("#cPhone").value || "Not set", source: m.querySelector("#cSrc").value, applied: TODAY, ai: 62 + (id * 7) % 30, rating: 0, stage: m.querySelector("#cStage").value, exp: 0, loc: "Not set", notice: "Not set", ctc: "Not set", skills: [], reason: "", mail: "", notes: [], hist: [{ t: "Added by Priya Sharma", at: TODAY }] });
    closeModal(m); toast(n + " added"); redraw();
  };
}
function stageModal(key) {
  const st = key ? stageByKey(key) : null, TYPES = [["initial", "Initial"], ["test", "Test"], ["interview", "Interview"], ["offer", "Offer"], ["hired", "Hired"]];
  const m = openModal(`<div class="mhead"><h2>${st ? "Edit stage" : "Add stage"}</h2><button class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody"><div class="fgrid"><div class="fld f12" id="gnF"><label>Stage name <em>*</em></label><input class="in" id="gName" value="${esc(st ? st.name : "")}" placeholder="e.g. Portfolio review"><div class="ferr">Please enter a name.</div></div>
    ${st ? "" : `<div class="fld"><label>Stage type</label><select class="in" id="gType">${TYPES.map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select></div><div class="fld"><label>Place after</label><select class="in" id="gAfter">${laneStages().map(s => `<option value="${s.key}">${esc(s.name)}</option>`).join("")}</select></div>`}
    <div class="fld f12"><label>Stage managers</label><select class="in" id="gMgr" multiple style="height:96px;padding:6px">${PJ.employees.map(e => `<option ${(st ? st.mgr : job().managers).includes(e) ? "selected" : ""}>${esc(e)}</option>`).join("")}</select>
    <div style="color:var(--muted);font-size:.76rem;margin-top:4px">Managers are notified when a candidate enters this stage.</div></div></div></div>
    <div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="gSave">${st ? "Save stage" : "Add stage"}</button></div>`, "sm");
  m.querySelector("#gSave").onclick = () => {
    const n = m.querySelector("#gName").value.trim(); if (!n) { m.querySelector("#gnF").classList.add("err"); return; }
    let mg = [...m.querySelector("#gMgr").selectedOptions].map(o => o.value); if (!mg.length) mg = ["Priya Sharma"];
    if (st) { st.name = n; st.mgr = mg; }
    else { const type = m.querySelector("#gType").value, arr = stages(), at = arr.findIndex(s => s.key === m.querySelector("#gAfter").value) + 1; arr.splice(at, 0, { key: "s" + Date.now(), name: n, type, color: PS.TYPE_COLOR[type], mgr: mg }); }
    closeModal(m); toast(st ? "Stage saved" : "Stage added"); redraw();
  };
}
/* ---------- candidate drawer ---------- */
function fillDrawer() {
  const d = drawerEl; if (!d || !drawerCand) return;
  const c = cand(drawerCand), st = typeOf(c), lanes = laneStages(), idx = lanes.findIndex(s => s.key === c.stage), P = PS.fillProfile(c);
  const lpa = n => (n / 100000).toFixed(1).replace(/\.0$/, "") + " LPA";
  const steps = lanes.map((s, n) => `<button class="pstep ${st !== "cancelled" && s.key === c.stage ? "now" : st !== "cancelled" && n < idx ? "done" : ""}" data-go="${s.key}" title="Move to ${esc(s.name)}"><i>${st !== "cancelled" && n < idx ? ic("check", 13) : n + 1}</i><span>${esc(s.name)}</span></button>`).join("");
  const events = [...c.hist.map(h => ({ t: h.t, at: h.at })), ...c.notes.map(n => ({ t: "Note: " + n.text, at: n.at }))].sort((a, b) => a.at < b.at ? 1 : -1);
  d.querySelector(".dh > div").innerHTML = `<div class="dh2">${av(c.name)}<div style="min-width:0"><div class="nm"><h2>${esc(c.name)}</h2><span class="aib ${c.ai >= 80 ? "hi" : c.ai >= 70 ? "mid" : "lo"}" title="AI match">${ic("spark", 13)}${c.ai}%</span></div><div class="contact"><span>${ic("mail", 14)}${esc(c.email)}</span><span>${ic("phone", 14)}${esc(c.phone)}</span></div></div></div>`;
  d.querySelector(".db").innerHTML = `
    <div class="dsec first"><h4>Pipeline: ${esc(job().title)}</h4>${st === "cancelled" ? `<div class="rjbar"><span><b>Rejected:</b> ${esc(c.reason || "Not a good fit")}</span><button class="btn ghost" data-go="${lanes[0].key}">Reopen</button></div>` : `<div class="psteps">${steps}</div>`}</div>
    <div class="dsec"><div class="facts"><div class="full"><small>Location</small><b>${esc(`${P.address}, ${P.state}, ${P.country} - ${P.zip}`)}</b></div><div><small>Notice period</small><b>${esc(c.notice)}</b></div><div><small>Experience</small><b>${c.exp} yrs</b></div><div><small>Current salary</small><b>${lpa(P.currentSalary)}</b></div><div><small>Expected salary</small><b>${lpa(P.expectedSalary)}</b></div><div class="full"><small>Reason to leave</small><b class="why">${esc(P.reasonToLeave)}</b></div></div></div>
    <div class="dsec"><h4>History</h4><div class="tline">${events.map(h => `<div><b>${esc(h.t)}</b><small>${fmtDate(h.at)}</small></div>`).join("")}</div></div>`;
  d.querySelector(".df").innerHTML = `<button class="xbtn fb dng" data-d="reject" aria-label="Reject" ${st === "cancelled" ? "hidden" : ""}>${ic("x", 18)}<span class="xl">Reject</span></button><span class="fsp"></span>
    <button class="xbtn fb" data-d="sched" aria-label="Schedule interview">${ic("calendar", 18)}<span class="xl">Schedule interview</span></button>
    <button class="xbtn fb" data-d="mail" aria-label="Send mail">${ic("mail", 18)}<span class="xl">Send mail</span></button>
    <button class="xbtn fb" data-d="offer" aria-label="Send LOI">${ic("send", 18)}<span class="xl">Send LOI</span></button>
    <button class="xbtn fb" data-d="docs" aria-label="Request documents">${ic("file", 18)}<span class="xl">Request documents</span></button>
    <button class="xbtn fb" data-d="note" aria-label="Chat and notes">${ic("chat", 18)}<span class="xl">Chat &amp; Notes</span></button>
    <button class="btn blue" data-d="profile">Full profile</button>`;
}
function openCand(id) {
  const d = openDrawer("", "", ""); drawerCand = id; fillDrawer();
  d.querySelector(".drawer").style.width = "min(520px, calc(100% - 24px))";
  d.addEventListener("click", e => {
    const g = e.target.closest("[data-go]"); if (g) { requestMove([id], g.dataset.go); return; }
    const a = e.target.closest("[data-d]"); if (!a) return;
    ({ sched: () => scheduleModal(id), mail: () => mailModal([id], "custom"), offer: () => mailModal([id], "offer"), docs: () => mailModal([id], "docs"), note: () => noteModal(id), reject: () => rejectModal([id]), profile: () => { location.href = "candidate-profile.html?id=" + id; } })[a.dataset.d]();
  });
}
/* ---------- page ---------- */
function flip(dir) {
  const n = JOBS_ALL.length, i = JOBS_ALL.findIndex(j => j.id === jobId); jobId = JOBS_ALL[(i + dir + n) % n].id;
  S.sel.clear(); S.more = {}; try { history.replaceState(null, "", "?job=" + jobId); } catch {} redraw();
}
function renderPipeline() {
  document.getElementById("content").innerHTML = `<header class="ptop pnav"><div class="pt" id="pt"></div><label class="xsearch" id="xs">${ic("search", 19)}<input id="q" type="search" placeholder="Search candidates" aria-label="Search candidates"></label><div class="pacts" id="tools"></div></header><div class="brief" id="brief"></div><div id="out"></div><div class="bulkbar2" id="bulk"></div>`;
  redraw();
  const out = $("#out"), tools = $("#tools");
  tools.addEventListener("click", e => {
    if (e.target.closest("#prevJob")) flip(-1); else if (e.target.closest("#nextJob")) flip(1);
    else if (e.target.closest("#filterBtn")) { e.stopPropagation(); filterMenu($("#filterBtn")); }
    else if (e.target.closest("#addStageBtn")) stageModal(null);
    else if (e.target.closest("#editRecBtn")) editRecModal();
  });
  $("#pt").addEventListener("click", e => { if (e.target.closest("#prevJob")) flip(-1); else if (e.target.closest("#nextJob")) flip(1); });
  const qi = $("#q"); $("#xs").addEventListener("click", () => qi.focus()); qi.addEventListener("input", () => { S.q = qi.value.toLowerCase(); drawBoard(); });
  $("#brief").addEventListener("click", () => {});
  /* board interactions */
  out.addEventListener("click", e => {
    const ck = e.target.closest("[data-sel]"); if (ck) { const id = +ck.dataset.sel; ck.checked ? S.sel.add(id) : S.sel.delete(id); drawBoard(); drawBulk(); return; }
    if (e.target.closest(".ck")) return;
    const sm = e.target.closest("[data-smenu]");
    if (sm) { e.stopPropagation(); const key = sm.dataset.smenu; openMenu(sm, `<button class="item" data-pick="add">${ic("plus", 16)}Add candidate</button><button class="item" data-pick="edit">${ic("edit", 16)}Edit stage</button>`, v => v === "add" ? addCandModal(key) : stageModal(key)); return; }
    const mo = e.target.closest("[data-more]"); if (mo) { S.more[mo.dataset.more] = (S.more[mo.dataset.more] || 6) + 6; drawBoard(); return; }
    const em = e.target.closest("[data-empty]"); if (em) { addCandModal(); return; }
    const q = e.target.closest("[data-q]");
    if (q) {
      const id = +q.closest(".pc").dataset.id;
      if (q.dataset.q === "sched") scheduleModal(id); else if (q.dataset.q === "loi") mailModal([id], "offer"); else if (q.dataset.q === "docs") mailModal([id], "docs"); else if (q.dataset.q === "note") noteModal(id);
      else if (q.dataset.q === "status") openMenu(q, stages().map(s => `<button class="item" data-pick="${s.key}"><span style="width:9px;height:9px;border-radius:50%;background:${s.color}"></span>${esc(s.name)}</button>`).join(""), k => requestMove([id], k));
      return;
    }
    const th = e.target.closest("[data-togrej]"); if (th) { S.rej = !S.rej; drawBoard(); return; }
    const lane = e.target.closest(".lane.mini"); if (lane) { S.rej = true; drawBoard(); return; }
    const card = e.target.closest(".pc"); if (card) openCand(+card.dataset.id);
  });
  out.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList.contains("pc")) openCand(+e.target.dataset.id); });
  /* drag and drop between lanes */
  let dragId = null;
  out.addEventListener("dragstart", e => { const c = e.target.closest(".pc"); if (!c) return; dragId = +c.dataset.id; c.classList.add("drag"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(dragId)); });
  out.addEventListener("dragend", () => { dragId = null; out.querySelectorAll(".drag, .over").forEach(x => x.classList.remove("drag", "over")); });
  out.addEventListener("dragover", e => { const l = e.target.closest(".lane"); if (l && dragId) { e.preventDefault(); out.querySelectorAll(".lane.over").forEach(x => x !== l && x.classList.remove("over")); l.classList.add("over"); } });
  out.addEventListener("drop", e => {
    const l = e.target.closest(".lane"); if (!l || dragId == null) return; e.preventDefault();
    const key = l.classList.contains("rej") || l.dataset.stage === rejStage().key ? rejStage().key : l.dataset.stage, ids = S.sel.has(dragId) ? [...S.sel] : [dragId];
    dragId = null; requestMove(ids, key);
  });
  /* bulk bar */
  $("#bulk").addEventListener("click", e => {
    const b = e.target.closest("[data-b]"); if (!b) return; const ids = [...S.sel];
    if (b.dataset.b === "clear") { S.sel.clear(); drawBoard(); drawBulk(); }
    else if (b.dataset.b === "mail") mailModal(ids, "invite");
    else if (b.dataset.b === "reject") { if (!guard()) rejectModal(ids); }
    else if (b.dataset.b === "move") openMenu(b, laneStages().map(s => `<button class="item" data-pick="${s.key}"><span style="width:9px;height:9px;border-radius:50%;background:${s.color}"></span>${esc(s.name)}</button>`).join(""), k => requestMove(ids, k));
  });
}
window.PAGE_RENDER = renderPipeline;
