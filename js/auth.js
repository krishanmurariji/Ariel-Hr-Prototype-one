/* Shared behaviour for the Ariel auth prototype pages. */

const ICON = {
  check: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-6.5"/></svg>',
  eye: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.9 10.9 0 0112 19c-6.4 0-10-7-10-7a18 18 0 014.1-4.9M9.9 5.2A10 10 0 0112 5c6.4 0 10 7 10 7a18 18 0 01-2.2 3.2M1 1l22 22"/><path d="M14.1 14.1a3 3 0 11-4.2-4.2"/></svg>',
};

/* Left-hand brand / showcase panel, injected so each page stays lean. */
function renderBrandPanel() {
  const el = document.getElementById("brand");
  if (!el) return;
  const feats = ["Core HR & directory", "Attendance & leave", "Payroll & payslips", "Recruitment & onboarding", "Performance reviews", "Exit & offboarding"];
  el.innerHTML = `
    <div>
      <h2>One place for your <span>people, payroll</span> and performance.</h2>
      <p class="lead">Ariel HR brings hiring, attendance, payroll and growth together, so your team spends less time on admin and more on people.</p>
    </div>
    <div class="showcase" aria-hidden="true">
      <div class="card-float c1"><small>Headcount</small><div class="big">1,284</div><div class="delta">▲ 4.2% this quarter</div>
        <div class="avatars"><b><img src="assets/people/p1.jpg" alt=""></b><b><img src="assets/people/p3.jpg" alt=""></b><b><img src="assets/people/p5.jpg" alt=""></b><b style="background:#f59e0b">+9</b></div></div>
      <div class="card-float c2"><small>Attendance today</small><div class="big">96.8%</div>
        <div class="bars"><i style="height:45%"></i><i style="height:60%"></i><i style="height:52%"></i><i style="height:70%"></i><i style="height:82%"></i><i style="height:76%"></i><i style="height:95%"></i></div></div>
      <div class="card-float c3"><small>Payroll run · October</small>
        <div class="row"><span class="dot"></span><span>Processing</span><span style="margin-left:auto;font-weight:600">72%</span></div>
        <div class="row"><div class="track"><i></i></div></div></div>
    </div>
    <div>
      <ul class="features" style="padding:0">${feats.map(f => `<li>${ICON.check}${f}</li>`).join("")}</ul>
      <footer>© ${new Date().getFullYear()} Ariel Software Solutions. All rights reserved.</footer>
    </div>`;
}

/* Show / hide password buttons */
function initToggles() {
  document.querySelectorAll(".toggle").forEach(btn => {
    const input = btn.parentElement.querySelector("input");
    btn.innerHTML = ICON.eye;
    btn.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.innerHTML = show ? ICON.eyeOff : ICON.eye;
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });
}

const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function setInvalid(field, msg) {
  field.classList.add("invalid");
  if (msg) field.querySelector(".error").textContent = msg;
}
function clearInvalid(field) { field.classList.remove("invalid"); }

function busy(btn, text) {
  btn.disabled = true;
  btn.dataset.label = btn.innerHTML;
  btn.innerHTML = `<span class="spinner"></span>${text}`;
}
function idle(btn) { btn.disabled = false; btn.innerHTML = btn.dataset.label; }

document.addEventListener("input", e => {
  window.dispatchEvent(new Event("ariel-pulse"));
  const f = e.target.closest(".field");
  if (f) clearInvalid(f);
});

document.addEventListener("DOMContentLoaded", () => {
  renderBrandPanel();
  initToggles();
  const page = document.body.dataset.page;
  ({ login: initLogin, forgot: initForgot, reset: initReset }[page] || (() => {}))();
});

/* ---------------- Login ---------------- */
function initLogin() {
  const form = document.getElementById("loginForm");
  const alertBox = document.getElementById("loginAlert");
  const btn = document.getElementById("loginBtn");

  form.addEventListener("submit", e => {
    e.preventDefault();
    alertBox.classList.remove("show");
    const email = form.email, pass = form.password;
    let ok = true;
    if (!isEmail(email.value.trim())) { setInvalid(email.closest(".field"), "Enter a valid work email address."); ok = false; }
    if (!pass.value) { setInvalid(pass.closest(".field"), "Enter your password."); ok = false; }
    if (!ok) return;

    busy(btn, "Signing in…");
    setTimeout(() => {
      // Prototype only: any password is accepted
      if (pass.value) {
        btn.innerHTML = `${ICON.check} Signed in`;
        alertBox.className = "alert ok show"; window.dispatchEvent(new Event("ariel-success"));
        alertBox.textContent = "Signed in. Opening your dashboard…";
        setTimeout(() => (location.href = "dashboard.html"), 1700);
      } else {
        idle(btn);
        alertBox.className = "alert show";
        alertBox.textContent = "Incorrect email or password. Please try again.";
      }
    }, 900);
  });
}

/* ---------------- Forgot password ---------------- */
function initForgot() {
  const form = document.getElementById("forgotForm");
  const btn = document.getElementById("forgotBtn");
  const formView = document.getElementById("formView");
  const sentView = document.getElementById("sentView");

  form.addEventListener("submit", e => {
    e.preventDefault();
    const email = form.email;
    if (!isEmail(email.value.trim())) { setInvalid(email.closest(".field"), "Enter a valid work email address."); return; }
    busy(btn, "Sending link…");
    setTimeout(() => {
      document.getElementById("sentTo").textContent = email.value.trim();
      formView.classList.add("hidden");
      sentView.classList.remove("hidden");
    }, 900);
  });

  document.getElementById("resendBtn").addEventListener("click", ev => {
    ev.target.textContent = "Link sent again ✓";
    setTimeout(() => (ev.target.textContent = "Resend email"), 2500);
  });
}

/* ---------------- Reset password ---------------- */
function initReset() {
  const form = document.getElementById("resetForm");
  const btn = document.getElementById("resetBtn");
  const pw = form.password, confirm = form.confirm;
  const bars = document.querySelectorAll(".strength i");
  const label = document.getElementById("strengthLabel");
  const rules = {
    len: v => v.length >= 8,
    case: v => /[a-z]/.test(v) && /[A-Z]/.test(v),
    num: v => /\d/.test(v),
    sym: v => /[^A-Za-z0-9]/.test(v),
  };
  const hintText = label.textContent;
  const colors = ["#ef4444", "#f59e0b", "#22c55e", "#16a34a"];
  const names = ["Weak", "Fair", "Good", "Strong"];

  pw.addEventListener("input", () => {
    let score = 0;
    for (const [k, test] of Object.entries(rules)) {
      if (test(pw.value)) score++;
    }
    bars.forEach((b, i) => (b.style.background = pw.value && i < score ? colors[score - 1] : ""));
    label.textContent = pw.value ? `Strength: ${names[Math.max(score - 1, 0)]}` : hintText;
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    if (!Object.values(rules).every(t => t(pw.value))) { setInvalid(pw.closest(".field"), "Password doesn't meet all the requirements."); ok = false; }
    if (confirm.value !== pw.value || !confirm.value) { setInvalid(confirm.closest(".field"), "Passwords do not match."); ok = false; }
    if (!ok) return;
    busy(btn, "Updating password…");
    setTimeout(() => {
      document.getElementById("formView").classList.add("hidden");
      document.getElementById("doneView").classList.remove("hidden");
    }, 900);
  });
}

/* The full Ariel logo as a real 3D object. Every letter, the brain and the tagline were traced
   from the 2D logo into vector shapes (js/logo-paths.js) and extruded with Three.js. */
function initLogo3D() {
  const cv = document.getElementById("net");
  if (!cv) return;
  if (!window.THREE || !window.LOGO_PATHS) {          // offline / blocked CDN: show the flat logo instead
    const img = new Image(); img.src = "assets/logo.webp"; img.alt = "Ariel"; img.style.cssText = "position:absolute;inset:0;margin:auto;width:70%";
    cv.replaceWith(img); return;
  }
  const THREE = window.THREE, P = window.LOGO_PATHS;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("still");
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  const scene = new THREE.Scene(), FOV = 26;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 20000);

  /* vector loops -> THREE shapes (holes are detected from winding) */
  function shapes(loops) {
    const sp = new THREE.ShapePath();
    for (const l of loops) {
      const p = new THREE.Path();
      for (const s of l) {
        if (s[0] === "M") p.moveTo(s[1], -s[2]);
        else if (s[0] === "L") p.lineTo(s[1], -s[2]);
        else p.bezierCurveTo(s[1], -s[2], s[3], -s[4], s[5], -s[6]);
      }
      p.closePath(); sp.subPaths.push(p);
    }
    return sp.toShapes(false);
  }
  function solid(loops, depth, bevel, mat) {
    const g = new THREE.ExtrudeGeometry(shapes(loops), { depth, curveSegments: 10, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * .8, bevelSegments: 3 });
    return new THREE.Mesh(g, mat);
  }

  const inkMat = new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: .45, metalness: .0, clearcoat: .8, clearcoatRoughness: .25 });
  const brainMat = new THREE.MeshStandardMaterial({ color: 0x1273de, emissive: 0x1e88f5, emissiveIntensity: .12, roughness: .3, metalness: .1 });
  const smallMat = new THREE.MeshStandardMaterial({ color: 0x1b1b20, roughness: .5, metalness: .05 });

  const logo = new THREE.Group(), word = solid(P.layers.word, 90, 7, inkMat), brain = solid(P.layers.brain, 46, 4, brainMat), small = solid(P.layers.small, 14, 1.6, smallMat);
  brain.position.z = 22;
  logo.add(word, brain, small);
  const wrap = new THREE.Group(); wrap.add(logo); logo.position.set(-P.w / 2, P.h / 2, -45); scene.add(wrap);

  /* soft floor shadow */
  const sc = document.createElement("canvas"); sc.width = sc.height = 256; const sx = sc.getContext("2d");
  const gr = sx.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(20,40,80,.28)"); gr.addColorStop(1, "rgba(20,40,80,0)");
  sx.fillStyle = gr; sx.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2300, 520), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -P.h / 2 - 190; scene.add(shadow);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x9fb4d0, .35));
  const key = new THREE.DirectionalLight(0xffffff, .9); key.position.set(-500, 900, 1400); scene.add(key);
  const rim = new THREE.PointLight(0x4aa3ff, .8, 0, 2); rim.position.set(900, -200, -500); scene.add(rim);
  const fill = new THREE.PointLight(0x7cc0ff, .35, 0, 2); fill.position.set(-900, 300, 600); scene.add(fill);

  let w = 1, h = 1, t0 = performance.now(), mx = 0, my = 0, rx = 0, ry = 0, boost = 0, spin = 0, spinAt = 0;
  function resize() {
    const r = cv.getBoundingClientRect(); w = Math.max(r.width, 1); h = Math.max(r.height, 1);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    camera.position.set(0, 0, (P.w / .56) / (2 * Math.tan(FOV * Math.PI / 360) * camera.aspect)); camera.lookAt(0, 0, 0);
  }
  const ease = k => 1 - Math.pow(1 - k, 4);

  function frame(now) {
    const el = still ? 9e3 : now - t0, e = ease(Math.min(el / 2200, 1));
    rx += (my * .18 - rx) * .06; ry += (mx * .38 - ry) * .06;
    boost *= .94;
    let s = 0; if (spin) { const k = Math.min((now - spinAt) / 1500, 1); s = ease(k) * Math.PI * 2; if (k >= 1) spin = 0; }
    const idle = still ? 0 : Math.sin(now / 2600) * .07;
    wrap.rotation.set(-.06 + rx + (1 - e) * .25, (1 - e) * -1.25 + ry + idle + s, 0);
    wrap.position.y = (1 - e) * -90 + (still ? 0 : Math.sin(now / 1900) * 14);
    brain.position.z = -50 + e * 72 + boost * 14;
    brainMat.emissiveIntensity = .12 + boost * .7 + (still ? 0 : (Math.sin(now / 900) * .5 + .5) * .08);
    shadow.material.opacity = .4 + e * .6;
    renderer.render(scene, camera);
    if (!still) requestAnimationFrame(frame);
  }

  const host = cv.parentElement;
  host.addEventListener("pointermove", ev => { const r = cv.getBoundingClientRect(); mx = (ev.clientX - r.left) / r.width * 2 - 1; my = (ev.clientY - r.top) / r.height * 2 - 1; });
  host.addEventListener("pointerleave", () => { mx = my = 0; });
  let last = 0;
  window.addEventListener("ariel-pulse", () => { const n = performance.now(); if (n - last > 250) { last = n; boost = Math.min(boost + .8, 1.4); } });
  window.addEventListener("ariel-success", () => { boost = 2; spin = 1; spinAt = performance.now(); });
  addEventListener("resize", () => { resize(); if (still) frame(0); });
  resize(); requestAnimationFrame(frame);
}
document.addEventListener("DOMContentLoaded", initLogo3D);
/* Faded circuit traces behind the 3D logo (same visual language as the logo's brain: thin lines ending in ring nodes) */
function initLines() {
  const cv = document.getElementById("lines");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("still");
  const BLUE = "30,136,245", DEEP = "11,95,208";
  const DIRS = Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)]);
  let w, h, cx, cy, bw, bh, traces = [], t0 = performance.now(), glow = 0;
  const rng = (s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(11);

  function build() {
    const R = rng, N = 22, m = 30; traces = [];
    for (let i = 0; i < N; i++) {
      const ang = (i / N) * Math.PI * 2 + (R() - .5) * .1;
      let d = Math.round(ang / (Math.PI / 4)) & 7;
      let x = cx + Math.cos(ang) * bw * .52, y = cy + Math.sin(ang) * bh * .62;
      const pts = [[x, y]], ox = Math.cos(ang), oy = Math.sin(ang), maxSeg = 3 + ((R() * 4) | 0);
      for (let s = 0; s < maxSeg; s++) {
        const len = 50 + R() * 120, nx = x + DIRS[d][0] * len, ny = y + DIRS[d][1] * len;
        if (nx < m || nx > w - m || ny < m || ny > h - m) {
          const k = Math.min(...[[m - x, DIRS[d][0]], [w - m - x, DIRS[d][0]], [m - y, DIRS[d][1]], [h - m - y, DIRS[d][1]]]
            .filter(([a, b]) => b && a / b > 0).map(([a, b]) => a / b), len);
          if (k > 12) pts.push([x + DIRS[d][0] * k, y + DIRS[d][1] * k]);
          break;
        }
        x = nx; y = ny; pts.push([x, y]);
        const nd = (d + (R() < .5 ? 1 : -1) + 8) & 7;
        d = DIRS[nd][0] * ox + DIRS[nd][1] * oy > -.1 ? nd : d;
      }
      if (pts.length < 3) continue;
      const cum = [0]; for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      traces.push({ pts, cum, total: cum[cum.length - 1], delay: 300 + R() * 1400, next: 2500 + R() * 4500, pulses: [], lit: 0 });
    }
  }
  function resize() {
    const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
    w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    bw = w * .56; bh = bw * 851 / 2000; cx = w / 2; cy = h / 2 - h * .02; build();
  }
  const at = (tr, s) => {
    s = Math.max(0, Math.min(s, tr.total)); let k = 1; while (k < tr.cum.length - 1 && tr.cum[k] < s) k++;
    const f = (s - tr.cum[k - 1]) / ((tr.cum[k] - tr.cum[k - 1]) || 1);
    return [tr.pts[k - 1][0] + (tr.pts[k][0] - tr.pts[k - 1][0]) * f, tr.pts[k - 1][1] + (tr.pts[k][1] - tr.pts[k - 1][1]) * f];
  };
  const fire = now => { traces.forEach(tr => tr.pulses.push(now + Math.random() * 400)); glow = 1; };

  function frame(now) {
    const el = still ? 9e3 : now - t0; ctx.clearRect(0, 0, w, h); glow *= .965;
    for (const tr of traces) {
      const prog = Math.min(Math.max((el - tr.delay) / 1800, 0), 1), len = tr.total * (1 - Math.pow(1 - prog, 3));
      if (!still && el > tr.next) { tr.pulses.push(now); tr.next = el + 3500 + Math.random() * 4500; }
      ctx.lineJoin = ctx.lineCap = "round"; ctx.lineWidth = 1.3; ctx.strokeStyle = `rgba(${BLUE},${.28 + glow * .3})`;
      ctx.beginPath(); ctx.moveTo(...tr.pts[0]);
      for (let k = 1; k < tr.pts.length && tr.cum[k - 1] < len; k++) ctx.lineTo(...(tr.cum[k] <= len ? tr.pts[k] : at(tr, len)));
      ctx.stroke();
      tr.pulses = tr.pulses.filter(t => (now - t) * .3 < tr.total + 60);
      for (const t of tr.pulses) {
        const s = (now - t) * .3; if (s < 0) continue;
        for (let j = 0; j < 12; j++) { if (s - j * 4 > len) continue; const a = at(tr, s - j * 4), b = at(tr, s - j * 4 - 4);
          ctx.strokeStyle = `rgba(${DEEP},${(1 - j / 12) * .85})`; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); }
        if (s >= tr.total - 4 && s < tr.total + 4) tr.lit = 1;
      }
      tr.lit *= .96;
      if (prog >= 1 || still) {
        const [ex, ey] = tr.pts[tr.pts.length - 1], a = .6 + tr.lit * .4;
        ctx.fillStyle = "#fff"; ctx.strokeStyle = `rgba(${BLUE},${a})`; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(ex, ey, 4.5 + tr.lit * 2, 0, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = `rgba(${DEEP},${a})`; ctx.beginPath(); ctx.arc(ex, ey, 1.6, 0, 7); ctx.fill();
      }
    }
    if (!still) requestAnimationFrame(frame);
  }
  let last = 0;
  window.addEventListener("ariel-pulse", () => { const n = performance.now(); if (n - last > 450) { last = n; fire(n); } });
  window.addEventListener("ariel-success", () => { const n = performance.now(); fire(n); setTimeout(() => fire(performance.now()), 500); });
  addEventListener("resize", () => { resize(); if (still) frame(performance.now()); });
  resize(); requestAnimationFrame(frame);
}
document.addEventListener("DOMContentLoaded", initLines);