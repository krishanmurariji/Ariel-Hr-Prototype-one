/* Demo candidates and stages for the Recruitment Pipeline page. Placeholder data: replace with real data later. */
(function () {
  const NAMES = ["Lavanya Reddy", "Meera Subramanian", "Ananya Krishnan", "Ishaan Malhotra", "Rahul Bhatia", "Priyanka Das", "Arjun Kapoor", "Sneha Kulkarni", "Imran Sheikh", "Divya Menon", "Karthik Nair", "Pooja Sharma", "Rohit Verma", "Aditi Joshi", "Vivek Chauhan", "Nisha Patel", "Manav Gupta", "Tanya Bose", "Siddharth Rao", "Kavya Iyer", "Harsh Vardhan", "Neha Saxena", "Aman Khanna", "Ritika Singh", "Yash Agarwal", "Shruti Pillai", "Dev Mehta", "Isha Banerjee", "Naveen Kumar", "Pallavi Desai", "Varun Sethi", "Mitali Roy", "Gaurav Tiwari", "Swati Mishra", "Abhay Chopra", "Zoya Khan", "Lakshmi Narayan", "Farhan Ali", "Trisha Menon", "Omkar Patil"];
  const FIRST = ["Lavanya","Meera","Ananya","Ishaan","Rahul","Priyanka","Arjun","Sneha","Imran","Divya","Karthik","Pooja","Rohit","Aditi","Vivek","Nisha","Manav","Tanya","Siddharth","Kavya","Harsh","Neha","Aman","Ritika","Yash","Shruti","Dev","Isha","Naveen","Pallavi"];
  const LAST = ["Reddy","Subramanian","Krishnan","Malhotra","Bhatia","Das","Kapoor","Kulkarni","Sheikh","Menon","Nair","Sharma","Verma","Joshi","Chauhan","Patel","Gupta","Bose","Rao","Iyer","Vardhan","Saxena","Khanna","Singh","Agarwal","Pillai","Mehta","Banerjee","Kumar","Desai"];
  const SOURCES = ["LinkedIn", "Naukri", "Indeed", "Website", "Referral", "Email"];
  const REASONS = ["Not a good fit", "Salary expectation", "Notice period too long", "Failed the test", "Better candidate selected", "Candidate withdrew", "Other"];
  const STAGES = [
    { key: "applied", name: "Applied", type: "applied", color: "#8593a4", mgr: ["Priya Sharma"] },
    { key: "initial", name: "Initial", type: "initial", color: "#1597e5", mgr: ["Priya Sharma"] },
    { key: "test", name: "Test", type: "test", color: "#6552d0", mgr: ["Rohan Mehta"] },
    { key: "interview", name: "Interview", type: "interview", color: "#e08a1e", mgr: ["Rohan Mehta", "Sahil Verma"] },
    { key: "offer", name: "Offer", type: "offer", color: "#0f8f8f", mgr: ["Priya Sharma"] },
    { key: "hired", name: "Hired", type: "hired", color: "#1a8f5a", mgr: ["Priya Sharma"] },
    { key: "cancelled", name: "Rejected", type: "cancelled", color: "#cf3d2c", mgr: ["Priya Sharma"] },
  ];
  const TYPE_COLOR = Object.fromEntries(STAGES.map(s => [s.type, s.color]));
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const addDays = (d, n) => { const x = new Date(d + "T00:00:00"); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };

  const cands = []; let id = 1; const used = new Set();
  (window.JOBS ? window.JOBS.list : []).forEach(j => {
    const R = rng(j.id * 977), total = Math.min(15, Math.max(5, Math.round(j.candidates / 6)));
    const order = ["applied", "applied", "initial", "initial", "test", "interview", "offer", "cancelled"];
    for (let i = 0; i < total; i++) {
      let k = j.id * 7 + i * 3, name = FIRST[k % FIRST.length] + " " + LAST[(k * 5 + j.id) % LAST.length]; while (used.has(name)) { k++; name = FIRST[k % FIRST.length] + " " + LAST[(k * 7 + 3) % LAST.length]; } used.add(name); const stage = i < j.hired ? "hired" : order[(i * 5 + j.id) % order.length];
      const applied = addDays("2026-10-15", -Math.round(3 + R() * 55));
      cands.push({ id: id++, job: j.id, name, email: name.toLowerCase().replace(/[^a-z]+/g, ".") + "@mail.com", phone: "+91 9" + String(Math.floor(100000000 + R() * 899999999)), source: SOURCES[Math.floor(R() * SOURCES.length)],
        applied, ai: Math.round(52 + R() * 44), rating: R() < .45 ? Math.ceil(R() * 5) : 0, stage, exp: Math.round(1 + R() * 9), loc: ["Bengaluru", "Pune", "Mumbai", "Delhi", "Hyderabad"][Math.floor(R() * 5)],
        notice: ["Immediate", "15 days", "30 days", "60 days"][Math.floor(R() * 4)], ctc: Math.round(8 + R() * 22) + " LPA", skills: j.skills.slice(0, 2 + Math.floor(R() * 2)),
        reason: stage === "cancelled" ? REASONS[Math.floor(R() * REASONS.length)] : "", mail: "", notes: [], hist: [{ t: "Applied through " + "the careers page", at: applied }] });
    }
  });
  window.PIPE = { STAGES, TYPE_COLOR, REASONS, cands, SOURCES, TEMPLATES: {
    invite: ["Interview invitation", "Hi {name},\n\nWe liked your profile and would like to invite you for an interview for the {job} role. Please reply with a time that suits you.\n\nRegards,\nAriel Software Solutions"],
    offer: ["Offer letter (LOI)", "Hi {name},\n\nWe are happy to offer you the {job} position. Please find the letter of intent attached and reply within 3 days.\n\nRegards,\nAriel Software Solutions"],
    docs: ["Request documents", "Hi {name},\n\nTo move ahead with your application for {job}, please share your ID proof, last three payslips and relieving letter.\n\nThank you,\nAriel Software Solutions"],
    reject: ["Application update", "Hi {name},\n\nThank you for your interest in the {job} role. After careful review we will not be moving forward right now. We wish you the best.\n\nRegards,\nAriel Software Solutions"],
    custom: ["Custom message", ""],
  } };
})();
