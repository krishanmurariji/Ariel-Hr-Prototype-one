/* Job Openings: heading row, card grid / table view, details drawer and the create / edit modal.
   Layout and behaviour follow the reference design in D:\Offical\ariel-ui-redesign\job-openings.html.
   Fields and row actions mirror the existing app (recruitment/cbv/recruitment_view.py). Demo data: js/jobs-data.js. */
MODULES[1].active = "Job Openings";
Object.assign(ICONS, {
  link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16zM13.5 6.5l4 4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 002 2h10a2 2 0 002-2V9M10 13h4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  dotsv: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
  download: '<path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 20h14"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  camera: '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13" r="3.5"/>',
  file: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  linkc: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8z"/>',
  syncc: '<path d="M20 11a8 8 0 00-14.5-3.5L3 10M3 5v5h5M4 13a8 8 0 0014.5 3.5L21 14M21 19v-5h-5"/>',
});

const J = window.JOBS, ROWS = J.list, TODAY = "2026-10-15";
const PALETTE = ["#8b5cf6", "#0ea5a4", "#f59e0b", "#ef4444", "#1e88f5", "#ec4899", "#14b8a6", "#6366f1"];
const POS_DEPT = { "Backend Engineer": "Engineering", "Frontend Engineer": "Engineering", "DevOps Engineer": "Engineering", "QA Lead": "Engineering", "Engineering Manager": "Engineering", "Product Designer": "Design", "Data Analyst": "Analytics", "HR Business Partner": "People", "Sales Development Rep": "Sales", "Technical Writer": "Content" };
const DEPT_COLOR = { Engineering: "#2563eb", Design: "#7c4dff", Analytics: "#0d9488", People: "#d6457a", Sales: "#ea7a1a", Content: "#64748b" };
const colorOf = s => PALETTE[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length];
const ini = n => n.split(/\s+/).map(s => s[0]).slice(0, 2).join("").toUpperCase();
const av = n => `<span class="avatar" title="${n}">${faceImg(n)}</span>`;
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmtDate = d => d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const shortDate = d => d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "";
const dept = j => POS_DEPT[j.positions[0]] || "General";
const daysLeft = j => j.end ? Math.round((new Date(j.end) - new Date(TODAY)) / 86400000) : null;
const liIcon = () => '<svg class="li" viewBox="0 0 24 24" role="img" aria-label="Also posted on LinkedIn"><title>Also posted on LinkedIn</title><path fill="#0a66c2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>';

const FILTERS = [["open", "Open jobs"], ["closed", "Closed jobs"], ["all", "All jobs"], ["archived", "Archived"]];
const S = { f: "open", q: "", v: "cards" };
const live = () => ROWS.filter(j => j.active);
const counts = () => ({ all: live().length, open: live().filter(j => !j.closed).length, closed: live().filter(j => j.closed).length, archived: ROWS.filter(j => !j.active).length });
const rows = () => ROWS.filter(j => {
  const hay = (j.title + " " + dept(j) + " " + j.skills.join(" ")).toLowerCase();
  const inView = S.f === "archived" ? !j.active : (j.active && (S.f === "all" || (S.f === "closed") === j.closed));
  return inView && (!S.q || hay.includes(S.q));
});

/* ---------- modal / drawer / menu helpers ---------- */
const modals = [];
function openModal(html, size = "") {
  const s = document.createElement("div"); s.className = "mscrim";
  s.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(s); modals.push(s);
  requestAnimationFrame(() => s.classList.add("show"));
  s.addEventListener("mousedown", e => { if (e.target === s) closeModal(s); });
  s.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => closeModal(s)));
  return s;
}
function closeModal(s) { s.classList.remove("show"); const i = modals.indexOf(s); if (i > -1) modals.splice(i, 1); setTimeout(() => s.remove(), 180); }
let drawerEl = null;
function openDrawer(title, body, foot) {
  closeDrawer(true);
  const s = document.createElement("div"); s.className = "dscrim";
  s.innerHTML = `<aside class="drawer" role="dialog" aria-modal="true"><div class="dh"><h2>${esc(title)}</h2><button class="mx" data-dclose aria-label="Close">×</button></div><div class="db">${body}</div><div class="df">${foot}</div></aside>`;
  document.body.appendChild(s); drawerEl = s; requestAnimationFrame(() => s.classList.add("show"));
  s.addEventListener("mousedown", e => { if (e.target === s) closeDrawer(); });
  s.querySelector("[data-dclose]").onclick = () => closeDrawer();
  return s;
}
function closeDrawer(now) { if (!drawerEl) return; const s = drawerEl; drawerEl = null; s.classList.remove("show"); setTimeout(() => s.remove(), now ? 0 : 280); }
document.addEventListener("keydown", e => { if (e.key !== "Escape") return; closeMenu(); if (modals.length) closeModal(modals[modals.length - 1]); else closeDrawer(); });

let menu = null, menuAnchor = null;
function closeMenu() { if (menu) { menu.remove(); menu = null; } if (menuAnchor) { menuAnchor.classList.remove("open"); menuAnchor = null; } }
function openMenu(anchor, html, onPick) {
  closeMenu();
  const r = anchor.getBoundingClientRect(); menu = document.createElement("div"); menu.className = "pop2"; menu.innerHTML = html; document.body.appendChild(menu);
  const mw = menu.offsetWidth; menu.style.top = (r.bottom + 6) + "px"; menu.style.left = Math.max(12, Math.min(innerWidth - mw - 12, r.right - mw)) + "px";
  anchor.classList.add("open"); menuAnchor = anchor;
  menu.addEventListener("click", e => { const it = e.target.closest("[data-pick]"); if (it) { const v = it.dataset.pick; closeMenu(); onPick(v); } });
}
document.addEventListener("click", e => { if (menu && !e.target.closest(".pop2") && !(menuAnchor && menuAnchor.contains(e.target))) closeMenu(); });

function confirmBox(title, msg, label, danger, onYes) {
  const m = openModal(`<div class="mhead"><div><h2>${title}</h2></div><button class="mx" data-close aria-label="Close">×</button></div><div class="mbody"><p style="color:#475467;line-height:1.6">${msg}</p></div>
    <div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn ${danger ? "danger" : "blue"}" id="cfYes">${label}</button></div>`, "sm");
  m.querySelector("#cfYes").onclick = () => { closeModal(m); onYes(); };
}

/* ---------- multi-select field ---------- */
function msField(name, label, o = {}) {
  return `<div class="fld ${o.cls || ""}" data-fld="${name}"><label>${label}${o.req ? "<em>*</em>" : ""}</label>
    <div class="ms" data-ms="${name}"><div class="ms-box${o.tail ? " has-tail" : ""}"><span class="chips" style="display:contents"></span><input class="ms-in" placeholder="${o.ph || "Select"}" autocomplete="off">${o.tail || ""}</div><div class="ms-list"></div></div>
    <div class="ferr">This field is required.</div></div>`;
}
function initMS(root, name, options, selected, cfg = {}) {
  const el = root.querySelector(`[data-ms="${name}"]`), box = el.querySelector(".ms-box"), chips = el.querySelector(".chips"), input = el.querySelector(".ms-in"), listEl = el.querySelector(".ms-list");
  const sel = new Set(selected), ph = input.getAttribute("placeholder") || "";
  /* the hint is only shown while nothing is selected */
  /* one chip is shown; the rest are a "+N" count (hover it to see the names, click the field to change them) */
  const drawChips = () => {
    const all = [...sel], one = all.slice(0, 1);
    chips.innerHTML = one.map(v => `<span class="ms-chip"><span class="t">${esc(v)}</span><button type="button" data-rm="${esc(v)}" aria-label="Remove">×</button></span>`).join("")
      + (all.length > 1 ? `<span class="ms-chip more" title="${esc(all.slice(1).join(", "))}">+${all.length - 1}</span>` : "");
    input.placeholder = sel.size ? "" : ph;
  };
  const drawList = () => {
    const q = input.value.toLowerCase(), m = options().filter(o => o.toLowerCase().includes(q));
    listEl.innerHTML = (m.length ? m.map(o => `<div class="ms-opt" data-v="${esc(o)}">${cfg.people ? av(o) : ""}<span>${esc(o)}</span>${sel.has(o) ? `<span class="tick">${ic("check", 15)}</span>` : ""}</div>`).join("") : `<div class="ms-none">No results</div>`)
      + (cfg.create ? `<div class="ms-opt create" data-create>+ ${cfg.create}</div>` : "");
  };
  const place = () => {
    const r = box.getBoundingClientRect(), below = innerHeight - r.bottom, up = below < 250 && r.top > below;
    listEl.style.width = r.width + "px"; listEl.style.left = r.left + "px";
    listEl.style.maxHeight = Math.max(120, Math.min(220, (up ? r.top : below) - 16)) + "px";
    if (up) { listEl.style.top = "auto"; listEl.style.bottom = (innerHeight - r.top + 6) + "px"; } else { listEl.style.bottom = "auto"; listEl.style.top = (r.bottom + 6) + "px"; }
  };
  const open = () => { el.classList.add("open"); drawList(); place(); };
  const sc = el.closest(".mbody"); if (sc) sc.addEventListener("scroll", () => el.classList.remove("open"), { passive: true });
  box.addEventListener("click", e => { if (e.target.closest("[data-rm], .ms-tail")) return; input.focus(); open(); });
  input.addEventListener("input", open);
  input.addEventListener("keydown", e => { if (e.key === "Backspace" && !input.value && sel.size) { sel.delete([...sel].pop()); drawChips(); drawList(); } });
  chips.addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (b) { sel.delete(b.dataset.rm); drawChips(); drawList(); el.closest(".fld").classList.remove("err"); } });
  listEl.addEventListener("mousedown", e => {
    e.preventDefault();
    if (e.target.closest("[data-create]")) { el.classList.remove("open"); cfg.onCreate && cfg.onCreate(v => { sel.add(v); drawChips(); }); return; }
    const o = e.target.closest(".ms-opt"); if (!o) return;
    const v = o.dataset.v; sel.has(v) ? sel.delete(v) : sel.add(v); input.value = ""; drawChips(); drawList(); el.closest(".fld").classList.remove("err");
  });
  document.addEventListener("mousedown", e => { if (el.isConnected && !el.contains(e.target)) el.classList.remove("open"); });
  drawChips();
  return () => [...sel];
}

/* ---------- create / edit / duplicate modal (two columns: details | skills + switches) ---------- */
function jobModal(job, mode) {
  const isEdit = mode === "edit";
  const j = job || { title: "", description: "", managers: [], heads: [], positions: [], vacancy: 1, start: TODAY, end: "", company: J.companies[0], surveys: [], skills: [], published: true, closed: false, optImage: false, optResume: false, linkedin: false, accounts: [] };
  const pill = (n, t, on) => `<label class="pill-sw"><input type="checkbox" name="${n}" ${on ? "checked" : ""}><span class="sw mini"></span><span>${t}</span></label>`;
  const m = openModal(`
    <div class="mhead"><h2>${isEdit ? "Edit Recruitment" : "Add Recruitment"}</h2><button class="mx" data-close aria-label="Close">×</button></div>
    <form id="jobForm" novalidate>
    <div class="mbody"><div class="xwrap">
      <div class="xleft">
        <div class="fld" data-fld="title"><label>Title <em>*</em></label><input class="in big" name="title" maxlength="50" placeholder="For example, Senior Django Developer" value="${esc(j.title)}"><div class="ferr">Please enter a title.</div></div>
        <div class="fld grow"><div class="lblrow"><label>Description</label><button type="button" class="btn sm ai" id="genAi">${ic("spark", 14)} Generate with AI</button></div>
          <div class="rte"><div class="rte-bar">
            <button type="button" data-cmd="bold" title="Bold"><b>B</b></button><button type="button" data-cmd="italic" title="Italic"><i>I</i></button><button type="button" data-cmd="underline" title="Underline"><u>U</u></button>
            <button type="button" data-cmd="insertUnorderedList" title="Bullet list">•</button><button type="button" data-cmd="insertOrderedList" title="Numbered list">1.</button><button type="button" data-cmd="removeFormat" title="Clear formatting">⌫</button>
          </div><div class="rte-body" contenteditable="true" id="desc" data-ph="Role summary, responsibilities and must-have skills">${j.description || ""}</div></div></div>
      </div>
      <div class="xright">
        ${msField("recruitment_managers", "Interviewers", { cls: "s3", ph: "Add interviewers" })}
        ${msField("recruitment_heads", "Recruitment Heads", { cls: "s3", ph: "Add heads" })}
        ${msField("open_positions", "Job Position", { cls: "s3", req: true, ph: "Choose job positions" })}
        <div class="fld s3"><label>Company</label><select class="in" name="company_id"><option value="">---Choose Company---</option>${J.companies.map(c => `<option ${j.company === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
        <div class="fld s2"><label>Vacancy</label><div class="stepper"><button type="button" data-step="-1" aria-label="Fewer">−</button><input type="number" min="0" name="vacancy" value="${j.vacancy}"><button type="button" data-step="1" aria-label="More">+</button></div></div>
        <div class="fld s2" data-fld="start"><label>Start Date <em>*</em></label><input class="in" type="date" name="start_date" value="${j.start}"><div class="ferr">Choose a start date.</div></div>
        <div class="fld s2"><label>End Date</label><input class="in" type="date" name="end_date" value="${j.end || ""}"></div>
        ${msField("survey_templates", "Survey Templates", { cls: "s3", ph: "Add templates" })}
        ${msField("skills", "Skills", { cls: "s3", ph: "Search and add skills", tail: '<button type="button" class="btn sm ghost ms-tail" id="syncSk">' + ic("syncc", 13) + " Sync</button>" })}
        <div class="s6 pills">
          ${pill("is_published", "Publish", j.published)}${pill("closed", "Close", j.closed)}${pill("optional_profile_image", "Optional Profile Image?", j.optImage)}
          ${pill("optional_resume", "Optional Resume?", j.optResume)}${pill("publish_in_linkedin", "Post on LinkedIn", j.linkedin)}
        </div>
        <div id="liWrap" class="s6" style="${j.linkedin ? "" : "display:none"}">${msField("linkedin_accounts", "LinkedIn Accounts", { ph: "---Choose LinkedIn Account---" })}</div>
      </div>    </div></div>
    <div class="mfoot"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn blue" type="submit">${isEdit ? "Save changes" : "Create opening"}</button></div></form>`, "xl");

  const form = m.querySelector("#jobForm"), get = {};
  get.managers = initMS(m, "recruitment_managers", () => J.employees, j.managers, { people: true });
  get.heads = initMS(m, "recruitment_heads", () => J.employees, j.heads, { people: true });
  get.positions = initMS(m, "open_positions", () => J.positions, j.positions);
  get.skills = initMS(m, "skills", () => J.skills, j.skills, { create: "Create new skill", onCreate: add => skillModal(add) });
  get.surveys = initMS(m, "survey_templates", () => J.surveys, j.surveys);
  get.accounts = initMS(m, "linkedin_accounts", () => J.linkedinAccounts, j.accounts);
  m.querySelectorAll(".fld").forEach((f, i) => { const l = f.querySelector(":scope > label, .lblrow label"), c = f.querySelector("input.in, select.in, .stepper input, .ms-in"); if (l && c) { c.id = c.id || "jf" + i; l.htmlFor = c.id; } });
  const dsc = m.querySelector("#desc"); dsc.setAttribute("role", "textbox"); dsc.setAttribute("aria-multiline", "true"); dsc.setAttribute("aria-label", "Description");
  m.querySelectorAll("[data-cmd]").forEach(b => { b.addEventListener("mousedown", e => e.preventDefault()); b.addEventListener("click", () => document.execCommand(b.dataset.cmd)); });
  m.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => { const i = form.vacancy; i.value = Math.max(0, (+i.value || 0) + +b.dataset.step); }));
  form.publish_in_linkedin.addEventListener("change", e => { m.querySelector("#liWrap").style.display = e.target.checked ? "" : "none"; });
  m.querySelector("#genAi").onclick = () => {
    const t = form.title.value.trim() || "new role";
    m.querySelector("#desc").innerHTML = `<p>We are hiring a <b>${esc(t)}</b> to join our team. You will design, build and ship features end to end, work closely with product and QA, and help raise the quality bar.</p><p>Good communication and ownership matter as much as the technical skills listed on the right.</p>`;
    toast("Description generated (demo only)");
  };
  m.querySelector("#syncSk").onclick = () => toast("Skills synced with the master list (demo only)");

  form.addEventListener("submit", e => {
    e.preventDefault();
    const bad = [];
    if (!form.title.value.trim()) bad.push(m.querySelector('[data-fld="title"]'));
    if (!get.positions().length) bad.push(m.querySelector('[data-fld="open_positions"]'));
    if (!form.start_date.value) bad.push(m.querySelector('[data-fld="start"]'));
    if (bad.length) { bad.forEach(f => f.classList.add("err")); bad[0].scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    if (form.end_date.value && form.end_date.value < form.start_date.value) { toast("End date cannot be before the start date"); return; }
    const data = {
      title: form.title.value.trim(), description: m.querySelector("#desc").innerHTML,
      managers: get.managers(), heads: get.heads(), positions: get.positions(), skills: get.skills(), surveys: get.surveys(),
      start: form.start_date.value, end: form.end_date.value, vacancy: +form.vacancy.value || 0, company: form.company_id.value,
      published: form.is_published.checked, closed: form.closed.checked, optImage: form.optional_profile_image.checked, optResume: form.optional_resume.checked,
      linkedin: form.publish_in_linkedin.checked, accounts: form.publish_in_linkedin.checked ? get.accounts() : [],
    };
    if (isEdit) Object.assign(job, data); else ROWS.unshift({ id: Math.max(0, ...ROWS.map(r => r.id)) + 1, hired: 0, candidates: 0, active: true, ...data });
    closeModal(m); refresh(); toast(isEdit ? "Recruitment updated successfully." : "Recruitment created successfully.");
  });
}

function skillModal(onAdd) {
  const m = openModal(`<div class="mhead"><h2>Skills</h2><button class="mx" data-close aria-label="Close">×</button></div>
    <form id="skForm" novalidate><div class="mbody"><div class="fld" id="skF"><label>Title <em>*</em></label><input class="in" name="t" placeholder="e.g. Kubernetes"><div class="ferr">This field is required.</div></div></div>
    <div class="mfoot"><button class="btn blue" type="submit">Save</button></div></form>`, "sm");
  m.querySelector("input").focus();
  m.querySelector("#skForm").addEventListener("submit", e => {
    e.preventDefault(); const t = e.target.t.value.trim();
    if (!t) { m.querySelector("#skF").classList.add("err"); return; }
    if (!J.skills.includes(t)) J.skills.push(t);
    onAdd(t); closeModal(m); toast("New Skill Created Successfully");
  });
}

/* ---------- details drawer ---------- */
function detailsDrawer(j) {
  const pct = j.vacancy ? Math.min(100, Math.round(j.hired / j.vacancy * 100)) : 0, left = daysLeft(j);
  const cell = (label, value) => `<div class="dc"><span>${label}</span><div>${value}</div></div>`;
  const stack = list => list && list.length ? `<span class="faces">${list.slice(0, 5).map(n => `<span class="pav" data-tip="${esc(n)}" >${faceImg(n)}</span>`).join("")}${list.length > 5 ? `<span class="pav more" data-tip="${esc(list.slice(5).join(", "))}">+${list.length - 5}</span>` : ""}</span>` : '<span class="dmute">Not assigned</span>';
  const body = `${j.description ? `<h4 class="first">About the role</h4><div class="about">${j.description}</div>` : ""}
    <div class="dgrid2">
      ${cell("Candidates applied", j.candidates)}
      ${cell("Vacancies", `${j.vacancy} <small class="dmute">· ${j.hired} filled</small><div class="bar ${pct >= 100 ? "good" : ""}" style="margin-top:7px"><i style="width:${pct}%"></i></div>`)}
      ${cell("Start date", fmtDate(j.start))}
      ${cell("End date", j.end ? `${fmtDate(j.end)}${!j.closed && left !== null ? ` <small class="dmute">· ${left >= 0 ? left + " days left" : "past"}</small>` : ""}` : '<span class="dmute">No end date</span>')}
      ${cell("Recruitment heads", stack(j.heads))}
      ${cell("Interviewers", stack(j.managers))}
    </div>
    ${j.skills.length ? `<h4>Skills</h4><div class="dtags">${j.skills.map(s => `<span class="jtag">${esc(s)}</span>`).join("")}</div>` : ""}`;
  const d = openDrawer(j.title, body, `<button class="btn danger icon" id="dDel" aria-label="Delete" title="Delete">${ic("trash", 17)}</button><button class="btn ghost" id="dEdit" style="margin-left:auto">${ic("edit", 16)} Edit</button><button class="btn blue" id="dPipe">Open pipeline</button>`);
  d.querySelector("#dEdit").onclick = () => { closeDrawer(); setTimeout(() => jobModal(j, "edit"), 220); };
  d.querySelector("#dDel").onclick = () => doDelete(j);
  d.querySelector("#dPipe").onclick = () => { location.href = "pipeline.html?job=" + j.id; };
}
/* ---------- row actions ---------- */
function doDelete(j) {
  confirmBox("Delete this opening?", `<b>${esc(j.title)}</b> will be removed from the list. Its ${j.candidates} candidates are kept and stay on the Candidates page.`, "Delete opening", true, () => { closeDrawer(); ROWS.splice(ROWS.indexOf(j), 1); refresh(); toast("Opening deleted."); });
}
function duplicate(j) {
  const c = JSON.parse(JSON.stringify(j));
  Object.assign(c, { id: Math.max(...ROWS.map(r => r.id)) + 1, title: j.title + " (copy)", hired: 0, candidates: 0, closed: false, start: TODAY, active: true });
  ROWS.unshift(c); if (S.f === "closed" || S.f === "archived") S.f = "open"; refresh(); toast("Duplicated as " + c.title);
}
function linkModal(j) {
  const slug = j.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const make = s => `https://careers.arielsoft.com/apply/${j.id}-${slug}` + (s ? `?utm_source=${encodeURIComponent(s)}` : "");
  const m = openModal(`<div class="mhead"><div><h2>Share</h2><p>Anyone who applies through this link is tagged with the source you pick.</p></div><button class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody"><div class="fgrid">
      <div class="fld"><label>Source</label><select class="in" id="dlSrc"><option value="">---Select source---</option>${J.platforms.map(p => `<option>${p}</option>`).join("")}</select></div>
      <div class="fld"><label>Or type a new source name</label><input class="in" id="dlNew" placeholder="e.g. Indeed"></div>
      <div class="fld f12"><label>Link</label><div class="copybox"><span id="dlUrl" style="flex:1">${esc(make(""))}</span></div></div>
    </div></div><div class="mfoot"><button class="btn ghost" data-close>Close</button><button class="btn blue" id="dlCopy">${ic("copy", 15)} Copy link</button></div>`, "");
  const upd = () => { m.querySelector("#dlUrl").textContent = make(m.querySelector("#dlNew").value.trim() || m.querySelector("#dlSrc").value); };
  m.querySelector("#dlSrc").onchange = upd; m.querySelector("#dlNew").oninput = upd;
  m.querySelector("#dlCopy").onclick = e => { navigator.clipboard && navigator.clipboard.writeText(m.querySelector("#dlUrl").textContent).catch(() => {}); toast("Link copied"); };
}

/* ---------- drawing ---------- */
const faces = (j, max = 5) => {
  const n = j.managers; if (!n.length) return '<span class="faces" style="color:#c0c8d4">—</span>';
  const shown = n.slice(0, max), rest = n.slice(max);
  return `<span class="faces">${shown.map(x => `<span class="pav" data-tip="${esc(x)}" >${faceImg(x)}</span>`).join("")}${rest.length ? `<span class="pav more" data-tip="${esc(rest.join(", "))}">+${rest.length}</span>` : ""}</span>`;
};
const skillTags = (j, max) => j.skills.slice(0, max).map(s => `<span class="jtag">${esc(s)}</span>`).join("") + (j.skills.length > max ? `<span class="jtag rest">+${j.skills.length - max}</span>` : "");
function endInfo(j) {
  if (!j.end) return { t: j.closed ? "Closed" : "No end date", soon: false };
  const n = daysLeft(j);
  return { t: (j.closed ? "Closed " : "Ends ") + shortDate(j.end), soon: !j.closed && n <= 14 };
}
const moreBtn = j => `<button class="more" data-menu="${j.id}" aria-label="Options for ${esc(j.title)}" aria-haspopup="menu">${ic("dotsv", 18)}</button>`;

function cardHTML(j, i) {
  const w = endInfo(j), pct = j.vacancy ? Math.min(100, j.hired / j.vacancy * 100) : 0, extra = j.positions.length > 1 ? ` +${j.positions.length - 1}` : "";
  return `<article class="jcard ${j.closed ? "closed" : ""}" data-id="${j.id}" tabindex="0" style="--i:${i};--dc:${DEPT_COLOR[dept(j)] || "var(--blue)"}">
    <div class="top"><h3 title="${esc(j.title)}">${esc(j.title)}</h3>${j.accounts.length ? liIcon() : ""}${moreBtn(j)}</div>
    <div class="desig">${esc(j.positions[0])}${extra} · ${esc(dept(j))}</div>
    <div class="jtags">${skillTags(j, 3)}</div>
    <div class="vac" title="${j.hired} of ${j.vacancy} vacancies filled"><span class="l"><b>${j.hired}</b> filled</span><div class="bar ${pct === 100 ? "good" : ""}"><i style="width:${pct}%"></i></div><span class="r"><b>${j.vacancy}</b> vacancies</span></div>
    <div class="jfoot"><span class="when ${w.soon ? "soon" : ""}">${ic("clock", 14)}${w.t}</span>${faces(j)}</div></article>`;
}
function tableHTML(list) {
  return `<div class="jtable"><div class="tw"><table class="jt"><thead><tr><th>Recruitment</th><th>Interviewers</th><th>Job Positions</th><th>Vacancy</th><th>Total Hires</th><th>Start Date</th><th>End date</th><th>Status</th><th></th></tr></thead><tbody>
    ${list.map(j => { const w = endInfo(j); return `<tr data-id="${j.id}">
      <td><div class="tt">${esc(j.title)}${j.accounts.length ? liIcon() : ""}</div><small>${esc(dept(j))}</small></td>
      <td>${faces(j)}</td>
      <td><div class="pos">${j.positions.slice(0, 2).map(p => `<span class="jtag" title="${esc(p)}">${esc(p)}</span>`).join("")}<small>${j.positions.length} Job${j.positions.length === 1 ? "" : "s"}</small></div></td>
      <td>${j.vacancy}</td><td class="hires"><b>${j.hired} Hired</b> <span>of ${j.candidates} Candidates</span></td>
      <td>${fmtDate(j.start)}</td><td ${w.soon ? 'style="color:#d97706;font-weight:500"' : ""}>${fmtDate(j.end)}</td>
      <td><span class="stat ${j.closed ? "closed" : "open"}">${j.closed ? "Closed" : "Open"}</span></td><td>${moreBtn(j)}</td></tr>`; }).join("")}
    </tbody></table></div><div class="tfoot">Showing ${list.length} of ${ROWS.length}</div></div>`;
}

function draw() {
  const list = rows(), out = document.getElementById("out");
  if (!list.length) { out.innerHTML = '<div class="jempty">No openings match. Try clearing the search.</div>'; return; }
  out.innerHTML = S.v === "cards"
    ? `<div class="jgrid">${list.map(cardHTML).join("")}<button class="jghost" data-new="1" style="--i:${list.length}" aria-label="New opening">${ic("plus", 22)}New opening</button></div>`
    : tableHTML(list);
}
function syncHead() {
  const c = counts();
  document.getElementById("filterLbl").innerHTML = `${FILTERS.find(f => f[0] === S.f)[1]} <span class="n">${c[S.f]}</span>`;
  document.getElementById("viewIco").innerHTML = ic(S.v === "cards" ? "list" : "grid", 19);
  document.getElementById("viewLbl").textContent = S.v === "cards" ? "Table view" : "Card view";
}
function refresh() { syncHead(); draw(); }

function renderJobs() {
  document.getElementById("content").innerHTML = `
  <header class="phead"><h1>Job Openings</h1>
    <label class="xsearch" id="xs">${ic("search", 19)}<input id="q" type="search" placeholder="Search openings" aria-label="Search openings"></label>
    <div class="xtools">
      <button class="xbtn" id="filterBtn" aria-label="Filter openings">${ic("filter", 19)}<span class="xl" id="filterLbl"></span></button>
      <button class="xbtn" id="viewBtn" aria-label="Switch view"><span id="viewIco"></span><span class="xl" id="viewLbl"></span></button>
      <button class="xbtn" id="exportBtn" aria-label="Export">${ic("download", 19)}<span class="xl">Export</span></button>
      <button class="xbtn primary" id="createBtn" aria-label="New opening">${ic("plus", 19)}<span class="xl">New opening</span></button>
    </div></header>
  <div id="out"></div>`;
  const $ = id => document.getElementById(id), out = $("out"), q = $("q");
  $("xs").addEventListener("click", () => q.focus());
  q.addEventListener("input", () => { S.q = q.value.toLowerCase(); $("xs").classList.toggle("has", !!q.value); draw(); });
  $("viewBtn").onclick = () => { S.v = S.v === "cards" ? "table" : "cards"; refresh(); };
  $("exportBtn").onclick = () => toast(`Exported ${rows().length} openings (demo only)`);
  $("createBtn").onclick = () => jobModal(null, "create");
  $("filterBtn").onclick = e => {
    e.stopPropagation(); if (menuAnchor === $("filterBtn")) { closeMenu(); return; }
    const c = counts();
    openMenu($("filterBtn"), "<h4>Show</h4>" + FILTERS.map(f => `<button class="item ${S.f === f[0] ? "on" : ""}" data-pick="${f[0]}">${f[1]}<span class="tail">${c[f[0]]}</span></button>`).join(""), v => { S.f = v; refresh(); });
  };
  out.addEventListener("click", e => {
    const mb = e.target.closest("[data-menu]");
    if (mb) {
      e.stopPropagation(); if (menuAnchor === mb) { closeMenu(); return; }
      const j = ROWS.find(r => r.id === +mb.dataset.menu);
      openMenu(mb, `<button class="item" data-pick="view">${ic("eye", 16)}View details</button><button class="item" data-pick="edit">${ic("edit", 16)}Edit</button><button class="item" data-pick="dup">${ic("copy", 16)}Duplicate</button><button class="item" data-pick="link">${ic("link", 16)}Share</button>
        <button class="item" data-pick="arch">${ic("archive", 16)}${j.active ? "Archive" : "Unarchive"}</button><div class="sep"></div><button class="item danger" data-pick="del">${ic("trash", 16)}Delete</button>`, v => ({
        view: () => detailsDrawer(j), edit: () => jobModal(j, "edit"), dup: () => duplicate(j), link: () => linkModal(j),
        arch: () => { j.active = !j.active; toast(j.active ? "Moved back to your openings" : "Archived. Find it under Filter, Archived."); refresh(); }, del: () => doDelete(j),
      })[v]());
      return;
    }
    if (e.target.closest("[data-new]")) { jobModal(null, "create"); return; }
    const host = e.target.closest("[data-id]"); if (host) detailsDrawer(ROWS.find(r => r.id === +host.dataset.id));
  });
  out.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList.contains("jcard")) detailsDrawer(ROWS.find(r => r.id === +e.target.dataset.id)); });
  refresh();
}
window.PAGE_RENDER = renderJobs;
