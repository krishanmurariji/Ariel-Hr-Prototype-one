/* Application form: the public page a candidate fills for one open recruitment (?recruitmentId=ID&utm_source=...).
   Sections mirror the real form: Resume, Profile image (only when the job asks), Personal information, Job details,
   Current location, Education, Experience. Demo only: submit shows a success state. */
(function () {
  const J = window.JOBS, root = document.getElementById("root");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ico = (d, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {
    file: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7M3 13h18"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', up: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>', spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>', warn: '<path d="M12 8v5M12 17h.01"/><circle cx="12" cy="12" r="9"/>'
  };
  const q = new URLSearchParams(location.search), id = +q.get("recruitmentId"), src = q.get("utm_source");
  const job = J.list.find(j => j.id === id && j.active && !j.closed && j.published);

  if (!job) {
    root.innerHTML = `<div class="state"><div class="big bad">${ico(I.warn, 30)}</div><h2>This job is no longer open</h2><p>The recruitment you are looking for is closed, unpublished or does not exist.</p><a class="btn" href="open-jobs.html" style="display:inline-flex">View open jobs</a></div>`;
    return;
  }
  document.title = "Apply · " + job.title;

  const COUNTRIES = ["India", "United States", "United Kingdom", "Canada", "Australia", "Germany", "Singapore", "United Arab Emirates"];
  const STATES = ["Delhi", "Haryana", "Karnataka", "Maharashtra", "Tamil Nadu", "Uttar Pradesh", "Telangana", "West Bengal", "Gujarat"];
  const DEGREES = ["High School", "Diploma", "Bachelor's", "Master's", "Doctorate", "Other"];
  const FIELDS = ["Computer Science", "Information Technology", "Electronics", "Mechanical", "Business Administration", "Commerce", "Arts", "Other"];
  const field = (name, label, html, req, extra = "") => `<div class="fld ${extra}" data-f="${name}"><label>${label}${req ? "<em>*</em>" : ""}</label>${html}<div class="ferr"></div></div>`;
  const inp = (name, type = "text", ph = "", extra = "") => `<input class="in" name="${name}" type="${type}" placeholder="${ph}" ${extra}>`;
  const sel = (name, opts, ph) => `<select class="in" name="${name}"><option value="">${ph}</option>${opts.map(o => `<option>${esc(o)}</option>`).join("")}</select>`;
  const sec = (icon, title, body, add = "") => `<section class="sec"><div class="sh"><div><span class="badge">${ico(icon)}</span><h3>${title}</h3></div>${add}</div>${body}</section>`;

  const skillPool = [...new Set(J.list.flatMap(j => j.skills))];

  root.innerHTML = `
  <div class="hero"><div class="wrap"><span class="hmark"><img src="assets/brain.png?v=2" alt=""></span><div>
    <small>You're applying for</small><h1>${esc(job.title)}</h1>
    <div class="hmeta"><span>${esc(job.company || "Ariel Software Solutions")}</span>${job.vacancy ? `<span>${job.vacancy} opening${job.vacancy > 1 ? "s" : ""}</span>` : ""}${job.positions.map(p => `<span class="pos">${esc(p)}</span>`).join("")}</div></div></div></div>
  <div class="layout">
    <aside class="info"><div class="tabs"><button class="tab on" data-t="jd">Job Description</button><button class="tab" data-t="rp" disabled>Resume Preview</button></div>
      <div class="ipanel" id="ipanel">${job.description || '<div class="empty">No description provided.</div>'}</div></aside>
    <form id="form" novalidate>
      ${sec(I.file, "Resume", `<div class="fld" data-f="resume"><label class="drop" id="drop"><span class="ic">${ico(I.up)}</span><b>Click to upload or drag &amp; drop</b><small>PDF, DOC or DOCX · max 5 MB</small><input type="file" id="resume" accept=".pdf,.doc,.docx"></label><div class="ferr"></div></div>
        <div id="rinfo"></div>
        <button type="button" class="ai" id="ai" disabled>${ico(I.spark, 16)}Autofill with AI</button><div class="aimsg" id="aimsg"></div>`)}
      ${job.optImage ? sec(I.cam, "Profile Image", `<div class="fld" data-f="photo"><label class="drop" id="pdrop"><span class="ic">${ico(I.cam)}</span><b>Upload a profile photo</b><small>PNG or JPG</small><input type="file" id="photo" accept="image/*"></label><div class="ferr"></div></div><div class="prev" id="pprev"></div>`) : ""}
      ${sec(I.user, "Personal Information", `<div class="g2">
        ${field("name", "Full name", inp("name", "text", "Your full name"), 1)}
        ${field("email", "Email", inp("email", "email", "name@example.com"), 1)}
        ${field("mobile", "Mobile", `<div class="phone"><select class="in" name="code"><option>+91</option><option>+1</option><option>+44</option><option>+61</option><option>+65</option><option>+971</option></select>${inp("mobile", "tel", "Phone number")}</div>`, 1)}
        ${field("dob", "Date of birth", inp("dob", "date", "", 'max="2008-12-31"'), 1)}
        ${field("gender", "Gender", sel("gender", ["Male", "Female", "Other"], "Select gender"), 1)}
        ${field("portfolio", "Portfolio / LinkedIn", inp("portfolio", "url", "https://"), 0)}
        </div>`)}
      ${sec(I.brief, "Job Details", `<div class="g2">
        ${field("position", "Job position", sel("position", job.positions, "Select position"), 1)}
        ${field("skills", "Skills", `<div class="tags" id="skills"><input placeholder="Type a skill and press Enter" autocomplete="off"><div class="sug"></div></div>`, 0)}
        ${field("referral", "Referred by (optional)", inp("referral", "text", "Employee name"), 0, "span2")}
        </div>`)}
      ${sec(I.pin, "Current Location", `<div class="g2">
        ${field("address", "Address", `<textarea class="in" name="address" maxlength="200" placeholder="House no., street, area"></textarea><div class="cnt" id="acnt">0 / 200</div>`, 0, "span2")}
        ${field("country", "Country", sel("country", COUNTRIES, "Select country"), 1)}
        ${field("state", "State", sel("state", STATES, "Select state"), 0)}
        ${field("city", "City", inp("city", "text", "City"), 0)}
        ${field("zip", "Zip code", inp("zip", "text", "Zip / PIN", 'inputmode="numeric"'), 0)}
        </div>`)}
      ${sec(I.cap, "Education Details", `<div id="edu"></div>`, `<button type="button" class="addrow" data-add="edu">${ico(I.plus, 14)}Add education</button>`)}
      ${sec(I.brief, "Experience Details", `<div id="exp"></div><label class="tog" style="margin-top:6px"><input type="checkbox" id="fresher"><span class="track"></span>I'm a fresher with no work experience</label>`, `<button type="button" class="addrow" data-add="exp" id="addexp">${ico(I.plus, 14)}Add experience</button>`)}
      <div class="submit"><button class="btn" type="submit" id="send">Submit Application${ico('<path d="M5 12h14M13 6l6 6-6 6"/>', 16)}</button></div>
    </form>
  </div>
  <div class="toast" id="toast"></div>`;

  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const toast = m => { const t = document.getElementById("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2400); };

  /* repeatable rows */
  const eduRow = () => `<div class="rowc"><button type="button" class="rm" aria-label="Remove">${ico(I.trash, 15)}</button><div class="g2">
    ${field("institute", "Institution", inp("institute", "text", "College / university"), 0)}
    ${field("degree", "Degree", sel("degree", DEGREES, "Select degree"), 0)}
    ${field("study", "Field of study", sel("study", FIELDS, "Select field"), 0)}
    ${field("grade", "Grade / percentage", inp("grade", "text", "e.g. 8.2 CGPA"), 0)}
    ${field("estart", "Start date", inp("estart", "date"), 0)}${field("eend", "End date", inp("eend", "date"), 0)}</div></div>`;
  const expRow = () => `<div class="rowc"><button type="button" class="rm" aria-label="Remove">${ico(I.trash, 15)}</button><div class="g2">
    ${field("company", "Company", inp("company", "text", "Company name"), 0)}
    ${field("title", "Job title", inp("title", "text", "Your role"), 0)}
    ${field("xstart", "Start date", inp("xstart", "date"), 0)}${field("xend", "End date", inp("xend", "date"), 0)}
    ${field("salary", "Last salary (per year)", `<div class="iw"><span class="pre">₹</span><input class="in p" name="salary" inputmode="numeric" placeholder="0"><span class="suf">/ year</span></div>`, 0, "span2")}
    ${field("xdesc", "Responsibilities", '<textarea class="in" name="xdesc" placeholder="What did you do there?"></textarea>', 0, "span2")}</div></div>`;
  const addRow = k => { const box = $("#" + k); box.insertAdjacentHTML("beforeend", k === "edu" ? eduRow() : expRow()); };
  addRow("edu"); addRow("exp");
  root.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"); if (a) { addRow(a.dataset.add); return; }
    const r = e.target.closest(".rm"); if (r) r.closest(".rowc").remove();
  });
  $("#fresher").onchange = e => { $("#exp").style.display = e.target.checked ? "none" : ""; $("#addexp").style.display = e.target.checked ? "none" : ""; };

  /* tabs */
  const showTab = t => { $$(".tab").forEach(b => b.classList.toggle("on", b.dataset.t === t)); $("#ipanel").innerHTML = t === "jd" ? (job.description || '<div class="empty">No description provided.</div>') : (state.resumeUrl ? `<iframe src="${state.resumeUrl}"></iframe>` : '<div class="empty">Upload a PDF resume to preview it here.</div>'); };
  $$(".tab").forEach(b => b.onclick = () => !b.disabled && showTab(b.dataset.t));
  const state = { resume: null, resumeUrl: null, photo: null, skills: [] };

  /* resume upload */
  const drop = $("#drop"), rf = $("#resume");
  const setResume = f => {
    const fl = $('[data-f="resume"]'); fl.classList.remove("err");
    if (!f) return;
    if (!/\.(pdf|docx?)$/i.test(f.name)) { fl.classList.add("err"); fl.querySelector(".ferr").textContent = "Please upload a PDF, DOC or DOCX file."; return; }
    if (f.size > 5 * 1024 * 1024) { fl.classList.add("err"); fl.querySelector(".ferr").textContent = "File is larger than 5 MB."; return; }
    state.resume = f; if (state.resumeUrl) URL.revokeObjectURL(state.resumeUrl);
    const pdf = /\.pdf$/i.test(f.name); state.resumeUrl = pdf ? URL.createObjectURL(f) : null;
    $('[data-t="rp"]').disabled = !pdf;
    $("#rinfo").innerHTML = `<div class="fchip">${ico(I.ok, 16)}<span>${esc(f.name)}</span><small>${(f.size / 1024).toFixed(0)} KB</small></div>`;
    $("#ai").disabled = false; $("#aimsg").textContent = "";
    if (pdf) showTab("rp");
  };
  rf.onchange = () => setResume(rf.files[0]);
  ["dragover", "dragenter"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", e => setResume(e.dataTransfer.files[0]));
  $("#ai").onclick = () => {
    const b = $("#ai"); b.disabled = true; $("#rinfo").insertAdjacentHTML("beforeend", '<div class="conv" id="conv">Reading your resume…<div class="bar"><i></i></div></div>');
    setTimeout(() => {
      $("#conv").remove(); const f = n => $(`[name="${n}"]`);
      if (!f("city").value) f("city").value = "New Delhi"; if (!f("country").value) f("country").value = "India";
      if (!f("position").value && job.positions[0]) f("position").value = job.positions[0];
      job.skills.slice(0, 3).forEach(addSkill);
      $("#aimsg").textContent = "Details filled from your resume. Please review them before submitting."; b.disabled = false;
    }, 1300);
  };

  /* photo */
  if (job.optImage) {
    $("#photo").onchange = e => { const f = e.target.files[0]; if (!f) return; state.photo = f; $("#pprev").innerHTML = `<img src="${URL.createObjectURL(f)}" alt="Profile preview">`; $('[data-f="photo"]').classList.remove("err"); };
  }

  /* skills tag input */
  const tags = $("#skills"), tin = tags.querySelector("input"), sug = tags.querySelector(".sug");
  const drawTags = () => { tags.querySelectorAll(".tag").forEach(t => t.remove()); state.skills.forEach(s => tin.insertAdjacentHTML("beforebegin", `<span class="tag">${esc(s)}<button type="button" data-rm="${esc(s)}" aria-label="Remove ${esc(s)}">×</button></span>`)); };
  function addSkill(s) { s = s.trim(); if (!s || state.skills.some(x => x.toLowerCase() === s.toLowerCase())) return; state.skills.push(s); drawTags(); }
  const drawSug = () => {
    const v = tin.value.trim().toLowerCase(), m = skillPool.filter(s => (!v || s.toLowerCase().includes(v)) && !state.skills.includes(s)).slice(0, 8);
    sug.innerHTML = m.map(s => `<div data-s="${esc(s)}">${esc(s)}</div>`).join("") + (v && !skillPool.some(s => s.toLowerCase() === v) ? `<div class="new" data-s="${esc(tin.value.trim())}">Add "${esc(tin.value.trim())}"</div>` : "");
    tags.classList.toggle("open", !!sug.innerHTML);
  };
  tags.addEventListener("click", e => { tin.focus(); const r = e.target.closest("[data-rm]"); if (r) { state.skills = state.skills.filter(s => s !== r.dataset.rm); drawTags(); } });
  tin.addEventListener("input", drawSug); tin.addEventListener("focus", drawSug);
  tin.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addSkill(tin.value); tin.value = ""; drawSug(); } else if (e.key === "Backspace" && !tin.value) { state.skills.pop(); drawTags(); } });
  sug.addEventListener("mousedown", e => { const d = e.target.closest("[data-s]"); if (d) { e.preventDefault(); addSkill(d.dataset.s); tin.value = ""; drawSug(); } });
  tin.addEventListener("blur", () => tags.classList.remove("open"));

  $('[name="address"]').addEventListener("input", e => $("#acnt").textContent = e.target.value.length + " / 200");

  /* validation + submit */
  const mark = (name, msg) => { const f = root.querySelector(`[data-f="${name}"]`); if (!f) return; f.classList.toggle("err", !!msg); f.querySelector(".ferr").textContent = msg || ""; };
  root.addEventListener("input", e => { const f = e.target.closest(".fld"); if (f) f.classList.remove("err"); });
  $("#form").addEventListener("submit", e => {
    e.preventDefault(); const v = n => ($(`[name="${n}"]`).value || "").trim(); let bad = null;
    const need = (n, msg) => { const ok = !!v(n); mark(n, ok ? "" : msg); if (!ok && !bad) bad = n; return ok; };
    mark("resume", state.resume ? "" : "Please upload your resume."); if (!state.resume) bad = "resume";
    if (job.optImage) { mark("photo", state.photo ? "" : "Please upload a profile image."); if (!state.photo && !bad) bad = "photo"; }
    need("name", "Please enter your full name.");
    if (need("email", "Please enter your email.") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) { mark("email", "Enter a valid email address."); bad = bad || "email"; }
    if (need("mobile", "Please enter your mobile number.") && !/^\d{7,15}$/.test(v("mobile").replace(/[\s-]/g, ""))) { mark("mobile", "Enter a valid phone number."); bad = bad || "mobile"; }
    if (need("dob", "Please select your date of birth.")) { const age = (Date.now() - new Date(v("dob"))) / 31557600000; if (age < 16) { mark("dob", "You must be at least 16 years old."); bad = bad || "dob"; } }
    need("gender", "Please select your gender."); need("position", "Please choose a job position."); need("country", "Please select your country.");
    if (bad) { const el = root.querySelector(`[data-f="${bad}"]`); el && el.scrollIntoView({ behavior: "smooth", block: "center" }); toast("Please fix the highlighted fields"); return; }
    const b = $("#send"); b.disabled = true; b.textContent = "Submitting…";
    setTimeout(() => {
      root.innerHTML = `<div class="state"><div class="big">${ico(I.ok, 32)}</div><h2>Application submitted</h2><p>Thanks, ${esc(v("name"))}. We've received your application for <b>${esc(job.title)}</b>${src ? ` (via ${esc(src)})` : ""}. Our team will review it and get back to you by email.</p><a class="btn" href="open-jobs.html" style="display:inline-flex">Back to open jobs</a></div>`;
      window.scrollTo({ top: 0 });
    }, 900);
  });
})();
