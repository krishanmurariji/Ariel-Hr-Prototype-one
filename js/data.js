/* Demo data for the Recruitment dashboard. Shapes mirror the real dashboard API responses
   (recruitment/dashboard.py). All values are placeholders: swap for real data later. */
window.DEMO = {
  user: { name: "Priya Sharma", first: "Priya", initials: "PS", color: "#1e88f5" },

  kpi: { total_vacancy: 18, ongoing_recruitments: 7, total_hired: 31, total_candidates: 342, conversion_rate: 9.1, acceptance_rate: 78.4 },

  /* Stage conversion funnel + candidates by stage */
  conversions: [
    { stage: "Initial",   type: "initial",   count: 342, conversion_rate: 100 },
    { stage: "Test",      type: "test",      count: 188, conversion_rate: 55 },
    { stage: "Interview", type: "interview", count: 96,  conversion_rate: 51 },
    { stage: "Hired",     type: "hired",     count: 31,  conversion_rate: 32 },
    { stage: "Cancelled", type: "cancelled", count: 27,  conversion_rate: 8 },
  ],

  offerStatus: { labels: ["Not Sent", "Sent", "Accepted", "Rejected", "Joined"], data: [212, 38, 29, 9, 22] },
  response: { assisted: 268, not_assisted: 74 },

  pending: [
    { name: "Rahul Nair",     recruitment: "Data Analyst - 2026",           applied_on: "03 Oct 2026", days_waiting: 12 },
    { name: "Sneha Kulkarni", recruitment: "Senior Backend Engineer - Q4",  applied_on: "06 Oct 2026", days_waiting: 9 },
    { name: "Imran Sheikh",   recruitment: "DevOps Engineer - Pune",        applied_on: "09 Oct 2026", days_waiting: 6 },
    { name: "Divya Menon",    recruitment: "Product Designer - Remote",     applied_on: "11 Oct 2026", days_waiting: 4 },
    { name: "Arjun Patel",    recruitment: "QA Lead - Bengaluru",           applied_on: "13 Oct 2026", days_waiting: 2 },
  ],

  openDept: [
    { department: "Engineering", filled: 14, open: 6 },
    { department: "Sales",       filled: 9,  open: 5 },
    { department: "Design",      filled: 4,  open: 2 },
    { department: "People",      filled: 3,  open: 2 },
    { department: "Finance",     filled: 2,  open: 1 },
  ],

  stageTypes: { initial: "Initial", test: "Test", interview: "Interview", hired: "Hired", cancelled: "Cancelled" },
  pipeline: [
    { recruitment: "Senior Backend Engineer - Q4", stages: { initial: 31, test: 22, interview: 14, hired: 3, cancelled: 4 }, total: 74 },
    { recruitment: "Product Designer - Remote",    stages: { initial: 24, test: 15, interview: 9,  hired: 2, cancelled: 3 }, total: 53 },
    { recruitment: "DevOps Engineer - Pune",       stages: { initial: 28, test: 12, interview: 8,  hired: 1, cancelled: 5 }, total: 54 },
    { recruitment: "Data Analyst - 2026",          stages: { initial: 19, test: 14, interview: 7,  hired: 4, cancelled: 2 }, total: 46 },
    { recruitment: "QA Lead - Bengaluru",          stages: { initial: 15, test: 8,  interview: 5,  hired: 1, cancelled: 3 }, total: 32 },
  ],

  hireRate: [
    { recruitment: "Data Analyst - 2026",          rate: 8.7, hired: 4, total: 46 },
    { recruitment: "Senior Backend Engineer - Q4", rate: 4.1, hired: 3, total: 74 },
    { recruitment: "Product Designer - Remote",    rate: 3.8, hired: 2, total: 53 },
    { recruitment: "QA Lead - Bengaluru",          rate: 3.1, hired: 1, total: 32 },
    { recruitment: "DevOps Engineer - Pune",       rate: 1.9, hired: 1, total: 54 },
  ],

  timeToHire: [
    { recruitment: "Data Analyst",     avg_days: 18, hired_count: 4 },
    { recruitment: "Backend Engineer", avg_days: 27, hired_count: 3 },
    { recruitment: "Product Designer", avg_days: 22, hired_count: 2 },
    { recruitment: "QA Lead",          avg_days: 31, hired_count: 1 },
    { recruitment: "DevOps Engineer",  avg_days: 35, hired_count: 1 },
  ],

  byDate: { labels: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15"], data: [6, 9, 14, 11, 4, 0, 12, 18, 15, 21, 17, 8, 0, 19, 23] },
  joinings: { labels: ["Aug 2026", "Sep 2026", "Oct 2026"], data: [7, 11, 9] },

  managers: [
    { recruitment: "Senior Backend Engineer - Q4", vacancy: 3, candidates: 74, managers: ["Rohan Mehta", "Sahil Verma"] },
    { recruitment: "Product Designer - Remote",    vacancy: 2, candidates: 53, managers: ["Neha Kapoor"] },
    { recruitment: "DevOps Engineer - Pune",       vacancy: 2, candidates: 54, managers: ["Sahil Verma", "Rohan Mehta"] },
    { recruitment: "Data Analyst - 2026",          vacancy: 4, candidates: 46, managers: ["Priya Sharma"] },
    { recruitment: "QA Lead - Bengaluru",          vacancy: 1, candidates: 32, managers: [] },
  ],

  platforms: [
    { source: "LinkedIn",     hired: 12, total: 130, rate: 9.2 },
    { source: "Referral",     hired: 9,  total: 58,  rate: 15.5 },
    { source: "Careers page", hired: 5,  total: 66,  rate: 7.6 },
    { source: "Job boards",   hired: 3,  total: 62,  rate: 4.8 },
    { source: "Agency",       hired: 2,  total: 26,  rate: 7.7 },
  ],

  ai: {
    intake_total: 120, intake_created: 86, intake_conversion_pct: 72,
    avg_score: 68, scored_count: 214,
    low_confidence_pct: 14, low_confidence_count: 30,
    acted_on_pct: 41, acted_on_count: 19, suggested_count: 46,
    intake_breakdown: [
      { label: "No resume attached", count: 14 },
      { label: "Duplicate candidate", count: 11 },
      { label: "No matching job opening", count: 9 },
    ],
  },

  interviews: [
    { date: "15 Oct", candidate: "Ananya Rao",     stage: "Technical Round", time: "11:30 AM" },
    { date: "15 Oct", candidate: "Vikram Singh",   stage: "Portfolio Review", time: "02:00 PM" },
    { date: "15 Oct", candidate: "Meera Iyer",     stage: "HR Round",        time: "04:30 PM" },
    { date: "16 Oct", candidate: "Karan Malhotra", stage: "Technical Round", time: "10:00 AM" },
    { date: "16 Oct", candidate: "Sana Qureshi",   stage: "Manager Round",   time: "03:15 PM" },
    { date: "17 Oct", candidate: "Rahul Nair",     stage: "HR Round",        time: "12:00 PM" },
  ],

  notifications: [
    { text: "Ananya Rao was moved to Technical Round.",      date: "Oct 15, 2026, at 10:12AM", icon: "pipeline" },
    { text: "Offer letter accepted by Rahul Nair.",          date: "Oct 15, 2026, at 09:40AM", icon: "offer" },
    { text: "Interview scheduled for Vikram Singh.",         date: "Oct 14, 2026, at 05:13PM", icon: "calendar" },
    { text: "42 candidates were added from email intake.",   date: "Oct 14, 2026, at 11:27AM", icon: "users" },
  ],

  languages: ["English (US)", "Deutsche", "Español", "Français", "عربى", "Português (Brasil)", "Simplified Chinese", "Traditional Chinese", "Italian", "Turkish", "Українська"],
  companies: ["Ariel Software Solutions"],
};
