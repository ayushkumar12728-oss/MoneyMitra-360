export const customer = {
  name: "Aarav Mehta",
  occupation: "First Job · Product Analyst",
  income: "₹62,000 / month",
  language: "English + Hindi",
  location: "Bengaluru · Urban",
  persona: "Young Salaried Professional",
  currentStage: "KYC Pending",
  journeyProgress: 40,
  digitalScore: 65,
  wellnessScore: 72,
  avatar: "AM"
};

export const recommendations = [
  {
    title: "Salary Account",
    tag: "Best first step",
    why: "Regular monthly salary detected.",
    benefits: ["Zero balance", "Free debit card", "Salary rewards"],
    cta: "Choose Account",
    score: "98% match",
    accent: "indigo"
  },
  {
    title: "Recurring Deposit",
    tag: "Savings builder",
    why: "Build emergency savings automatically.",
    benefits: ["Monthly auto-save", "Guaranteed returns", "Flexible tenure"],
    cta: "Start RD",
    score: "86% match",
    accent: "emerald"
  },
  {
    title: "Credit Card",
    tag: "Pre-qualified",
    why: "Salary profile is eligible for entry-level card.",
    benefits: ["Credit score build", "Cashback", "Smart limits"],
    cta: "Check Limit",
    score: "Pre-qualified",
    accent: "slate"
  }
];

export const digitalAdoption = [
  { label: "Mobile Banking", active: true },
  { label: "UPI", active: true },
  { label: "Bill Payment", active: false },
  { label: "Card Controls", active: false },
  { label: "AutoPay", active: false }
];

export const adoptionSuggestions = [
  "Activate Bill Payment",
  "Enable Card Controls",
  "Setup AutoPay"
];

export const journeySteps = [
  { title: "Lead Generated", status: "completed", note: "AI acquired interest" },
  { title: "Profile Created", status: "completed", note: "Persona mapped" },
  { title: "Documents Uploaded", status: "completed", note: "PAN received" },
  { title: "KYC Verification", status: "active", note: "Aadhaar pending" },
  { title: "Account Opened", status: "pending", note: "Awaiting KYC" },
  { title: "Mobile Banking Activated", status: "pending", note: "Next step" },
  { title: "UPI Activated", status: "pending", note: "Final adoption" }
];

export const dashboardMetrics = [
  { label: "Total Leads", value: "128", delta: "+18%", tone: "indigo" },
  { label: "Hot Leads", value: "37", delta: "+9%", tone: "emerald" },
  { label: "Accounts Opened", value: "62", delta: "+24%", tone: "indigo" },
  { label: "Digital Adoption", value: "71%", delta: "+12%", tone: "emerald" }
];

export const funnel = [
  { label: "Leads", value: 128, width: "100%" },
  { label: "Qualified", value: 94, width: "74%" },
  { label: "KYC Started", value: 76, width: "60%" },
  { label: "Accounts Opened", value: 62, width: "49%" },
  { label: "UPI Activated", value: 44, width: "34%" }
];

export const personas = [
  { label: "Young Salaried", value: 38 },
  { label: "MSME", value: 27 },
  { label: "Students", value: 18 },
  { label: "Senior Citizens", value: 12 },
  { label: "Farmers", value: 5 }
];

export const conversions = [
  { label: "Salary A/C", value: 78 },
  { label: "UPI", value: 71 },
  { label: "Debit Card", value: 66 },
  { label: "RD", value: 42 },
  { label: "Credit Card", value: 31 }
];

export const recentLeads = [
  { name: "Aarav Mehta", persona: "Young Salaried", product: "Salary Account", priority: "High", status: "KYC Pending" },
  { name: "Ramesh Kumar", persona: "MSME", product: "Current Account + QR", priority: "Hot", status: "Banker Call" },
  { name: "Neha Singh", persona: "Student", product: "Zero Balance + UPI", priority: "Medium", status: "Profile Created" },
  { name: "Kamla Devi", persona: "Senior Citizen", product: "Senior FD", priority: "High", status: "Assisted KYC" }
];

export const chatMessages = [
  {
    sender: "customer",
    text: "I have started my first job."
  },
  {
    sender: "ai",
    text: "Congratulations! Based on your profile, I recommend a starter banking journey for salary, spending, savings and credit readiness."
  }
];
