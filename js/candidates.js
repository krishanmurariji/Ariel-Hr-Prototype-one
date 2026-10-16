/* Candidates list, based on D:\Offical\ariel-ui-redesign\candidates.html: search, filter, actions (export, bulk mail,
   document request, skill zone, archive, delete), grouped table with paging. Demo data: js/pipeline-data.js. */
MODULES[1].active = "Candidates";
const C = PS.cands;
const DEFAULTS = { src: "all", loc: "", exp: "0", rate: "0", from: "", to: "", job: "0", dept: "all", stage: "all", survey: "any", ai: "0", notice: "all", skill: "", active: "active", group: "none" };
let F = { ...DEFAULTS };
const S = { q: "", page: 1, per: 10, ids: new Set(), openSec: "cand" };
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);

/* ---------- filtering and grouping ---------- */
function matches(c) {
  const j = jobOf(c), hay = (c.name + " " + c.email + " " + c.skills.join(" ") + " " + j.title).toLowerCase();
  if (F.active === "active" && c.archived) return false; if (F.active === "archived" && !c.archived) return false;
  if (S.q && !hay.includes(S.q)) return false;
  if (F.src !== "all" && c.source !== F.src) return false;
  if (F.loc && !c.loc.toLowerCase().includes(F.loc.toLowerCase())) return false;
  if (c.exp < +F.exp || c.rating < +F.rate || c.ai < +F.ai) return false;
  if (F.from && c.applied < F.from) return false; if (F.to && c.applied > F.to) return false;
  if (F.job !== "0" && c.job !== +F.job) return false;
  if (F.dept !== "all" && deptOf(j) !== F.dept) return false;
  if (F.stage !== "all" && c.stage !== F.stage) return false;
  if (F.survey === "no") return false;                    // everyone in the demo has answered their survey
  if (F.notice !== "all" && c.notice !== F.notice) return false;
  if (F.skill && !c.skills.join(" ").toLowerCase().includes(F.skill.toLowerCase())) return false;
  return true;
}
const groupKey = c => F.group === "stage" ? stageOf(c.stage).name : F.group === "job" ? jobOf(c).title : F.group === "source" ? c.source : F.group === "dept" ? deptOf(jobOf(c)) : "";
const groupOrder = c => F.group === "stage" ? PS.STAGES.findIndex(s => s.key === c.stage) : 0;
const filtered = () => C.filter(matches).sort((a, b) => {
  if (F.group !== "none") { const o = groupOrder(a) - groupOrder(b); if (o) return o; const g = groupKey(a).localeCompare(groupKey(b)); if (g) return g; }
  return a.applied < b.applied ? 1 : -1;
});
const LABELS = { src: "Source", loc: "Location", from: "Applied from", to: "Applied to", dept: "Department", notice: "Notice", skill: "Skill" };
function chipText(k) {
  const v = F[k];
  if (k === "exp") return `Experience ${v}+ yrs`; if (k === "rate") return `Rating ${v}+`; if (k === "ai") return `AI match ${v}+`;
  if (k === "job") return "Opening: " + PJ.list.find(j => j.id === +v).title; if (k === "stage") return "Stage: " + stageOf(v).name;
  if (k === "active") return "Status: " + (v === "archived" ? "Archived" : "All"); if (k === "group") return "Group by " + { stage: "stage", job: "opening", source: "source", dept: "department" }[v];
  if (k === "survey") return "Survey answered: " + (v === "yes" ? "Yes" : "No");
  return LABELS[k] + ": " + v;
}
const activeKeys = () => Object.keys(DEFAULTS).filter(k => F[k] !== DEFAULTS[k]);

/* ---------- drawing ---------- */
function pagerHTML(pages) {
  const p = S.page; let list = [];
  if (pages <= 7) for (let i = 1; i <= pages; i++) list.push(i);
  else if (p <= 3) list = [1, 2, 3, "…", pages]; else if (p >= pages - 1) list = [1, "…", pages - 2, pages - 1, pages]; else list = [1, "…", p, "…", pages];
  return `<div class="pager2"><button data-pg="${p - 1}" ${p <= 1 ? "disabled" : ""} aria-label="Previous page">${ic("chevL", 15)}</button>${list.map(x => x === "…" ? '<span class="gap">…</span>' : `<button data-pg="${x}" class="${x === p ? "on" : ""}">${x}</button>`).join("")}<button data-pg="${p + 1}" ${p >= pages ? "disabled" : ""} aria-label="Next page">${ic("chevR", 15)}</button></div>`;
}
function drawBar() {
  const keys = activeKeys(), n = S.ids.size, fb = $("#filterBtn"), old = fb.querySelector(".fdot"); if (old) old.remove();
  if (keys.length) fb.insertAdjacentHTML("beforeend", `<span class="fdot">${keys.length}</span>`);
  $("#fbar").innerHTML = !keys.length && !n ? "" : (keys.length ? `<span class="lab">Filters:</span>${keys.map(k => `<span class="fchip2">${esc(chipText(k))}<button data-rm="${k}" aria-label="Remove filter">${ic("x", 12)}</button></span>`).join("")}<button class="lnk2" data-clear>Clear all</button>` : "")
    + (n ? `<span class="sp"><b style="font-weight:500">${n} selected</b> <button class="lnk2" data-unpick>Clear selection</button></span>` : "");
}
function draw() {
  const all = filtered(), pages = Math.max(1, Math.ceil(all.length / S.per)); S.page = Math.min(S.page, pages);
  const from = (S.page - 1) * S.per, slice = all.slice(from, from + S.per); let html = "", last = null; const totals = {};
  if (F.group !== "none") all.forEach(c => { const k = groupKey(c); totals[k] = (totals[k] || 0) + 1; });
  slice.forEach(c => {
    if (F.group !== "none") { const k = groupKey(c); if (k !== last) { html += `<tr class="grp"><td colspan="6"><b>${esc(k)}</b>${totals[k]} candidate${totals[k] === 1 ? "" : "s"}</td></tr>`; last = k; } }
    const j = jobOf(c), picked = S.ids.has(c.id);
    html += `<tr class="crow ${picked ? "picked" : ""} ${c.archived ? "arch" : ""}" data-id="${c.id}" tabindex="0"><td class="ck"><input type="checkbox" class="cb" data-sel="${c.id}" ${picked ? "checked" : ""} aria-label="Select ${esc(c.name)}"></td>
      <td><div class="cc">${av(c.name)}<div><a class="nm" href="candidate-profile.html?id=${c.id}">${esc(c.name)}</a><small>${esc(c.email)}</small></div></div></td>
      <td><span class="jp">${esc(j.title)}</span></td><td>${pill(c.stage)}</td>
      <td class="hide-m"><div class="mt"><b>${c.ai}%</b><span class="mbar"><i style="width:${c.ai}%"></i></span></div></td><td class="hide-m ap">${mdy(c.applied)}</td></tr>`;
  });
  const allOn = slice.length && slice.every(c => S.ids.has(c.id));
  const body = slice.length ? `<table class="ctbl"><thead><tr><th class="ck"><input type="checkbox" class="cb" id="allSel" ${allOn ? "checked" : ""} aria-label="Select all on this page"></th><th>Candidate</th><th>Position</th><th>Stage</th><th class="hide-m">Match</th><th class="hide-m">Applied</th></tr></thead><tbody>${html}</tbody></table>`
    : `<div class="none">${ic("search", 30)}<p style="margin-top:8px">No candidates match these filters.</p></div>`;
  $("#tcard").innerHTML = body + `<div class="tfoot2"><span>Showing ${all.length ? from + 1 : 0} to ${Math.min(from + S.per, all.length)} of ${all.length} candidates</span>${pagerHTML(pages)}<label class="per">Show <select id="per" aria-label="Rows per page">${[5, 10, 20].map(x => `<option ${x === S.per ? "selected" : ""}>${x}</option>`).join("")}</select> per page</label></div>`;
  drawBar();
}

/* ---------- filter popover ---------- */
function filterMenu(btn) {
  const opt = (arr, cur) => arr.map(a => `<option value="${esc(a[0])}" ${String(a[0]) === String(cur) ? "selected" : ""}>${esc(a[1])}</option>`).join("");
  const sec = (id, title, inner) => `<div class="facc ${S.openSec === id ? "open" : ""}" data-sec="${id}"><button class="fh" data-toggle="${id}">${title}${ic("down", 15)}</button><div class="fb">${inner}</div></div>`;
  const num = (n, l) => [String(n), l], sources = uniq(C.map(c => c.source)).sort(), notices = uniq(C.map(c => c.notice));
  const html = sec("cand", "Candidates", `<label>Source</label><select class="in" data-f="src">${opt([["all", "All sources"], ...sources.map(s => [s, s])], F.src)}</select><label>Location contains</label><input class="in" data-f="loc" value="${esc(F.loc)}" placeholder="e.g. Pune">
      <div class="two"><div><label>Min experience</label><select class="in" data-f="exp">${opt([num(0, "Any"), num(1, "1+ yrs"), num(3, "3+ yrs"), num(5, "5+ yrs"), num(7, "7+ yrs")], F.exp)}</select></div><div><label>Min rating</label><select class="in" data-f="rate">${opt([num(0, "Any"), num(1, "1+"), num(2, "2+"), num(3, "3+"), num(4, "4+"), num(5, "5")], F.rate)}</select></div></div>
      <div class="two"><div><label>Applied from</label><input class="in" type="date" data-f="from" value="${F.from}"></div><div><label>Applied to</label><input class="in" type="date" data-f="to" value="${F.to}"></div></div>`)
    + sec("rec", "Recruitment", `<label>Job opening</label><select class="in" data-f="job">${opt([["0", "All openings"], ...PJ.list.map(j => [String(j.id), j.title])], F.job)}</select><label>Department</label><select class="in" data-f="dept">${opt([["all", "All departments"], ...uniq(PJ.list.map(deptOf)).map(d => [d, d])], F.dept)}</select><label>Stage</label><select class="in" data-f="stage">${opt([["all", "All stages"], ...PS.STAGES.map(s => [s.key, s.name])], F.stage)}</select>`)
    + sec("survey", "Survey", `<label>Survey answered</label><select class="in" data-f="survey">${opt([["any", "Any"], ["yes", "Yes"], ["no", "No"]], F.survey)}</select><p style="color:var(--muted);font-size:.76rem;margin-top:8px">Candidates answer the survey when they apply.</p>`)
    + sec("adv", "Advanced", `<div class="two"><div><label>Min AI match</label><select class="in" data-f="ai">${opt([num(0, "Any"), num(60, "60+"), num(70, "70+"), num(80, "80+"), num(90, "90+")], F.ai)}</select></div><div><label>Notice period</label><select class="in" data-f="notice">${opt([["all", "Any"], ...notices.map(n => [n, n])], F.notice)}</select></div></div><label>Skill contains</label><input class="in" data-f="skill" value="${esc(F.skill)}" placeholder="e.g. Django"><label>Status</label><select class="in" data-f="active">${opt([["active", "Active"], ["archived", "Archived"], ["all", "Active and archived"]], F.active)}</select>`)
    + sec("grp", "Group by", `<label>Group the list by</label><select class="in" data-f="group">${opt([["none", "No grouping"], ["stage", "Stage"], ["job", "Job opening"], ["source", "Source"], ["dept", "Department"]], F.group)}</select>`)
    + `<div class="ff"><button class="btn ghost" data-fclear>Clear</button><button class="btn blue" data-fapply>Filter</button></div>`;
  const m = openMenu(btn, html, null, "fmenu"); if (!m) return;
  m.addEventListener("click", e => {
    const tg = e.target.closest("[data-toggle]");
    if (tg) { const box = tg.parentNode, was = box.classList.contains("open"); m.querySelectorAll(".facc").forEach(x => x.classList.remove("open")); if (!was) { box.classList.add("open"); S.openSec = tg.dataset.toggle; } else S.openSec = ""; return; }
    if (e.target.closest("[data-fclear]")) { F = { ...DEFAULTS }; S.page = 1; closeMenu(); draw(); return; }
    if (e.target.closest("[data-fapply]")) { m.querySelectorAll("[data-f]").forEach(el => { F[el.dataset.f] = el.value.trim(); }); S.page = 1; closeMenu(); draw(); }
  });
}

/* ---------- actions ---------- */
const picked = () => [...S.ids];
const needPicked = () => { if (!S.ids.size) { toast("Tick at least one candidate first"); return false; } return true; };
const names = ids => ids.map(id => cand(id).name);
function actionsMenu(btn) {
  openMenu(btn, `<button class="item" data-pick="export">${ic("download", 16)}Export</button><button class="item" data-pick="mail">${ic("mail", 16)}Bulk mail</button><button class="item" data-pick="docs">${ic("file", 16)}Create document request</button><button class="item" data-pick="zone">${ic("spark", 16)}Add to Skill Zone</button>
    <button class="item" data-pick="archive">${ic("archive", 16)}Archive</button><button class="item" data-pick="unarchive">${ic("refresh", 16)}Un-archive</button><div class="sep"></div><button class="item danger" data-pick="delete">${ic("trash", 16)}Delete</button>`, v => {
    if (v === "export") { const n = S.ids.size || filtered().length; toast(`Exported ${n} candidate${n === 1 ? "" : "s"} (demo only)`); return; }
    if (!needPicked()) return; const ids = picked();
    if (v === "mail") mailModal(ids); else if (v === "docs") docsModal(ids); else if (v === "zone") zoneModal(ids);
    else if (v === "archive" || v === "unarchive") { ids.forEach(id => { cand(id).archived = v === "archive"; }); toast(`${ids.length} candidate${ids.length === 1 ? "" : "s"} ${v === "archive" ? "archived" : "moved back to active"}`); S.ids.clear(); draw(); }
    else if (v === "delete") confirmBox(`Delete ${ids.length === 1 ? "this candidate" : ids.length + " candidates"}?`, `${esc(names(ids).slice(0, 3).join(", "))}${ids.length > 3 ? " and " + (ids.length - 3) + " more" : ""} will be removed. Archive them instead if you may need them later.`, "Delete", true, () => { ids.forEach(id => C.splice(C.indexOf(cand(id)), 1)); S.ids.clear(); toast(ids.length + " deleted"); draw(); });
  });
}
function mailModal(ids) {
  const T = { invite: ["Interview invitation", "Hi {name},\n\nWe liked your profile and would like to invite you for an interview. Please reply with a time that suits you.\n\nRegards,\nAriel Software Solutions"], update: ["Application update", "Hi {name},\n\nThank you for applying. Here is a quick update on your application.\n\nRegards,\nAriel Software Solutions"], custom: ["Custom message", ""] };
  const m = openModal(`<div class="mhead"><h2>Bulk mail</h2><button class="mx" data-close aria-label="Close">×</button></div><div class="mbody"><div class="fgrid">
    <div class="fld f12"><label>To</label><div style="display:flex;gap:6px;flex-wrap:wrap">${names(ids).slice(0, 6).map(n => `<span class="ms-chip" style="padding-right:10px">${esc(n)}</span>`).join("")}${ids.length > 6 ? `<span class="ms-chip" style="padding-right:10px">+${ids.length - 6}</span>` : ""}</div></div>
    <div class="fld"><label>Template</label><select class="in" id="mTpl">${Object.keys(T).map(k => `<option value="${k}">${T[k][0]}</option>`).join("")}</select></div><div class="fld"><label>Subject</label><input class="in" id="mSub" value="${T.invite[0]}"></div>
    <div class="fld f12"><label>Message</label><textarea class="textarea" id="mBody" style="min-height:150px">${esc(T.invite[1])}</textarea><div style="color:var(--muted);font-size:.76rem;margin-top:4px">{name} is replaced for each person.</div></div></div></div>
    <div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="mSend">${ic("send", 15)} Send</button></div>`, "md");
  m.querySelector("#mTpl").onchange = e => { const k = e.target.value; m.querySelector("#mSub").value = T[k][0]; m.querySelector("#mBody").value = T[k][1]; };
  m.querySelector("#mSend").onclick = () => { closeModal(m); toast(`Mail sent to ${ids.length} candidate${ids.length === 1 ? "" : "s"}`); };
}
function docsModal(ids) {
  const docs = ["ID proof", "Education certificates", "Experience letters", "Last three payslips", "Relieving letter", "Passport-size photo"];
  const m = openModal(`<div class="mhead"><div><h2>Create document request</h2><p>Ask ${ids.length === 1 ? esc(names(ids)[0]) : ids.length + " candidates"} to upload these documents.</p></div><button class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody">${docs.map((d, i) => `<label class="chk2"><input type="checkbox" class="cb" data-d="${esc(d)}" ${i < 2 ? "checked" : ""}> ${esc(d)}</label>`).join("")}
    <div class="fgrid" style="margin-top:14px"><div class="fld"><label>Due date</label><input class="in" type="date" id="dDue" value="2026-10-20"></div><div class="fld f12"><label>Note (optional)</label><input class="in" id="dNote" placeholder="Anything they should know"></div></div></div>
    <div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="dSend">Send request</button></div>`, "md");
  m.querySelector("#dSend").onclick = () => { if (!m.querySelectorAll("[data-d]:checked").length) { toast("Pick at least one document"); return; } closeModal(m); toast(`Document request sent to ${ids.length} candidate${ids.length === 1 ? "" : "s"}`); };
}
function zoneModal(ids) {
  const m = openModal(`<div class="mhead"><h2>Add to Skill Zone</h2><button class="mx" data-close aria-label="Close">×</button></div><div class="mbody"><div class="fld"><label>Skill zone</label><select class="in" id="zSel">${PS.ZONES.map(z => `<option value="${z.id}">${esc(z.name)}</option>`).join("")}</select></div>
    <p style="color:var(--muted);font-size:.8rem;margin-top:8px">${ids.length} candidate${ids.length === 1 ? "" : "s"} will be added.</p></div><div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="zAdd">Add</button></div>`, "sm");
  m.querySelector("#zAdd").onclick = () => { const z = PS.ZONES.find(x => x.id === +m.querySelector("#zSel").value); ids.forEach(id => { const c = cand(id); (c.zoneIds = c.zoneIds || []).includes(z.id) || c.zoneIds.push(z.id); }); closeModal(m); toast("Added to " + z.name); S.ids.clear(); draw(); };
}
function createModal() {
  const m = openModal(`<div class="mhead"><h2>Create candidate</h2><button class="mx" data-close aria-label="Close">×</button></div><div class="mbody"><div class="fgrid">
    <div class="fld" id="aNF"><label>Full name <em>*</em></label><input class="in" id="aName"><div class="ferr">Please enter a name.</div></div><div class="fld" id="aMF"><label>Email <em>*</em></label><input class="in" id="aMail" type="email"><div class="ferr">Enter a valid email address.</div></div>
    <div class="fld"><label>Mobile</label><input class="in" id="aPhone"></div><div class="fld"><label>Job opening</label><select class="in" id="aJob">${PJ.list.filter(j => j.active).map(j => `<option value="${j.id}">${esc(j.title)}</option>`).join("")}</select></div>
    <div class="fld"><label>Source</label><select class="in" id="aSrc">${PS.SOURCES.map(s => `<option>${s}</option>`).join("")}</select></div><div class="fld"><label>Resume</label><input class="in" type="file" style="padding-top:7px"></div>
    </div></div><div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="aSave">Save candidate</button></div>`, "md");
  m.querySelector("#aSave").onclick = () => {
    const n = m.querySelector("#aName").value.trim(), em = m.querySelector("#aMail").value.trim(); let bad = false;
    if (!n) { m.querySelector("#aNF").classList.add("err"); bad = true; } if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { m.querySelector("#aMF").classList.add("err"); bad = true; } if (bad) return;
    const id = Math.max(...C.map(c => c.id)) + 1;
    C.push({ id, job: +m.querySelector("#aJob").value, name: n, email: em, phone: m.querySelector("#aPhone").value || "Not set", source: m.querySelector("#aSrc").value, applied: TODAY, ai: 62 + (id * 7) % 30, rating: 0, stage: "applied", exp: 0, loc: "Not set", notice: "Not set", ctc: "Not set", skills: [], reason: "", mail: "", notes: [], hist: [{ t: "Added manually", at: TODAY }] });
    closeModal(m); toast(n + " added"); S.page = 1; draw();
  };
}

/* ---------- page ---------- */
function renderCandidates() {
  document.getElementById("content").innerHTML = `
  <header class="phead"><h1>Candidates</h1>
    <label class="xsearch" id="xs">${ic("search", 19)}<input id="q" type="search" placeholder="Search name, email, skill" aria-label="Search candidates"></label>
    <div class="xtools">
      <button class="xbtn" id="filterBtn" aria-label="Filter" aria-haspopup="menu">${ic("filter", 19)}<span class="xl">Filter</span></button>
      <button class="xbtn" id="actBtn" aria-label="Actions" aria-haspopup="menu">${ic("gear", 19)}<span class="xl">Actions</span></button>
      <button class="xbtn primary" id="create" aria-label="Create candidate">${ic("plus", 19)}<span class="xl">Create</span></button>
    </div></header>
  <div class="fbar" id="fbar"></div><section class="tcard" id="tcard" aria-label="All candidates"></section>`;
  const q = $("#q"); $("#xs").addEventListener("click", () => q.focus());
  q.addEventListener("input", () => { S.q = q.value.toLowerCase(); S.page = 1; draw(); });
  $("#filterBtn").onclick = e => { e.stopPropagation(); filterMenu(e.currentTarget); };
  $("#actBtn").onclick = e => { e.stopPropagation(); actionsMenu(e.currentTarget); };
  $("#create").onclick = createModal;
  $("#fbar").addEventListener("click", e => {
    const rm = e.target.closest("[data-rm]"); if (rm) { F[rm.dataset.rm] = DEFAULTS[rm.dataset.rm]; S.page = 1; draw(); return; }
    if (e.target.closest("[data-clear]")) { F = { ...DEFAULTS }; S.page = 1; draw(); return; } if (e.target.closest("[data-unpick]")) { S.ids.clear(); draw(); }
  });
  const tc = $("#tcard");
  tc.addEventListener("click", e => {
    const pg = e.target.closest("[data-pg]"); if (pg) { if (!pg.disabled) { S.page = +pg.dataset.pg; draw(); } return; }
    if (e.target.closest("[data-sel], #allSel, .ck, a")) return;
    const row = e.target.closest("tr.crow"); if (row) location.href = "candidate-profile.html?id=" + row.dataset.id;
  });
  tc.addEventListener("change", e => {
    const t = e.target;
    if (t.id === "per") { S.per = +t.value; S.page = 1; draw(); return; }
    if (t.id === "allSel") { const from = (S.page - 1) * S.per; filtered().slice(from, from + S.per).forEach(c => t.checked ? S.ids.add(c.id) : S.ids.delete(c.id)); draw(); return; }
    if (t.dataset.sel) { t.checked ? S.ids.add(+t.dataset.sel) : S.ids.delete(+t.dataset.sel); draw(); }
  });
  tc.addEventListener("keydown", e => { const row = e.target.closest && e.target.closest("tr.crow"); if (row && e.key === "Enter" && e.target === row) location.href = "candidate-profile.html?id=" + row.dataset.id; });
  draw();
}
window.PAGE_RENDER = renderCandidates;
