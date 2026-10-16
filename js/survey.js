/* Recruitment Survey: survey templates and their questions.
   Fields mirror the real app (recruitment/models.py): SurveyTemplate (title, description) and RecruitmentSurvey
   (question, type, options, mandatory, recruitments, templates). Demo data only. */
MODULES[1].active = "Recruitment Survey";
Object.assign(ICONS, {
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16zM13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>'
});
const TYPES = { checkbox: "Yes/No", options: "Choices", multiple: "Multiple Choice", text: "Text", number: "Number", percentage: "Percentage", date: "Date", textarea: "Textarea", file: "File Upload", rating: "Rating" };
const REC = window.JOBS.list.map(j => j.title);
const T = [
  { id: 1, title: "Culture Fit Survey", description: "Understand how a candidate's values and working style match the team.", qs: [
    { q: "What kind of work environment helps you do your best work?", type: "textarea", req: true, recs: [REC[0], REC[1]] },
    { q: "How do you prefer to receive feedback?", type: "options", opts: "Written, Verbal, Regular 1:1s, Peer reviews", req: false, recs: [REC[1]] },
    { q: "Rate how important work-life balance is to you.", type: "rating", req: false, recs: [REC[0]] }] },
  { id: 2, title: "Technical Screening", description: "Quick technical background check before the first interview.", qs: [
    { q: "How many years of professional experience do you have?", type: "number", req: true, recs: [REC[0], REC[2], REC[7]] },
    { q: "Which of these tools have you used in production?", type: "multiple", opts: "Python, Django, React, Docker, AWS, PostgreSQL", req: true, recs: [REC[0], REC[2]] },
    { q: "Share a link to your GitHub or portfolio.", type: "text", req: false, recs: [REC[0], REC[7]] },
    { q: "Upload a sample of your recent work.", type: "file", req: false, recs: [REC[1]] }] },
  { id: 3, title: "Candidate Experience", description: "Feedback from candidates about how the hiring process felt.", qs: [
    { q: "Was the job description clear and accurate?", type: "checkbox", req: false, recs: [REC[1]] },
    { q: "How would you rate the interview process?", type: "rating", req: true, recs: [REC[1]] }] },
  { id: 4, title: "Reference Check", description: "Questions to ask a candidate's former manager or colleague.", qs: [
    { q: "How long did you work with the candidate?", type: "text", req: true, recs: [] },
    { q: "Would you rehire this person?", type: "checkbox", req: true, recs: [] },
    { q: "When did the candidate leave?", type: "date", req: false, recs: [] }] }
];
const S = { sel: 1, q: "" }, cur = () => T.find(t => t.id === S.sel);
let nid = 10, qid = 100; T.forEach(t => t.qs.forEach(q => q.id = qid++));
const used = t => new Set(t.qs.flatMap(q => q.recs)).size;

function drawList() {
  const list = T.filter(t => !S.q || t.title.toLowerCase().includes(S.q));
  $("#svlist").innerHTML = "<h4>Templates</h4>" + (list.length ? list.map(t => `<button class="tpl ${t.id === S.sel ? "on" : ""}" data-id="${t.id}"><b>${esc(t.title)}</b><small>${t.qs.length} question${t.qs.length === 1 ? "" : "s"} · ${used(t)} opening${used(t) === 1 ? "" : "s"}</small></button>`).join("") : '<div class="svnone">No templates found</div>');
}
function drawMain() {
  const t = cur(), m = $("#svmain");
  if (!t) { m.innerHTML = '<div class="svnone">Select or create a template.</div>'; return; }
  m.innerHTML = `<div class="svh"><div><h2>${esc(t.title)}</h2>${t.description ? `<p>${esc(t.description)}</p>` : ""}<div class="meta"><span class="mchip">${t.qs.length} question${t.qs.length === 1 ? "" : "s"}</span><span class="mchip">${t.qs.filter(q => q.req).length} mandatory</span><span class="mchip">Used in ${used(t)} opening${used(t) === 1 ? "" : "s"}</span></div></div>
    <div class="svact"><button class="ibtn" data-a="edit" aria-label="Edit template" title="Edit">${ic("edit", 18)}</button><button class="ibtn" data-a="dup" aria-label="Duplicate template" title="Duplicate">${ic("copy", 18)}</button><button class="ibtn del" data-a="del" aria-label="Delete template" title="Delete">${ic("trash", 18)}</button></div></div>
    ${t.qs.map((q, i) => `<div class="q" style="animation-delay:${i * 40}ms"><span class="no">${i + 1}</span><div><div class="qt">${esc(q.q)}</div>
      <div class="qm"><span class="tp">${TYPES[q.type]}</span>${q.req ? '<span class="req">Mandatory</span>' : ""}${(q.type === "options" || q.type === "multiple") && q.opts ? q.opts.split(",").map(o => `<span class="opt">${esc(o.trim())}</span>`).join("") : ""}</div>
      ${q.recs.length ? `<div class="rec">${q.recs.map(esc).join(" · ")}</div>` : ""}</div>
      <div class="qa"><button class="ibtn" data-qe="${q.id}" aria-label="Edit question">${ic("edit", 17)}</button><button class="ibtn del" data-qd="${q.id}" aria-label="Delete question">${ic("trash", 17)}</button></div></div>`).join("")}
    <button class="addq" id="addq">${ic("plus", 18)}Add question</button>`;
}
const draw = () => { drawList(); drawMain(); };

function templateModal(t) {
  const m = openModal(`<form novalidate><div class="mhead"><h2>${t ? "Edit" : "New"} survey template</h2><button type="button" class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody"><div class="g2s"><div class="fld full" data-f="title"><label>Title<em>*</em></label><input class="in" name="title" maxlength="50" value="${t ? esc(t.title) : ""}" placeholder="e.g. Phone screen"><div class="ferr">Please enter a title.</div></div>
    <div class="fld full"><label>Description</label><textarea class="in" name="description" style="height:96px;padding:10px 12px" placeholder="What is this template for?">${t ? esc(t.description) : ""}</textarea></div></div></div>
    <div class="mfoot"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn blue">${t ? "Save" : "Create"}</button></div></form>`, "sm");
  m.querySelector("form").onsubmit = e => {
    e.preventDefault(); const f = e.target, title = f.title.value.trim();
    if (!title || T.some(x => x !== t && x.title.toLowerCase() === title.toLowerCase())) { const fl = f.querySelector('[data-f="title"]'); fl.classList.add("err"); fl.querySelector(".ferr").textContent = title ? "A template with this title already exists." : "Please enter a title."; return; }
    if (t) { t.title = title; t.description = f.description.value.trim(); } else { const n = { id: nid++, title, description: f.description.value.trim(), qs: [] }; T.unshift(n); S.sel = n.id; }
    closeModal(m); draw(); toast(t ? "Template updated" : "Template created");
  };
}
function questionModal(q) {
  const t = cur(), v = q || { q: "", type: "text", opts: "", req: false, recs: [] }; const recs = [...v.recs];
  const m = openModal(`<form novalidate><div class="mhead"><h2>${q ? "Edit" : "Add"} question</h2><button type="button" class="mx" data-close aria-label="Close">×</button></div>
    <div class="mbody"><div class="g2s"><div class="fld full" data-f="q"><label>Question<em>*</em></label><textarea class="in" name="q" style="height:84px;padding:10px 12px" placeholder="Type your question">${esc(v.q)}</textarea><div class="ferr">Please enter the question.</div></div>
    <div class="fld"><label>Answer type<em>*</em></label><select class="in" name="type">${Object.entries(TYPES).map(([k, n]) => `<option value="${k}" ${k === v.type ? "selected" : ""}>${n}</option>`).join("")}</select></div>
    <div class="fld"><label>&nbsp;</label><label class="tile"><span class="ttx"><b>Mandatory</b></span><input type="checkbox" name="req" ${v.req ? "checked" : ""}><span class="sw"></span></label></div>
    <div class="fld full" id="optwrap" data-f="opts"><label>Choices<em>*</em></label><input class="in" name="opts" value="${esc(v.opts || "")}" placeholder="Separate choices with commas"><div class="ferr">Add at least one choice.</div><div class="opts-note">Only used for Choices and Multiple Choice.</div></div></div></div>
    <div class="mfoot"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn blue">${q ? "Save" : "Add question"}</button></div></form>`);
  const f = m.querySelector("form");
  const typeUi = () => { m.querySelector("#optwrap").style.display = ["options", "multiple"].includes(f.type.value) ? "" : "none"; }; typeUi(); f.type.onchange = typeUi;
  f.onsubmit = e => {
    e.preventDefault(); const needs = ["options", "multiple"].includes(f.type.value), qBad = !f.q.value.trim(), oBad = needs && !f.opts.value.trim();
    f.querySelector('[data-f="q"]').classList.toggle("err", qBad); f.querySelector('[data-f="opts"]').classList.toggle("err", oBad);
    if (qBad || oBad) return;
    const d = { q: f.q.value.trim(), type: f.type.value, opts: needs ? f.opts.value.split(",").map(s => s.trim()).filter(Boolean).join(", ") : "", req: f.req.checked, recs };
    if (q) Object.assign(q, d); else t.qs.push({ id: qid++, ...d });
    closeModal(m); draw(); toast(q ? "Question updated" : "Question added");
  };
}

function renderSurvey() {
  document.getElementById("content").innerHTML = `
  <header class="phead"><h1>Recruitment Survey</h1>
    <label class="xsearch" id="xs">${ic("search", 19)}<input id="q" type="search" placeholder="Search survey templates" aria-label="Search survey templates"></label>
    <div class="xtools"><button class="xbtn primary" id="newBtn" aria-label="New template">${ic("plus", 19)}<span class="xl">New template</span></button></div></header>
  <div class="svwrap"><aside class="svlist" id="svlist"></aside><section class="svmain" id="svmain"></section></div>`;
  $("#xs").addEventListener("click", () => $("#q").focus());
  $("#q").addEventListener("input", e => { S.q = e.target.value.toLowerCase(); drawList(); });
  $("#newBtn").onclick = () => templateModal();
  $("#svlist").addEventListener("click", e => { const b = e.target.closest(".tpl"); if (b) { S.sel = +b.dataset.id; draw(); } });
  $("#svmain").addEventListener("click", e => {
    const t = cur(); if (!t) return; const a = e.target.closest("[data-a]"), qe = e.target.closest("[data-qe]"), qd = e.target.closest("[data-qd]");
    if (e.target.closest("#addq")) questionModal();
    else if (qe) questionModal(t.qs.find(q => q.id === +qe.dataset.qe));
    else if (qd) confirmBox("Delete question", "This question will be removed from the template.", "Delete", true, () => { t.qs = t.qs.filter(q => q.id !== +qd.dataset.qd); draw(); toast("Question deleted"); });
    else if (a && a.dataset.a === "edit") templateModal(t);
    else if (a && a.dataset.a === "dup") { const n = { id: nid++, title: t.title + " (copy)", description: t.description, qs: t.qs.map(q => ({ ...q, id: qid++, recs: [...q.recs] })) }; T.unshift(n); S.sel = n.id; draw(); toast("Template duplicated"); }
    else if (a && a.dataset.a === "del") confirmBox("Delete template", `"${esc(t.title)}" and its questions will be deleted.`, "Delete", true, () => { T.splice(T.indexOf(t), 1); S.sel = T[0] ? T[0].id : 0; draw(); toast("Template deleted"); });
  });
  draw();
}
window.PAGE_RENDER = renderSurvey;
