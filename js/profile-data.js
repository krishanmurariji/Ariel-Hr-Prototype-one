/* Demo extras for the candidate profile: the rest of the application form (date of birth, address, education,
   work history, salary), survey answers, documents and skill zones. Worked out from each candidate, so it is stable. */
(function () {
  const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const pick = (arr, h, n = 0) => arr[(h + n * 7) % arr.length];
  const CITIES = [["Bengaluru", "Karnataka"], ["Pune", "Maharashtra"], ["Mumbai", "Maharashtra"], ["Gurugram", "Haryana"], ["Hyderabad", "Telangana"], ["Noida", "Uttar Pradesh"], ["Chennai", "Tamil Nadu"]];
  const SCHOOLS = [["Delhi Technological University", "Delhi"], ["NIT Surathkal", "Karnataka"], ["VIT Vellore", "Tamil Nadu"], ["COEP Pune", "Maharashtra"], ["IIIT Hyderabad", "Telangana"], ["BITS Pilani", "Rajasthan"]];
  const COMPANIES = ["Kestrel Digital", "Northwind Technologies", "BlueOrbit Labs", "Quill Systems", "Fernhill Software", "Apex Cloud", "Lumen Analytics", "Crestline Tech"];
  const TITLES = ["Software Engineer II", "Software Engineer I", "Senior Associate", "Associate Consultant", "Analyst", "Team Lead"];
  const REASONS = ["I feel it is time to move forward and focus on my personal and professional growth. I am grateful for the opportunities and knowledge I gained here, and I believe exploring new opportunities will let me take on fresh challenges and work toward my long-term career goals.", "I am looking for a role with more ownership and a bigger scope than my current team can offer.", "My current company is restructuring and I want a stable team where I can grow for the long term."];
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const d = (y, m) => MONTHS[m % 12] + " 1, " + y;

  PIPE.fillProfile = function (c) {
    const h = hash(c.name), [city, state] = pick(CITIES, h), [school, sloc] = pick(SCHOOLS, h, 1), yrs = Math.max(0, c.exp);
    const cur = (8 + h % 18) * 100000, want = Math.round(cur * (1.1 + (h % 30) / 100) / 10000) * 10000;
    const exp = []; let end = { y: 2026, m: 9, label: "Present" };
    for (let i = 0; i < Math.min(3, Math.max(0, Math.ceil(yrs / 3))); i++) {
      const len = i === 0 ? Math.min(yrs, 3) : Math.min(3, Math.max(1, yrs - 3 * i)), sy = end.y - len;
      exp.push({ title: pick(TITLES, h, i), company: pick(COMPANIES, h, i + 2), from: d(sy, 5 + i), to: end.label === "Present" ? "Present" : d(end.y, 4), where: pick(CITIES, h, i + 3)[0] + ", " + pick(CITIES, h, i + 3)[1] });
      end = { y: sy, m: 5, label: "" };
    }
    return {
      dob: (1988 + h % 12) + "-" + String(1 + h % 12).padStart(2, "0") + "-" + String(1 + h % 27).padStart(2, "0"), gender: h % 2 ? "Female" : "Male",
      address: "#" + (100 + h % 900) + ", " + pick(["Indira Nagar", "MG Road", "Koramangala", "Sector 21", "Baner"], h), state, country: "India", zip: String(110000 + h % 890000),
      expMonths: h % 12, expDays: h % 28, availableToJoin: ["Immediately", "15 Days", "30 Days", "60 Days"][h % 4], reasonToLeave: pick(REASONS, h),
      currentSalary: cur, expectedSalary: want, experience: exp,
      education: [{ degree: "B.Tech", branch: "Computer Science", school, score: String(68 + h % 28), from: d(2012 + h % 6, 5), to: d(2016 + h % 6, 5), where: sloc },
        ...(h % 3 === 0 ? [{ degree: "M.Tech", branch: "Software Engineering", school: pick(SCHOOLS, h, 3)[0], score: String(70 + h % 24), from: d(2018 + h % 4, 7), to: d(2020 + h % 4, 5), where: pick(SCHOOLS, h, 3)[1] }] : [])],
      city,
    };
  };
  PIPE.ZONES = [
    { id: 1, name: "Python and Django", note: "Strong backend profiles worth reaching out to again.", skills: ["Python", "Django", "SQL"] },
    { id: 2, name: "Product design", note: "Designers with systems thinking.", skills: ["Figma", "Communication"] },
    { id: 3, name: "Cloud and DevOps", note: "AWS, containers and infrastructure as code.", skills: ["AWS", "Docker"] },
    { id: 4, name: "Quality engineering", note: "Automation and API testers.", skills: ["Testing"] },
    { id: 5, name: "Frontend craft", note: "React and accessible interfaces.", skills: ["React"] },
  ];
  PIPE.SURVEY = { name: "Technical Screening", questions: ["Years of relevant experience", "Tools you use every day", "Are you comfortable with on-call rotations?", "Link to your portfolio or code"] };
})();

/* Interviews worked out from each candidate's stage (the same records feed the profile and the Interview page). */
(function () {
  const TODAY = "2026-10-15", hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const shift = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const TIMES = [["10:00 AM", "10:00"], ["11:30 AM", "11:30"], ["02:00 PM", "14:00"], ["04:30 PM", "16:30"], ["12:00 PM", "12:00"]];
  PIPE.interviewsOf = c => {
    if (!["test", "interview", "offer", "hired"].includes(c.stage)) return [];
    const j = JOBS.list.find(x => x.id === c.job), H = hash(c.name), who = n => j.managers.slice(0, n).length ? j.managers.slice(0, n) : ["Priya Sharma"];
    const t1 = TIMES[H % TIMES.length], list = [{ cand: c.id, round: "Technical round 1", date: shift(c.applied, 9 + H % 6), time: t1[0], t24: t1[1], dur: "45 min", mode: "Video call", who: who(2), status: H % 11 === 0 ? "Cancelled" : "Completed" }];
    if (["offer", "hired"].includes(c.stage)) { const t = TIMES[(H + 2) % TIMES.length]; list.push({ cand: c.id, round: "HR round", date: shift(c.applied, 15 + H % 5), time: t[0], t24: t[1], dur: "30 min", mode: "On-site", who: who(1), status: "Completed" }); }
    if (c.stage === "interview") { const t = TIMES[(H + 1) % TIMES.length]; list.push({ cand: c.id, round: "Technical round 2", date: shift(TODAY, -2 + H % 9), time: t[0], t24: t[1], dur: "45 min", mode: H % 3 ? "Video call" : "On-site", who: who(2), status: "Scheduled" }); }
    list.forEach(i => { if (i.status === "Scheduled" && i.date < TODAY) i.status = "Completed"; if (i.status === "Completed" && i.date > TODAY) i.status = "Scheduled"; });
    return list;
  };
})();