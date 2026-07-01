import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Banknote,
  Bot,
  Building2,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  FileCheck2,
  Landmark,
  Languages,
  LineChart,
  MessageCircle,
  PhoneCall,
  PiggyBank,
  QrCode,
  ShieldCheck,
  Sparkles,
  UserRound,
  WalletCards,
  Zap
} from "lucide-react";
import {
  adoptionSuggestions,
  chatMessages,
  conversions,
  customer,
  dashboardMetrics,
  digitalAdoption,
  funnel,
  journeySteps,
  personas,
  recentLeads,
  recommendations
} from "./data/mockData.js";
import {
  Badge,
  Button,
  Card,
  MetricCard,
  MiniBarChart,
  ProgressRing,
  RecommendationCard,
  Shell,
  Timeline,
  TopBar
} from "./components/UI.jsx";
import BottomNav from "./components/Navigation.jsx";
import FloatingAssistant from "./components/FloatingAssistant.jsx";
import ExplainabilityModal from "./components/ExplainabilityModal.jsx";

const screenTitles = {
  landing: "AI-led Banking Journey",
  chat: "AI Assistant",
  profile: "Customer Profile",
  recommendations: "Product Recommendations",
  adoption: "Digital Adoption",
  journey: "Journey Tracker",
  dashboard: "Banker Dashboard",
  customerDetail: "Customer Intelligence",
  success: "Success"
};

const transition = {
  initial: { opacity: 0, y: 16, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -16, filter: "blur(8px)" },
  transition: { duration: 0.35, ease: "easeOut" }
};

function Screen({ children }) {
  return <motion.div {...transition}>{children}</motion.div>;
}

function Stat({ value, label }) {
  return (
    <Card className="p-5 text-center">
      <p className="gradient-text text-4xl font-black tracking-tighter">{value}</p>
      <p className="mt-2 text-sm font-bold text-slate-500">{label}</p>
    </Card>
  );
}

function HeroIllustration() {
  return (
    <div className="relative mx-auto h-[440px] max-w-md overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/70 p-5 shadow-fintech backdrop-blur-2xl md:max-w-none">
      <div className="absolute inset-0 bg-mesh opacity-80" />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <Badge tone="indigo">Agentic AI Live</Badge>
          <div className="rounded-full bg-white/80 px-3 py-1 text-xs font-black text-emerald-700 shadow-soft">24x7 RM</div>
        </div>
        <div className="floaty mx-auto grid h-32 w-32 place-items-center rounded-[2.4rem] bg-gradient-to-br from-indigo-600 to-emerald-500 text-white shadow-glass">
          <Bot size={58} />
        </div>
        <div className="grid gap-3">
          {[
            ["Young Salaried", "Salary + UPI journey", "from-indigo-500 to-violet-500"],
            ["MSME Owner", "Current A/C + QR lead", "from-emerald-500 to-teal-500"],
            ["Senior Citizen", "Assisted FD journey", "from-slate-700 to-slate-900"]
          ].map((item, index) => (
            <motion.div
              key={item[0]}
              initial={{ opacity: 0, x: index % 2 ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.15 }}
              className="glass-card flex items-center gap-3 rounded-3xl p-3 shadow-soft"
            >
              <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${item[2]} text-white`}>
                <UserRound size={20} />
              </div>
              <div className="flex-1">
                <p className="font-black text-slate-950">{item[0]}</p>
                <p className="text-xs font-semibold text-slate-500">{item[1]}</p>
              </div>
              <ChevronRight size={18} className="text-slate-400" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LandingPage({ setScreen }) {
  return (
    <Screen>
      <div className="grid items-center gap-8 py-4 md:grid-cols-[1.05fr_.95fr] md:py-10">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-sm font-black text-indigo-700 shadow-soft">
            <Sparkles size={16} /> National Banking AI Hackathon Prototype
          </div>
          <h1 className="max-w-4xl text-5xl font-black tracking-[-0.055em] text-slate-950 md:text-7xl">
            Your Personal <span className="gradient-text">AI Banking Companion</span>
          </h1>
          <p className="mt-5 text-2xl font-black text-slate-700">Acquire. Guide. Grow.</p>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-500">
            AI that helps every customer through their complete banking journey — from first touch to digital adoption, product recommendation and relationship manager escalation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => setScreen("chat")} className="text-base">Start Journey</Button>
            <Button onClick={() => setScreen("dashboard")} variant="secondary" className="text-base">Explore Demo</Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Stat value="85%" label="Customer Onboarding Success" />
            <Stat value="70%" label="Higher Product Adoption" />
            <Stat value="24x7" label="AI Relationship Manager" />
          </div>
        </div>
        <HeroIllustration />
      </div>
    </Screen>
  );
}

function ChatBubble({ sender, children }) {
  const isAI = sender === "ai";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isAI ? "justify-start" : "justify-end"}`}
    >
      <div className={`max-w-[82%] rounded-[1.5rem] p-4 text-sm leading-6 shadow-soft ${isAI ? "bg-white text-slate-700" : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white"}`}>
        {children}
      </div>
    </motion.div>
  );
}

function AiChatScreen({ setScreen }) {
  const quickActions = [
    ["Open Account", Landmark, "recommendations"],
    ["Activate UPI", QrCode, "adoption"],
    ["Compare Accounts", WalletCards, "recommendations"],
    ["Talk to Banker", PhoneCall, "dashboard"]
  ];

  return (
    <Screen>
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[.95fr_1.05fr]">
        <Card className="order-2 p-0 lg:order-1">
          <div className="border-b border-slate-100 p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-indigo-600 to-emerald-500 p-3 text-white shadow-glass">
                <Bot size={25} />
              </div>
              <div>
                <p className="text-lg font-black text-slate-950">MoneyMitra AI</p>
                <p className="text-sm font-semibold text-emerald-600">Online · Safe banking mode</p>
              </div>
            </div>
          </div>
          <div className="h-[520px] overflow-auto bg-slate-50/70 p-5 no-scrollbar">
            <div className="space-y-4">
              {chatMessages.map((message) => (
                <ChatBubble key={message.text} sender={message.sender}>{message.text}</ChatBubble>
              ))}
              <ChatBubble sender="ai">
                <div className="space-y-3">
                  <p className="font-black text-slate-950">Based on your profile I recommend:</p>
                  <div className="grid gap-2">
                    {["Salary Account", "Debit Card", "Mobile Banking", "UPI", "Emergency Fund", "Credit Card Eligibility"].map((item) => (
                      <div key={item} className="flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2 font-bold">
                        <CheckCircle2 size={15} className="text-emerald-500" /> {item}
                      </div>
                    ))}
                  </div>
                </div>
              </ChatBubble>
              <div className="grid gap-3 sm:grid-cols-2">
                {recommendations.map((rec) => (
                  <button key={rec.title} onClick={() => setScreen("recommendations")} className="rounded-3xl border border-slate-100 bg-white p-4 text-left shadow-soft transition hover:-translate-y-1 hover:border-indigo-200">
                    <p className="font-black text-slate-950">{rec.title}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-500">{rec.why}</p>
                    <p className="mt-3 text-xs font-black text-indigo-600">{rec.score}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-slate-100 p-4">
            <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white p-2">
              <input value="Show me the best salary account" readOnly className="min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-slate-500 outline-none" />
              <button className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-600 text-white"><ArrowUpRight size={18} /></button>
            </div>
          </div>
        </Card>

        <div className="order-1 space-y-5 lg:order-2">
          <Card>
            <Badge tone="emerald">Personalized Journey Created</Badge>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">From “first job” to first complete banking journey.</h2>
            <p className="mt-3 text-slate-500">MoneyMitra detects persona, recommends products, explains why, and moves the lead into the banker dashboard.</p>
          </Card>
          <div className="grid gap-3 sm:grid-cols-2">
            {quickActions.map(([label, Icon, target]) => (
              <motion.button
                key={label}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setScreen(target)}
                className="rounded-[1.7rem] border border-white/80 bg-white/85 p-4 text-left shadow-soft backdrop-blur-xl"
              >
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><Icon size={22} /></div>
                <p className="font-black text-slate-950">{label}</p>
                <p className="mt-1 text-xs font-semibold text-slate-500">Tap to continue demo flow</p>
              </motion.button>
            ))}
          </div>
          <Button onClick={() => setScreen("profile")} variant="emerald" className="w-full">View AI-created Customer Profile</Button>
        </div>
      </div>
    </Screen>
  );
}

function CustomerProfile({ setScreen }) {
  const profileRows = [
    ["Name", customer.name],
    ["Occupation", customer.occupation],
    ["Income", customer.income],
    ["Language", customer.language],
    ["Location", customer.location],
    ["Persona", customer.persona]
  ];
  return (
    <Screen>
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <Card className="text-center">
            <div className="mx-auto grid h-28 w-28 place-items-center rounded-[2.2rem] bg-gradient-to-br from-indigo-600 to-emerald-500 text-4xl font-black text-white shadow-glass">{customer.avatar}</div>
            <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950">{customer.name}</h2>
            <p className="mt-2 font-semibold text-slate-500">{customer.persona}</p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-indigo-50 p-4">
                <p className="text-3xl font-black text-indigo-700">{customer.digitalScore}</p>
                <p className="text-xs font-black text-indigo-500">Digital Score</p>
              </div>
              <div className="rounded-3xl bg-emerald-50 p-4">
                <p className="text-3xl font-black text-emerald-700">{customer.wellnessScore}</p>
                <p className="text-xs font-black text-emerald-500">Wellness Score</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
              <div>
                <Badge tone="indigo">Customer Profile</Badge>
                <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950">AI-generated profile from conversation and consented data</h1>
              </div>
              <Button onClick={() => setScreen("recommendations")}>Recommendations</Button>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {profileRows.map(([label, value]) => (
                <div key={label} className="rounded-3xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-xs font-black uppercase tracking-wide text-slate-400">{label}</p>
                  <p className="mt-1 font-black text-slate-900">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[2rem] bg-gradient-to-r from-indigo-600 to-violet-600 p-5 text-white shadow-glass">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-white/70">Journey Progress</p>
                  <p className="text-2xl font-black">{customer.journeyProgress}%</p>
                </div>
                <Badge tone="emerald">{customer.currentStage}</Badge>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/20">
                <motion.div initial={{ width: 0 }} animate={{ width: `${customer.journeyProgress}%` }} className="h-full rounded-full bg-white" />
              </div>
              <p className="mt-3 text-sm font-semibold text-white/75">■■■■□□□□ 40% · Current Stage: KYC Pending</p>
            </div>
          </Card>
        </div>
      </div>
    </Screen>
  );
}

function ProductRecommendations({ setScreen, openModal }) {
  return (
    <Screen>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Badge tone="indigo">Next Best Product Engine</Badge>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Personalized product recommendations</h1>
            <p className="mt-2 max-w-2xl text-slate-500">Cards show recommendation reason, customer benefit and explainability — exactly what executives want to see in responsible AI banking.</p>
          </div>
          <Button onClick={() => setScreen("adoption")} variant="emerald">Continue Adoption</Button>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {recommendations.map((item) => <RecommendationCard key={item.title} item={item} onExplain={openModal} />)}
        </div>
      </div>
    </Screen>
  );
}

function DigitalAdoption({ setScreen }) {
  return (
    <Screen>
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <Card className="text-center">
            <Badge tone="emerald">Digital Adoption Dashboard</Badge>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950">Digital Banking Score</h1>
            <div className="my-8"><ProgressRing value={65} label="/100" /></div>
            <p className="text-sm font-semibold text-slate-500">Current score: 65/100. MoneyMitra recommends three activation journeys to improve adoption.</p>
            <Button onClick={() => setScreen("journey")} className="mt-6 w-full">View Journey Tracker</Button>
          </Card>
          <div className="space-y-5">
            <Card>
              <h2 className="text-xl font-black text-slate-950">Activated Services</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {digitalAdoption.map((item) => (
                  <div key={item.label} className={`flex items-center justify-between rounded-3xl border p-4 ${item.active ? "border-emerald-100 bg-emerald-50" : "border-slate-100 bg-white"}`}>
                    <span className="font-black text-slate-800">{item.label}</span>
                    <span className={`grid h-9 w-9 place-items-center rounded-2xl ${item.active ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"}`}>{item.active ? "✓" : "✗"}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <h2 className="text-xl font-black text-slate-950">Suggestions</h2>
              <div className="mt-4 grid gap-3">
                {adoptionSuggestions.map((suggestion, idx) => (
                  <motion.div key={suggestion} whileHover={{ x: 4 }} className="flex items-center gap-3 rounded-3xl border border-indigo-100 bg-indigo-50/60 p-4">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-600 text-white">{idx + 1}</div>
                    <p className="font-black text-slate-900">{suggestion}</p>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Screen>
  );
}

function JourneyTracker({ setScreen }) {
  return (
    <Screen>
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <Card>
          <Badge tone="indigo">Autonomous Journey Tracker</Badge>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Lead to UPI activation in one visible journey.</h1>
          <p className="mt-3 text-slate-500">The prototype tells a complete story: acquired by AI, profiled by AI, guided by AI, and handed to banker when needed.</p>
          <div className="mt-7 rounded-[2rem] bg-white p-4 shadow-soft">
            <div className="mb-3 flex items-center justify-between text-sm font-black text-slate-700">
              <span>Overall Progress</span>
              <span>40%</span>
            </div>
            <div className="h-4 overflow-hidden rounded-full bg-slate-100">
              <motion.div initial={{ width: 0 }} animate={{ width: "40%" }} transition={{ duration: 1 }} className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500" />
            </div>
          </div>
          <Button onClick={() => setScreen("dashboard")} className="mt-6 w-full" variant="emerald">Open Banker Dashboard</Button>
        </Card>
        <Card>
          <Timeline steps={journeySteps} />
        </Card>
      </div>
    </Screen>
  );
}

function BankerDashboard({ setScreen }) {
  return (
    <Screen>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Badge tone="indigo">Banker Command Center</Badge>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Customer acquisition and digital adoption analytics</h1>
          </div>
          <Button onClick={() => setScreen("customerDetail")} variant="secondary">View Customer</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardMetrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          <Card>
            <h2 className="mb-5 text-xl font-black text-slate-950">Lead Funnel</h2>
            <MiniBarChart data={funnel} />
          </Card>
          <Card>
            <h2 className="mb-5 text-xl font-black text-slate-950">Customer Personas</h2>
            <MiniBarChart data={personas} type="emerald" />
          </Card>
          <Card>
            <h2 className="mb-5 text-xl font-black text-slate-950">Product Conversion</h2>
            <MiniBarChart data={conversions} />
          </Card>
        </div>
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-950">Recent Leads</h2>
            <Badge tone="emerald">Live AI Queue</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-left">
              <thead>
                <tr className="text-xs font-black uppercase tracking-wide text-slate-400">
                  <th className="px-4 py-2">Name</th><th className="px-4 py-2">Persona</th><th className="px-4 py-2">Product</th><th className="px-4 py-2">Priority</th><th className="px-4 py-2">Status</th><th className="px-4 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {recentLeads.map((lead) => (
                  <tr key={lead.name} className="rounded-3xl bg-slate-50 text-sm font-bold text-slate-700">
                    <td className="rounded-l-3xl px-4 py-4 font-black text-slate-950">{lead.name}</td>
                    <td className="px-4 py-4">{lead.persona}</td>
                    <td className="px-4 py-4">{lead.product}</td>
                    <td className="px-4 py-4"><Badge tone={lead.priority === "Hot" ? "emerald" : lead.priority === "High" ? "indigo" : "slate"}>{lead.priority}</Badge></td>
                    <td className="px-4 py-4">{lead.status}</td>
                    <td className="rounded-r-3xl px-4 py-4"><button onClick={() => setScreen("customerDetail")} className="font-black text-indigo-600">View Customer</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Screen>
  );
}

function CustomerDetail({ setScreen, openModal }) {
  const insights = [
    ["Conversation Summary", "Customer has started first job and wants a simple salary-linked banking journey."],
    ["AI Recommendation", "Salary Account + Debit Card + UPI + Emergency Fund + Credit Card Eligibility."],
    ["Next Best Action", "Complete Aadhaar KYC and schedule banker call for salary account activation."],
    ["Reason for Recommendation", "Regular monthly income, early career profile, digital readiness and low-risk starter products."]
  ];
  return (
    <Screen>
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <Card>
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-indigo-600 to-emerald-500 text-xl font-black text-white">AM</div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-slate-950">Aarav Mehta</h1>
              <p className="font-semibold text-slate-500">Young Salaried Professional</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] bg-indigo-50 p-5 text-center"><ProgressRing value={65} label="Digital" size={122} /></div>
            <div className="rounded-[2rem] bg-emerald-50 p-5 text-center"><ProgressRing value={72} label="Wellness" size={122} /></div>
          </div>
          <Button onClick={openModal} className="mt-6 w-full" variant="secondary">Why this recommendation?</Button>
          <Button onClick={() => setScreen("success")} className="mt-3 w-full" variant="emerald">Escalate to Relationship Manager</Button>
        </Card>
        <div className="space-y-5">
          {insights.map(([label, text], idx) => (
            <Card key={label}>
              <div className="flex items-start gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">{idx === 0 ? <MessageCircle size={20}/> : idx === 1 ? <Banknote size={20}/> : idx === 2 ? <Zap size={20}/> : <ShieldCheck size={20}/>}</div>
                <div>
                  <p className="text-sm font-black uppercase tracking-wide text-slate-400">{label}</p>
                  <p className="mt-2 text-lg font-bold leading-7 text-slate-800">{text}</p>
                </div>
              </div>
            </Card>
          ))}
          <Card>
            <h2 className="mb-4 text-xl font-black text-slate-950">Journey Timeline</h2>
            <Timeline steps={journeySteps.slice(0, 4)} />
          </Card>
        </div>
      </div>
    </Screen>
  );
}

function SuccessScreen({ setScreen }) {
  return (
    <Screen>
      <div className="mx-auto max-w-3xl text-center">
        <Card className="relative overflow-hidden p-8 md:p-12">
          <div className="absolute inset-0 bg-mesh opacity-70" />
          <div className="relative z-10">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-[2rem] bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-glass">
              <CheckCircle2 size={48} />
            </div>
            <h1 className="mt-7 text-5xl font-black tracking-tight text-slate-950">Congratulations!</h1>
            <p className="mt-3 text-xl font-bold text-slate-600">Your banking journey has started.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {["Mobile Banking", "UPI", "Debit Card"].map((item) => (
                <div key={item} className="rounded-3xl bg-white/80 p-4 shadow-soft">
                  <CheckCircle2 className="mx-auto text-emerald-500" />
                  <p className="mt-3 font-black text-slate-900">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[2rem] border border-indigo-100 bg-indigo-50 p-5">
              <p className="text-sm font-black uppercase tracking-wide text-indigo-500">Next Recommendation</p>
              <p className="mt-1 text-2xl font-black text-indigo-950">Recurring Deposit</p>
              <p className="mt-2 text-sm font-semibold text-indigo-700">Start building an emergency fund directly from salary credit.</p>
            </div>
            <Button onClick={() => setScreen("landing")} className="mt-8">Continue Financial Journey</Button>
          </div>
        </Card>
      </div>
    </Screen>
  );
}

function DesktopQuickNav({ setScreen }) {
  const items = [
    ["AI Chat", "chat", Bot],
    ["Profile", "profile", UserRound],
    ["Recommendations", "recommendations", PiggyBank],
    ["Adoption", "adoption", LineChart],
    ["Journey", "journey", FileCheck2],
    ["Dashboard", "dashboard", Building2]
  ];
  return (
    <div className="mb-6 hidden flex-wrap gap-2 md:flex">
      {items.map(([label, target, Icon]) => (
        <button key={label} onClick={() => setScreen(target)} className="inline-flex items-center gap-2 rounded-2xl border border-white/80 bg-white/65 px-4 py-2 text-xs font-black text-slate-600 shadow-soft backdrop-blur-xl hover:bg-indigo-50 hover:text-indigo-700">
          <Icon size={14} /> {label}
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);

  const currentScreen = useMemo(() => screenTitles[screen] || "Prototype", [screen]);

  return (
    <Shell>
      <TopBar currentScreen={currentScreen} />
      <DesktopQuickNav setScreen={setScreen} />
      <AnimatePresence mode="wait">
        <div key={screen}>
          {screen === "landing" && <LandingPage setScreen={setScreen} />}
          {screen === "chat" && <AiChatScreen setScreen={setScreen} />}
          {screen === "profile" && <CustomerProfile setScreen={setScreen} />}
          {screen === "recommendations" && <ProductRecommendations setScreen={setScreen} openModal={openModal} />}
          {screen === "adoption" && <DigitalAdoption setScreen={setScreen} />}
          {screen === "journey" && <JourneyTracker setScreen={setScreen} />}
          {screen === "dashboard" && <BankerDashboard setScreen={setScreen} />}
          {screen === "customerDetail" && <CustomerDetail setScreen={setScreen} openModal={openModal} />}
          {screen === "success" && <SuccessScreen setScreen={setScreen} />}
        </div>
      </AnimatePresence>
      <FloatingAssistant onClick={() => setScreen("chat")} />
      <BottomNav active={screen} onChange={(target) => setScreen(target)} />
      <ExplainabilityModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Shell>
  );
}
