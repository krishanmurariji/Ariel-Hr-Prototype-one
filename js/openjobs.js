/* Open Job Listings: the public page that shows every recruitment that is open, published and active
   (same rule as the real open_recruitments view). Each card has "Apply Now" (opens the application form
   page) and "Details" (opens the job panel). Demo data: js/jobs-data.js. */
(function () {
  const J = window.JOBS, TODAY = "2026-10-15";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ico = (d, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const $ = id => document.getElementById(id);
  const fmt = iso => iso ? new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
  const ago = iso => { const d = Math.max(0, Math.round((new Date(TODAY) - new Date(iso + "T00:00:00")) / 864e5)); return d < 1 ? "today" : d < 7 ? d + " day" + (d === 1 ? "" : "s") + " ago" : d < 30 ? Math.round(d / 7) + " week" + (Math.round(d / 7) === 1 ? "" : "s") + " ago" : Math.round(d / 30) + " month" + (Math.round(d / 30) === 1 ? "" : "s") + " ago"; };
  const open = J.list.filter(j => j.active && !j.closed && j.published);
  const state = { q: "" };
  const applyUrl = id => "apply.html?recruitmentId=" + id;

  $("sIcon").innerHTML = ico('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', 18);
  const visible = () => open.filter(j => (!state.role || j.positions.includes(state.role)) && (!state.q || (j.title + " " + j.positions.join(" ") + " " + j.skills.join(" ") + " " + (j.company || "")).toLowerCase().includes(state.q)));

  const plain = h => { const d = document.createElement("div"); d.innerHTML = (h || "").replace(/<\/(p|li|div|h\d)>/gi, "$& "); return d.textContent.replace(/\s+/g, " ").trim(); };
  const roles = [...new Set(open.flatMap(j => j.positions))].sort();
  $("role").insertAdjacentHTML("beforeend", roles.map(r => `<option>${esc(r)}</option>`).join(""));
  $("fIcon").innerHTML = ico('<path d="M3 5h18l-7 8v6l-4-2v-4z"/>', 16);
  state.role = "";

  function draw() {
    const list = visible();
    $("out").innerHTML = list.length ? list.map((j, i) => `<article class="job" style="animation-delay:${i * 50}ms">
      <div class="jtop"><h3>${esc(j.title)}</h3><span class="ago">${ago(j.start)}</span></div>
      <div class="chips">${j.positions.map(p => `<span>${esc(p)}</span>`).join("")}</div>
      <p class="jdesc">${esc(plain(j.description))}</p>
      ${j.skills.length ? `<div class="jskills">${j.skills.slice(0, 4).map(k => `<span>${esc(k)}</span>`).join("")}${j.skills.length > 4 ? `<span>+${j.skills.length - 4}</span>` : ""}</div>` : ""}
      <div class="jbtns"><button class="dbtn" data-id="${j.id}">Details</button><a class="apply" href="${applyUrl(j.id)}">Apply Now</a></div></article>`).join("") : '<div class="none">No open job listings match your search.</div>';
  }
  $("role").addEventListener("change", e => { state.role = e.target.value; draw(); });

  /* details panel: title, description, job positions, Apply Now */
  let panel = null;
  function close() { if (!panel) return; const s = panel; panel = null; s.classList.remove("show"); setTimeout(() => s.remove(), 280); }
  function details(j) {
    close();
    const s = document.createElement("div"); s.className = "dscrim";
    s.innerHTML = `<aside class="panel" role="dialog" aria-modal="true"><div class="ph"><span>Recruitment details</span><button class="mx" aria-label="Close">×</button></div>
      <div class="pb"><h2>${esc(j.title)}</h2><div class="desc">${j.description || ""}</div><h4>Job positions</h4><ul class="plist">${j.positions.map(p => `<li>${ico('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7M3 13h18"/>', 16)}${esc(p)}</li>`).join("")}</ul></div>
      <div class="pf"><button class="btn ghost" data-close>Close</button><a class="btn blue full" href="${applyUrl(j.id)}">Apply Now</a></div></aside>`;
    document.body.appendChild(s); panel = s; requestAnimationFrame(() => s.classList.add("show"));
    s.addEventListener("mousedown", e => { if (e.target === s) close(); }); s.querySelector(".mx").onclick = close; s.querySelector("[data-close]").onclick = close;
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  $("out").addEventListener("click", e => { const b = e.target.closest(".dbtn"); if (b) details(open.find(j => j.id === +b.dataset.id)); });
  $("q").addEventListener("input", e => { state.q = e.target.value.toLowerCase(); draw(); });
  draw();
})();
