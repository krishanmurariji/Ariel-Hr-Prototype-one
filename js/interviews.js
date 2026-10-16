/* Interview page: a full week calendar (time grid). Click an interview to see its details and edit or cancel it,
   click an empty slot to schedule a new one. Records come from PIPE.interviewsOf (js/profile-data.js), so they match
   each candidate's profile. */
MODULES[1].active = "Interview";
Object.assign(ICONS, {
  video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/>',
  today: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M12 14v2"/>',
});
const IV = PS.cands.flatMap(c => PS.interviewsOf(c)).map((i, k) => ({ ...i, id: k + 1 }));
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], H0 = 8, H1 = 19, RH = 56, NOW = "11:45";
const TONE = { Scheduled: "info", Completed: "good", Cancelled: "bad" }, CLS = { Scheduled: "", Completed: "good", Cancelled: "bad" }, DOT = { Scheduled: "#2563eb", Completed: "#16a34a", Cancelled: "#dc2626" };
const mondayOf = iso => { const d = new Date(iso + "T12:00:00"), k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return d.toISOString().slice(0, 10); };
const shift = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const S = { f: "All", q: "", week: mondayOf(TODAY) };
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmtT = t => { const [h, m] = t.split(":").map(Number); return `${String(((h + 11) % 12) + 1).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
const endT = i => { const e = mins(i.t24) + (parseInt(i.dur) || 45); return `${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}`; };
const longDate = iso => new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const weekLabel = () => { const a = new Date(S.week + "T12:00:00"), b = new Date(shift(S.week, 6) + "T12:00:00"), m = d => d.toLocaleDateString("en-GB", { month: "short" }); return a.getMonth() === b.getMonth() ? `${a.getDate()} – ${b.getDate()} ${m(b)} ${b.getFullYear()}` : `${a.getDate()} ${m(a)} – ${b.getDate()} ${m(b)} ${b.getFullYear()}`; };
const modeIcon = m => m === "Video call" ? ic("video", 16) : m === "Phone" ? ic("phone", 16) : ic("pin", 16);

const visible = () => IV.filter(i => (S.f === "All" || i.status === S.f) && (!S.q || (cand(i.cand).name + " " + i.round + " " + jobOf(cand(i.cand)).title).toLowerCase().includes(S.q)));

/* ---------- drawer (event details) ---------- */
let drawerEl = null;
function openDrawer(title, body, foot) {
  closeDrawer(true);
  const s = document.createElement("div"); s.className = "dscrim";
  s.innerHTML = `<aside class="drawer" role="dialog" aria-modal="true"><div class="dh"><h2>${title}</h2><button class="mx" data-dclose aria-label="Close">×</button></div><div class="db">${body}</div><div class="df">${foot}</div></aside>`;
  document.body.appendChild(s); drawerEl = s; requestAnimationFrame(() => s.classList.add("show"));
  s.addEventListener("mousedown", e => { if (e.target === s) closeDrawer(); }); s.querySelector("[data-dclose]").onclick = () => closeDrawer();
  return s;
}
function closeDrawer(now) { if (!drawerEl) return; const s = drawerEl; drawerEl = null; s.classList.remove("show"); setTimeout(() => s.remove(), now ? 0 : 280); }
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modals.length) closeDrawer(); });

function eventDrawer(i) {
  const c = cand(i.cand), j = jobOf(c), scheduled = i.status === "Scheduled";
  const body = `<div class="pcard2">${av(c.name)}<div><b>${esc(c.name)}</b><small>${esc(j.title)}</small></div></div>
    <div style="margin:0 0 6px"><span class="st ${TONE[i.status]}">${i.status}</span></div>
    <div class="evrow"><span>Round</span><div>${esc(i.round)}</div></div>
    <div class="evrow"><span>Date</span><div>${longDate(i.date)}</div></div>
    <div class="evrow"><span>Time</span><div>${fmtT(i.t24)} – ${fmtT(endT(i))}<small>${i.dur}</small></div></div>
    <div class="evrow"><span>Mode</span><div><span class="mode">${modeIcon(i.mode)}${i.mode}</span></div></div>
    <div class="evrow"><span>Interviewers</span><div>${i.who.map(n => `<div class="whoi">${av(n)}<span>${esc(n)}</span></div>`).join("")}</div></div>`;
  const d = openDrawer(esc(c.name.split(" ")[0]) + "'s interview", body, `${scheduled ? `<button class="btn danger" id="evCancel">${ic("x", 16)} Cancel</button>` : ""}<button class="btn ghost" id="evProfile" style="margin-left:auto">${ic("user", 16)} View profile</button>${scheduled ? `<button class="btn blue" id="evEdit">${ic("edit", 16)} Edit</button>` : ""}`);
  d.querySelector("#evProfile").onclick = () => { location.href = "candidate-profile.html?id=" + c.id; };
  if (scheduled) {
    d.querySelector("#evEdit").onclick = () => { closeDrawer(); setTimeout(() => scheduleModal(i), 220); };
    d.querySelector("#evCancel").onclick = () => confirmBox("Cancel this interview?", `${esc(c.name)} will be told that the ${esc(i.round)} on ${shortDate(i.date)} at ${fmtT(i.t24)} is cancelled.`, "Cancel interview", true, () => { i.status = "Cancelled"; closeDrawer(); drawAll(); toast("Interview cancelled"); });
  }
}

/* ---------- schedule / edit ---------- */
function scheduleModal(src) {
  const edit = !!src && !!src.id, pre = src || {}, pool = PS.cands.filter(c => ["initial", "test", "interview"].includes(c.stage) && !c.archived).slice(0, 60);
  if (edit && !pool.some(c => c.id === pre.cand)) pool.unshift(cand(pre.cand));
  const m = openModal(`<div class="mhead"><h2>${edit ? "Edit interview" : "Schedule interview"}</h2><button class="mx" data-close aria-label="Close">×</button></div><div class="mbody"><div class="fgrid">
    <div class="fld f12"><label>Candidate</label><select class="in" id="sCand">${pool.map(c => `<option value="${c.id}" ${pre.cand === c.id ? "selected" : ""}>${esc(c.name)} · ${esc(jobOf(c).title)}</option>`).join("")}</select></div>
    <div class="fld"><label>Date</label><input class="in" type="date" id="sDate" value="${pre.date || shift(S.week, 0)}"></div><div class="fld"><label>Time</label><input class="in" type="time" id="sTime" value="${pre.t24 || "11:00"}"></div>
    <div class="fld"><label>Length</label><select class="in" id="sDur">${["30 min", "45 min", "60 min", "90 min"].map(x => `<option ${(pre.dur || "45 min") === x ? "selected" : ""}>${x}</option>`).join("")}</select></div>
    <div class="fld"><label>Mode</label><select class="in" id="sMode">${["Video call", "On-site", "Phone"].map(x => `<option ${pre.mode === x ? "selected" : ""}>${x}</option>`).join("")}</select></div>
    <div class="fld f12"><label>Round</label><input class="in" id="sRound" placeholder="Technical round 1" value="${esc(pre.round || "")}"></div>
    <div class="fld f12"><label>Interviewers</label><select class="in" id="sWho" multiple style="height:104px;padding:6px">${PJ.employees.map(e => `<option ${(pre.who || []).includes(e) ? "selected" : ""}>${esc(e)}</option>`).join("")}</select></div>
  </div></div><div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="sGo">${edit ? "Save changes" : "Send invites"}</button></div>`, "md");
  m.querySelector("#sGo").onclick = () => {
    const who = [...m.querySelector("#sWho").selectedOptions].map(o => o.value); if (!who.length) { toast("Pick at least one interviewer"); return; }
    const t24 = m.querySelector("#sTime").value || "11:00";
    const data = { cand: +m.querySelector("#sCand").value, round: m.querySelector("#sRound").value || "Interview", date: m.querySelector("#sDate").value, t24, time: fmtT(t24), dur: m.querySelector("#sDur").value, mode: m.querySelector("#sMode").value, who, status: "Scheduled" };
    if (edit) Object.assign(src, data); else IV.push({ id: Math.max(0, ...IV.map(x => x.id)) + 1, ...data });
    S.week = mondayOf(data.date); closeModal(m); drawAll(); toast(edit ? "Interview updated" : "Invites sent");
  };
}

/* ---------- calendar ---------- */
function layout(items) {                       // side by side when interviews overlap
  const ev = items.map(i => ({ i, s: mins(i.t24), e: mins(i.t24) + (parseInt(i.dur) || 45) })).sort((a, b) => a.s - b.s), out = []; let cluster = [], end = -1;
  const flush = () => { const lanes = []; cluster.forEach(x => { let k = lanes.findIndex(le => le <= x.s); if (k < 0) { k = lanes.length; lanes.push(0); } lanes[k] = x.e; x.lane = k; }); cluster.forEach(x => { x.lanes = lanes.length; out.push(x); }); cluster = []; };
  ev.forEach(x => { if (cluster.length && x.s >= end) { flush(); end = -1; } cluster.push(x); end = Math.max(end, x.e); }); if (cluster.length) flush();
  return out;
}
function drawCal() {
  const list = visible(), days = DAYS.map((d, n) => { const iso = shift(S.week, n); return { iso, d, num: +iso.slice(8), items: list.filter(i => i.date === iso) }; });
  const hours = Array.from({ length: H1 - H0 + 1 }, (_, k) => H0 + k), fmtH = h => (h % 12 || 12) + (h < 12 ? " AM" : " PM");
  const weekAll = IV.filter(i => i.date >= S.week && i.date <= shift(S.week, 6)), n = s => weekAll.filter(i => i.status === s).length;
  $("#calbar").innerHTML = `<b class="wkcount">${weekAll.length} interview${weekAll.length === 1 ? "" : "s"} this week</b>
    <div class="legend">${["Scheduled", "Completed", "Cancelled"].map(s => `<span><i style="background:${DOT[s]}"></i>${s} ${n(s)}</span>`).join("")}</div>`;
  // hint, hidden for now: "Click a time slot to schedule · click an interview for details"
  $("#cal").innerHTML = `<div class="cal"><div class="calh"><div></div>${days.map(x => `<div class="dh ${x.iso === TODAY ? "today" : ""}"><small>${x.d}</small><b>${x.num}</b></div>`).join("")}</div>
    <div class="calb" style="--rh:${RH}px"><div class="gut">${hours.map(h => `<span style="height:${RH}px">${fmtH(h)}</span>`).join("")}</div>
    ${days.map((x, k) => `<div class="col ${k > 4 ? "wknd" : ""} ${x.iso === TODAY ? "today" : ""}" data-date="${x.iso}" style="height:${hours.length * RH}px">${layout(x.items).map(({ i, lane, lanes }) => {
      const top = (mins(i.t24) - H0 * 60) / 60 * RH, len = Math.max(24, (parseInt(i.dur) || 45) / 60 * RH - 2), c = cand(i.cand), w = 100 / lanes;
      return `<div class="ev ${CLS[i.status]}" data-id="${i.id}" style="top:${top}px;height:${len}px;left:calc(${lane * w}% + 3px);width:calc(${w}% - 6px)" title="${esc(c.name)} · ${esc(i.round)} · ${fmtT(i.t24)}"><b>${esc(lanes >= 3 ? ini(c.name) : lanes > 1 ? c.name.split(" ")[0] : c.name)}</b>${len > 34 && lanes < 3 ? `<span>${lanes > 1 ? fmtT(i.t24).replace(" ", "") : fmtT(i.t24) + " · " + esc(i.round)}</span>` : ""}</div>`;
    }).join("")}${x.iso === TODAY ? `<div class="now" style="top:${(mins(NOW) - H0 * 60) / 60 * RH}px"></div>` : ""}</div>`).join("")}</div></div>`;
}
function drawChips() {
  const n = s => s === "All" ? IV.length : IV.filter(i => i.status === s).length;
  $("#chips").innerHTML = `<button class="sdrop" id="sdrop" aria-haspopup="menu" aria-label="Filter by status">${ic("filter", 19)}<span class="sx"><span class="sl">Status</span><b>${S.f}</b><span class="n">${n(S.f)}</span>${ic("down", 15)}</span>${S.f !== "All" ? `<i class="fdot2"></i>` : ""}</button>`;
}
function statusMenu(btn) {
  const n = s => s === "All" ? IV.length : IV.filter(i => i.status === s).length, dot = { All: "#98a2b3", ...DOT };
  openMenu(btn, ["All", "Scheduled", "Completed", "Cancelled"].map(s => `<button class="item ${S.f === s ? "on" : ""}" data-pick="${s}"><span style="width:9px;height:9px;border-radius:50%;background:${dot[s]}"></span>${s}<span class="tail">${n(s)}</span></button>`).join(""), v => { S.f = v; drawChips(); drawCal(); });
}
function fitCal() { const w = $("#calwrap"); if (w) w.style.maxHeight = Math.max(360, innerHeight - w.getBoundingClientRect().top - 12 - $(".calcard").offsetTop * 0) + "px"; }
const drawAll = () => { drawChips(); $("#weeklbl").textContent = weekLabel(); drawCal(); };

function renderInterviews() {
  document.getElementById("content").innerHTML = `
  <header class="phead"><h1>Interview</h1>
    <label class="xsearch" id="xs">${ic("search", 19)}<input id="q" type="search" placeholder="Search candidate or round" aria-label="Search interviews"></label>
    <div class="xtools"><span id="chips"></span>
      <div class="flip" role="group" aria-label="Switch week"><button id="prevWk" aria-label="Previous week">${ic("chevL", 16)}</button><span class="cnt" id="weeklbl"></span><button id="nextWk" aria-label="Next week">${ic("chevR", 16)}</button></div>
      <button class="xbtn primary" id="newBtn" aria-label="Schedule interview">${ic("plus", 19)}<span class="xl">Schedule interview</span></button></div></header>
  <section class="calcard"><div class="calbar" id="calbar"></div><div class="calwrap" id="calwrap"><div id="cal"></div></div></section>`;
  const q = $("#q"); $("#xs").addEventListener("click", () => q.focus());
  q.addEventListener("input", () => { S.q = q.value.toLowerCase(); drawCal(); });
  $("#prevWk").onclick = () => { S.week = shift(S.week, -7); drawAll(); }; $("#nextWk").onclick = () => { S.week = shift(S.week, 7); drawAll(); };
  $("#newBtn").onclick = () => scheduleModal({ date: S.week === mondayOf(TODAY) ? TODAY : S.week, t24: "11:00" });
  $("#chips").addEventListener("click", e => { const b = e.target.closest("#sdrop"); if (b) { e.stopPropagation(); statusMenu(b); } });
  $("#cal").addEventListener("click", e => {
    const ev = e.target.closest(".ev"); if (ev) { eventDrawer(IV.find(i => i.id === +ev.dataset.id)); return; }
    const col = e.target.closest(".col"); if (!col) return;
    const y = e.clientY - col.getBoundingClientRect().top, half = Math.floor(y / RH * 2) / 2, t = H0 + half, hh = Math.floor(t), mm = t % 1 ? "30" : "00";
    scheduleModal({ date: col.dataset.date, t24: `${String(hh).padStart(2, "0")}:${mm}` });
  });
  drawAll(); fitCal(); addEventListener("resize", fitCal);
  const w = $("#calwrap"); w.scrollTop = 0;
}
window.PAGE_RENDER = renderInterviews;
