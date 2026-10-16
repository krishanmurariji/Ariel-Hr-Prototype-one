/* Candidate profile, based on D:\Offical\ariel-ui-redesign\candidate-profile.html: header with previous/next, AI summary and
   stage track, then 11 tabs (About, AI Insights, Resume, Survey, Documents, History, Rating, Onboarding, Mail Log,
   Scheduled Interviews, Skill Zone). Demo data: js/pipeline-data.js and js/profile-data.js. */
MODULES[1].active = "Candidates";
const cid = +(new URLSearchParams(location.search).get("id")) || 1;
const c = cand(cid) || PS.cands[0], job = jobOf(c), P = PS.fillProfile(c), H = hash(c.name);
document.title = c.name + " · Candidate Profile";
const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); const r = d.toISOString().slice(0, 10); return r > TODAY ? TODAY : r; };
const futureDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const fdate = iso => { const d = iso.split("-"); return d[2] + "/" + d[1] + "/" + d[0]; };
const ageOf = iso => { const d = new Date(iso), t = new Date(TODAY); let y = t.getFullYear() - d.getFullYear(); if (t.getMonth() < d.getMonth() || (t.getMonth() === d.getMonth() && t.getDate() < d.getDate())) y--; return y; };
const inr = n => n ? "INR " + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "Not set";
const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
const dash = v => v ? esc(v) : "&mdash;";
const peers = PS.cands.filter(x => !x.archived || x.id === c.id).sort((a, b) => a.applied < b.applied ? 1 : a.applied > b.applied ? -1 : b.id - a.id);
const pi = peers.indexOf(c), prevC = peers[(pi - 1 + peers.length) % peers.length], nextC = peers[(pi + 1) % peers.length];
let minState = false; try { minState = localStorage.getItem("ariel-prof-min") === "1"; } catch {}
let activeTab = "About";
const TABS = ["About", "AI Insights", "Resume", "Survey", "Documents", "History", "Rating", "Onboarding", "Mail Log", "Scheduled Interviews", "Skill Zone"];
const STEP_ICON = { applied: "inbox", initial: "user", test: "edit", interview: "users", offer: "send", hired: "check" };

/* ---------- derived demo records ---------- */
const interviews = () => PS.interviewsOf(c);
const mails = () => [["Application received", c.applied], ["Invitation: screening call", addDays(c.applied, 3)], ...(interviews().length ? [["Interview scheduled", addDays(c.applied, 8)]] : []), ...(c.mail ? [[c.mail.replace(" sent", ""), TODAY]] : [])];
const zones = () => PS.ZONES.filter(z => (c.zoneIds || []).includes(z.id) || z.skills.some(s => c.skills.includes(s)));
const have = () => job.skills.filter(r => c.skills.some(x => x.toLowerCase() === r.toLowerCase()));
function aiSummary() {
  const h = have(), lvl = c.ai >= 85 ? "Strong" : c.ai >= 70 ? "Good" : "Fair";
  return `${lvl} match for the ${job.title} role. ${c.exp} year${c.exp === 1 ? "" : "s"} of experience` + (h.length ? `, and ${h.length} of ${job.skills.length} required skills match (${h.slice(0, 3).join(", ")}).` : ", but none of the listed skills match yet.");
}

/* ---------- header, summary and tabs ---------- */
function drawHeader() {
  const track = PS.STAGES.filter(s => s.type !== "cancelled"), at = track.findIndex(s => s.key === c.stage), off = c.stage === "cancelled", iv = interviews();
  const steps = track.map((s, i) => {
    const cls = off ? "" : i < at ? "done" : i === at ? "now" : "";
    const when = s.key === "applied" ? shortDate(c.applied) : s.key === "interview" && iv.length ? shortDate(iv[iv.length - 1].date) : i === at && !off ? "Current" : "";
    return `<div class="step ${cls}"><div class="dot">${ic(STEP_ICON[s.key] || "check", 15)}</div><b>${esc(s.name)}</b><small>${when || "&nbsp;"}</small></div>`;
  }).join("");
  $("#hdr").innerHTML = `<div class="ph">${av(c.name, "lg")}<div><h1>${esc(c.name)}</h1><div class="sub"><span>${ic("mail", 14)}${esc(c.email)}</span><span>${ic("phone", 14)}${esc(c.phone)}</span></div></div></div>
    <div class="pacts"><div class="flip" role="group" aria-label="Switch candidate"><button id="prevCand" aria-label="Previous candidate: ${esc(prevC.name)}" title="Previous: ${esc(prevC.name)}">${ic("chevL", 16)}</button><span class="cnt">${pi + 1} / ${peers.length}</span><button id="nextCand" aria-label="Next candidate: ${esc(nextC.name)}" title="Next: ${esc(nextC.name)}">${ic("chevR", 16)}</button></div>
      <button class="xbtn ${minState ? "" : "on"}" id="minBtn" aria-label="${minState ? "Show" : "Hide"} details">${ic("panel", 19)}<span class="xl">${minState ? "Show details" : "Hide details"}</span></button>
      <button class="xbtn" id="editBtn" aria-label="Edit">${ic("edit", 19)}<span class="xl">Edit</span></button>
      <button class="xbtn" id="trackBtn" aria-label="Self tracking">${ic("eye", 19)}<span class="xl">Self tracking</span></button>
      <button class="xbtn primary" id="statusBtn" aria-label="Update status">${ic("updown", 19)}<span class="xl">Update status</span></button></div>`;
  $("#pwrap").classList.toggle("min", minState);
  $("#pwrap").innerHTML = `<div><div class="sumcard"><div class="aisum"><div class="h">${ic("spark", 14)}AI summary <span>· ${c.ai}% match</span></div><p>${esc(aiSummary())}</p></div>
    <div class="prow"><div class="pcf"><small>Applied</small><b>${mdy(c.applied)}</b></div><div class="steps ${off ? "off" : ""}">${steps}</div><div class="pcf r"><small>Days in pipeline</small><b class="big">${off ? "Cancelled" : Math.max(0, daysAgo(c.applied))}</b></div></div></div></div>`;
}
function drawTabs() {
  const counts = { Documents: docs().length, "Mail Log": mails().length, "Scheduled Interviews": interviews().length };
  $("#tabs").innerHTML = TABS.map(t => `<button class="tab ${t === activeTab ? "on" : ""}" data-t="${t}">${t}${counts[t] ? ` <span class="n">${counts[t]}</span>` : ""}</button>`).join("");
}
const docs = () => [["Resume", c.name.replace(/ /g, "_") + "_Resume.pdf", "218 KB", c.applied], ["ID proof", "Aadhaar_masked.pdf", "96 KB", c.applied], ["Education certificate", "BTech_degree.pdf", "410 KB", c.applied], ...(["offer", "hired"].includes(c.stage) ? [["Offer letter", "Offer_" + c.name.split(" ")[0] + ".pdf", "134 KB", addDays(c.applied, 20)]] : [])];

/* ---------- tab views ---------- */
const views = {};
views["About"] = () => {
  const hired = c.stage === "hired", offered = c.stage === "offer", cur = P.currentSalary, want = P.expectedSalary, hike = cur && want ? Math.round((want - cur) / cur * 100) : null;
  const kv = rows => `<dl class="kv">${rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl>`;
  const eb = (cls, rows) => `<div class="eb ${cls}">${rows.map(r => `<div><small>${r[0]}</small><b>${r[1]}</b></div>`).join("")}</div>`;
  const sentAt = addDays(c.applied, 12 + H % 9), doneAt = addDays(sentAt, 2 + H % 4);
  const loi = hired ? { s: "Accepted", d: doneAt, t: "good" } : offered ? { s: "Sent", d: sentAt, t: "info" } : c.stage === "cancelled" && H % 3 === 0 ? { s: "Rejected", d: doneAt, t: "bad" } : null;
  const exp = `${plural(c.exp, "Year")} ${plural(P.expMonths, "Month")} ${plural(P.expDays, "Day")}`;
  return `<div class="g3">
    <div class="card"><div class="card-head"><h3>Personal details</h3></div>${kv([["Date of birth", `${fdate(P.dob)} <span class="muted2">(${ageOf(P.dob)} years)</span>`], ["Gender", `<span class="gd ${P.gender === "Male" ? "male" : "female"}">${ic(P.gender === "Male" ? "male" : "female", 16)}${P.gender}</span>`], ["Address", esc(`${P.address}, ${P.state}, ${P.country} - ${P.zip}`)]])}</div>
    <div class="card"><div class="card-head"><h3>Recruitment details</h3></div>${kv([["Applied for", `<a class="lnk" href="pipeline.html?job=${job.id}">${esc(job.title)}</a> <span class="muted2">(${esc(deptOf(job))})</span>`], ["Letter of intent", loi ? `<span class="loi"><span class="okp ${loi.t}">${loi.s}</span><span class="muted2">${mdy(loi.d)}</span></span>` : '<span class="muted2">Not sent</span>'], ["Source", `<span style="display:inline-flex;align-items:center;gap:8px">${srcLogo(c.source)}${esc(c.source)}</span>`]])}</div>
    <div class="card sal">${hike !== null ? `<span class="hike" title="Expected salary compared with current salary">${hike >= 0 ? "+" : ""}${hike}% hike</span>` : ""}<div class="card-head"><h3>Salary and career details</h3></div>
      <div class="sg"><div class="pcf"><small>Current salary</small><b>${inr(cur)}</b></div><div class="pcf"><small>Expected salary</small><b>${inr(want)}</b></div></div>
      <div class="snote">Note: <button class="neg ${c.negotiable ? "on" : ""}" id="neg" title="Click to change">${c.negotiable ? "Yes, open to salary negotiation" : "Not open to salary negotiation"}</button></div></div></div>
  <div class="stackf">
    <div class="card"><div class="card-head"><h3>Experience</h3></div><div class="career"><div><small>Total experience</small><b>${exp}</b></div><div><small>Available to join</small><b>${esc(P.availableToJoin)}</b></div><div><small>Reason to leave</small><p>${esc(P.reasonToLeave)}</p></div></div>
      ${P.experience.length ? P.experience.map(w => eb("c4", [["Job title", esc(w.title)], ["Company name", esc(w.company)], ["Duration", `${w.from} &ndash; ${w.to}`], ["Location", esc(w.where)]])).join("") : '<div class="muted2">Fresher. No work experience yet.</div>'}</div>
    <div class="card"><div class="card-head"><h3>Education <small>${P.education.length} entr${P.education.length === 1 ? "y" : "ies"}</small></h3></div>${P.education.map(e => eb("c6", [["Degree", esc(e.degree)], ["Branch / specialization", dash(e.branch)], ["University / college", esc(e.school)], ["CGPA / percentage", esc(e.score)], ["Duration", `${e.from} &ndash; ${e.to}`], ["Location", esc(e.where)]])).join("")}</div>
    <div class="card"><div class="card-head"><h3>Skills</h3></div>${c.skills.length ? `<div class="chips3">${c.skills.map(x => `<span>${esc(x)}</span>`).join("")}</div>` : '<div class="muted2">No skills added yet.</div>'}</div></div>`;
};
views["AI Insights"] = () => {
  const miss = job.skills.filter(r => !have().includes(r)), others = PJ.list.filter(j => j.id !== job.id && j.active && !j.closed).slice(0, 3).map((j, i) => ({ j, s: Math.max(40, c.ai - 12 - i * 9 - H % 7) }));
  return `<div class="g2"><div class="card"><div class="card-head"><h3>Why this score <small>Read from the resume by the local AI model</small></h3><div class="right"><button class="btn ghost" style="height:32px;font-size:.8rem" data-act="rescore">${ic("spark", 14)} Score again</button></div></div>
    <ul class="reason">${(have().length ? have() : c.skills).slice(0, 3).map(s => `<li><span class="ico ok">${ic("check", 15)}</span><div><b>${esc(s)}</b><div class="m">Appears in recent roles and matches the opening.</div></div></li>`).join("")}
      <li><span class="ico ok">${ic("check", 15)}</span><div><b>${c.exp} years of experience</b><div class="m">Suitable for the ${esc(job.title)} role.</div></div></li>
      ${miss.length ? `<li><span class="ico gap">${ic("flag", 15)}</span><div><b>Gap: ${esc(miss[0])}</b><div class="m">Not mentioned on the resume. Worth a question in the interview.</div></div></li>` : ""}</ul>
    <div class="callout">${ic("spark", 18)}<div>Scores support the decision, they never move a candidate on their own. Confidence on this resume: <b>${H % 12 + 84}%</b>.</div></div></div>
    <div class="card"><div class="card-head"><h3>Other openings that fit</h3></div>${others.map(o => `<div class="li2"><span class="ring" style="--p:${o.s}"><span>${o.s}</span></span><div class="grow"><b>${esc(o.j.title)}</b><div class="m">${esc(deptOf(o.j))}</div></div><button class="btn ghost" style="height:30px;font-size:.78rem" data-act="suggest">Suggest</button></div>`).join("")}</div></div>`;
};
views["Resume"] = () => `<div class="card"><div class="card-head"><h3>${esc(c.name.replace(/ /g, "_"))}_Resume.pdf <small>Uploaded ${fmtDate(c.applied)} · 218 KB</small></h3><div class="right"><button class="btn ghost" style="height:32px;font-size:.8rem" data-act="download">${ic("download", 14)} Download</button><button class="btn ghost" style="height:32px;font-size:.8rem" data-act="fullscreen">${ic("eye", 14)} Full screen</button></div></div>
  <div class="doc"><h2>${esc(c.name)}</h2><p>${esc(c.loc)} · ${esc(c.email)} · ${esc(c.phone)}</p><h4>Summary</h4><p>${c.exp} years building and shipping production software. Comfortable owning a feature from design to release and mentoring juniors.</p>
  <h4>Experience</h4>${P.experience.length ? P.experience.map(w => `<p><b>${esc(w.title)}</b>, ${esc(w.company)} &nbsp; <span style="color:#888">${w.from} - ${w.to}</span></p>`).join("") : "<p>Fresher</p>"}
  <h4>Skills</h4><p>${c.skills.map(esc).join(" · ")}</p><h4>Education</h4>${P.education.map(e => `<p><b>${esc(e.degree)}</b>${e.branch ? ", " + esc(e.branch) : ""}, ${esc(e.school)}</p>`).join("")}</div></div>`;
views["Survey"] = () => {
  const s = PS.SURVEY, ans = [c.exp + " years", c.skills.slice(0, 3).join(", ") || "—", "Yes", "github.com/" + c.name.split(" ")[0].toLowerCase() + "-dev/portfolio"];
  return `<div class="card"><div class="card-head"><h3>${esc(s.name)} <small>Answered when applying on ${fmtDate(c.applied)}</small></h3><span class="stat2 good">Completed</span></div><dl class="qa2">${s.questions.map((q, i) => `<dt>${esc(q)}</dt><dd>${esc(ans[i])}</dd>`).join("")}</dl></div>`;
};
views["Documents"] = () => `<div class="card" style="padding:0"><div class="card-head" style="padding:16px 20px 0"><h3>Documents</h3><div class="right"><button class="btn blue" style="height:32px;font-size:.8rem" data-act="upload">${ic("upload", 14)} Upload</button></div></div>
  <table class="tbl2"><thead><tr><th>Type</th><th>File</th><th>Size</th><th>Added</th><th></th></tr></thead><tbody>${docs().map(d => `<tr><td><b style="font-weight:500">${d[0]}</b></td><td><span style="display:inline-flex;align-items:center;gap:8px">${ic("file", 16)}${esc(d[1])}</span></td><td>${d[2]}</td><td>${fmtDate(d[3])}</td><td class="act"><button class="ib" data-act="download" aria-label="Download">${ic("download", 16)}</button><button class="ib" data-act="delete" aria-label="Delete">${ic("trash", 16)}</button></td></tr>`).join("")}</tbody></table></div>`;
views["History"] = () => {
  const order = PS.STAGES.filter(s => s.type !== "cancelled"), idx = order.findIndex(s => s.key === c.stage);
  const ev = [["Applied through " + c.source, c.applied, "", "System"]];
  for (let i = 1; i <= idx; i++) ev.push(["Moved to " + order[i].name, addDays(c.applied, i * 3), i === idx && c.stage === "hired" ? "good" : "", job.managers[0] || "Recruiter"]);
  if (c.stage === "cancelled") ev.push(["Marked as rejected" + (c.reason ? ": " + c.reason : ""), addDays(c.applied, 6), "bad", job.managers[0] || "Recruiter"]);
  c.hist.slice(1).forEach(h => ev.push([h.t, h.at, "", "Priya Sharma"]));
  ev.push(["AI resume score added: " + c.ai, c.applied, "", "AI assistant"]);
  return `<div class="card"><div class="card-head"><h3>Stage history</h3></div><div class="tline2">${ev.sort((a, b) => a[1] < b[1] ? 1 : -1).map(e => `<div class="${e[2]}"><b style="font-weight:500">${esc(e[0])}</b><small>${fmtDate(e[1])} · ${esc(e[3])}</small></div>`).join("")}</div></div>`;
};
views["Rating"] = () => `<div class="g2"><div class="card"><div class="card-head"><h3>Ratings from the team</h3></div>${c.rating ? job.managers.map((m, i) => `<div class="li2">${av(m)}<div class="grow"><b>${esc(m)}</b><div class="m">${["Clear thinker, explains trade-offs well.", "Strong fundamentals, a little light on testing."][i % 2]}</div></div>${stars(Math.max(1, c.rating - i))}</div>`).join("") : '<div class="empty3">Nobody has rated this candidate yet.</div>'}</div>
  <div class="card"><div class="card-head"><h3>Your rating</h3></div><div class="rows5" id="rate"></div><textarea class="textarea" placeholder="Add a short comment" style="margin:10px 0"></textarea><button class="btn blue" id="saveRate">Save rating</button></div></div>`;
views["Onboarding"] = () => {
  if (c.stage !== "hired") return `<div class="card empty3">${ic("userplus", 30)}<p style="margin-top:8px"><b style="font-weight:500;color:var(--ink)">Onboarding starts once the candidate is hired.</b></p><p>Tasks from the onboarding template will appear here.</p></div>`;
  const t = [["Collect signed offer letter", "Done"], ["Create work email and accounts", "Done"], ["Issue laptop and access card", "In progress"], ["Schedule orientation", "Pending"], ["Assign a buddy", "Pending"]];
  return `<div class="card" style="padding:0"><div class="card-head" style="padding:16px 20px 0"><h3>Onboarding tasks</h3></div><table class="tbl2"><thead><tr><th>Task</th><th>Status</th><th>Modified by</th></tr></thead><tbody>${t.map(x => `<tr><td>${x[0]}</td><td><span class="stat2 ${x[1] === "Done" ? "good" : x[1] === "In progress" ? "warn" : "n"}">${x[1]}</span></td><td><span style="display:inline-flex;align-items:center;gap:8px">${av("Krishan Murari").replace('class="avatar "', 'class="avatar" style="width:24px;height:24px;font-size:.6rem"')}Krishan Murari</span></td></tr>`).join("")}</tbody></table></div>`;
};
views["Mail Log"] = () => `<div class="card" style="padding:0"><div class="card-head" style="padding:16px 20px 0"><h3>Mail log</h3><div class="right"><button class="btn blue" style="height:32px;font-size:.8rem" data-act="mail">${ic("send", 14)} Send mail</button></div></div>
  <table class="tbl2"><thead><tr><th>Subject</th><th>To</th><th>Sent</th><th>Status</th></tr></thead><tbody>${mails().map(m => `<tr><td><b style="font-weight:500">${esc(m[0])}</b></td><td>${esc(c.email)}</td><td>${fmtDate(m[1])}</td><td><span class="stat2 good">Delivered</span></td></tr>`).join("")}</tbody></table></div>`;
views["Scheduled Interviews"] = () => {
  const list = interviews();
  return `<div class="card"><div class="card-head"><h3>Interviews</h3><div class="right"><button class="btn blue" style="height:32px;font-size:.8rem" data-act="schedule">${ic("plus", 14)} Schedule</button></div></div>${list.length ? list.map(i => { const d = new Date(i.date + "T00:00:00"); return `<div class="li2"><div class="datet"><b>${d.getDate()}</b><small>${MON[d.getMonth()]}</small></div><div class="grow"><b>${esc(i.round)}</b><div class="m">${i.time} · ${i.dur} · ${i.mode}</div></div><span class="faces">${i.who.map(n => `<span class="pav" data-tip="${esc(n)}" style="background:${colorOf(n)}">${ini(n)}</span>`).join("")}</span><span class="stat2 ${i.status === "Scheduled" ? "info" : "good"}">${i.status}</span></div>`; }).join("") : '<div class="empty3">No interviews scheduled yet.</div>'}</div>`;
};
views["Skill Zone"] = () => {
  const z = zones();
  return `<div class="card"><div class="card-head"><h3>Skill zones <small>Talent pools this candidate belongs to</small></h3><div class="right"><button class="btn blue" style="height:32px;font-size:.8rem" data-act="zone">${ic("plus", 14)} Add to zone</button></div></div>${z.length ? z.map(x => `<div class="li2"><span style="width:36px;height:36px;border-radius:10px;background:var(--blue-50);color:var(--blue);display:grid;place-items:center">${ic("spark", 17)}</span><div class="grow"><b>${esc(x.name)}</b><div class="m">${esc(x.note)}</div></div><span class="m">${PS.cands.filter(p => (p.zoneIds || []).includes(x.id) || x.skills.some(s => p.skills.includes(s))).length} people</span></div>`).join("") : '<div class="empty3">Not in any skill zone yet.</div>'}</div>`;
};

function show(t) {
  activeTab = t; closeMenu(); $("#pane").innerHTML = views[t](); drawTabs();
  if (t === "Rating") {
    let cur = 0; const box = $("#rate"), paint = n => { box.innerHTML = [1, 2, 3, 4, 5].map(i => `<button data-r="${i}" class="${i <= n ? "on" : ""}" aria-label="${i} stars">★</button>`).join(""); };
    paint(0); box.addEventListener("click", e => { const b = e.target.closest("[data-r]"); if (b) { cur = +b.dataset.r; paint(cur); } });
    $("#saveRate").onclick = () => { if (cur) c.rating = cur; toast("Rating saved (demo only)"); };
  }
}

/* ---------- modals ---------- */
function statusModal() {
  const m = openModal(`<div class="mhead"><h2>Update status</h2><button class="mx" data-close aria-label="Close">×</button></div><div class="mbody"><div class="fgrid">
    <div class="fld f12"><label>Move ${esc(c.name)} to</label><select class="in" id="stSel">${PS.STAGES.map(s => `<option value="${s.key}" ${s.key === c.stage ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select></div>
    <div class="fld f12" id="rsn" style="display:none"><label>Reason</label><select class="in" id="rsSel">${PS.REASONS.map(r => `<option>${esc(r)}</option>`).join("")}</select></div>
    <div class="fld f12"><label>Comment</label><textarea class="textarea" id="stNote" placeholder="Optional, kept in the stage history"></textarea></div></div></div>
    <div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="stGo">Update</button></div>`, "md");
  m.querySelector("#stSel").onchange = e => { m.querySelector("#rsn").style.display = e.target.value === "cancelled" ? "" : "none"; };
  m.querySelector("#stGo").onclick = () => {
    const key = m.querySelector("#stSel").value; if (key === c.stage) { closeModal(m); return; }
    c.stage = key; if (key === "cancelled") c.reason = m.querySelector("#rsSel").value;
    c.hist.push({ t: key === "cancelled" ? "Rejected: " + c.reason : "Moved to " + stageOf(key).name, at: TODAY }); const note = m.querySelector("#stNote").value.trim(); if (note) c.notes.unshift({ by: "Priya Sharma", at: TODAY, text: note });
    closeModal(m); toast(`${c.name} moved to ${stageOf(key).name}`); drawHeader(); drawTabs(); show(activeTab);
  };
}
function simpleMail(tpl) {
  const T = PS.TEMPLATES, m = openModal(`<div class="mhead"><h2>Send mail</h2><button class="mx" data-close aria-label="Close">×</button></div><div class="mbody"><div class="fgrid">
    <div class="fld"><label>Template</label><select class="in" id="mTpl">${Object.keys(T).map(k => `<option value="${k}" ${k === tpl ? "selected" : ""}>${T[k][0]}</option>`).join("")}</select></div><div class="fld"><label>Subject</label><input class="in" id="mSub" value="${esc(T[tpl][0])} · ${esc(job.title)}"></div>
    <div class="fld f12"><label>Message</label><textarea class="textarea" id="mBody" style="min-height:160px">${esc(T[tpl][1].replace("{name}", c.name.split(" ")[0]).replace("{job}", job.title))}</textarea></div></div></div>
    <div class="mfoot"><button class="btn ghost" data-close>Cancel</button><button class="btn blue" id="mSend">${ic("send", 15)} Send</button></div>`, "md");
  m.querySelector("#mTpl").onchange = e => { const k = e.target.value; m.querySelector("#mSub").value = T[k][0] + " · " + job.title; m.querySelector("#mBody").value = T[k][1].replace("{name}", c.name.split(" ")[0]).replace("{job}", job.title); };
  m.querySelector("#mSend").onclick = () => { const k = m.querySelector("#mTpl").value; c.mail = T[k][0] + " sent"; c.hist.push({ t: "Mail sent: " + T[k][0], at: TODAY }); closeModal(m); toast("Mail sent to " + c.name); drawTabs(); show(activeTab); };
}

/* ---------- page ---------- */
function renderProfile() {
  document.getElementById("content").innerHTML = `<header class="ptop pprof" id="hdr"></header><div class="pwrap" id="pwrap"></div><nav class="tabs" id="tabs" aria-label="Candidate sections"></nav><div id="pane"></div>`;
  drawHeader(); show("About");
  $("#tabs").addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) show(b.dataset.t); });
  $("#hdr").addEventListener("click", e => {
    if (e.target.closest("#prevCand")) location.href = "candidate-profile.html?id=" + prevC.id;
    else if (e.target.closest("#nextCand")) location.href = "candidate-profile.html?id=" + nextC.id;
    else if (e.target.closest("#minBtn")) { minState = !minState; try { localStorage.setItem("ariel-prof-min", minState ? "1" : "0"); } catch {} drawHeader(); }
    else if (e.target.closest("#editBtn")) toast("The edit form opens here (demo)");
    else if (e.target.closest("#trackBtn")) toast("Opens the candidate's own tracking link (demo)");
    else if (e.target.closest("#statusBtn")) statusModal();
  });
  $("#pane").addEventListener("click", e => {
    if (e.target.closest("#neg")) { c.negotiable = !c.negotiable; toast(c.negotiable ? "Marked open for negotiation" : "Marked not open for negotiation"); show("About"); return; }
    const a = e.target.closest("[data-act]"); if (!a) return;
    ({ rescore: () => toast("Resume scored again (demo only)"), suggest: () => toast("Suggested for another opening (demo only)"), download: () => toast("Download started (demo only)"), fullscreen: () => toast("Opens the resume full screen (demo)"),
      upload: () => toast("Choose a file to upload (demo only)"), delete: () => confirmBox("Delete document?", "This document will be removed from the candidate's file.", "Delete", true, () => toast("Document deleted (demo only)")),
      mail: () => simpleMail("custom"), schedule: () => toast("Opens the schedule interview form (demo)"), zone: () => toast("Opens the skill zone picker (demo)") })[a.dataset.act]();
  });
}
window.PAGE_RENDER = renderProfile;
