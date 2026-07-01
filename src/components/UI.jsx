import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Circle, Info, Sparkles } from "lucide-react";

const toneMap = {
  indigo: "from-indigo-600 to-violet-600 text-white",
  emerald: "from-emerald-500 to-teal-500 text-white",
  slate: "from-slate-700 to-slate-900 text-white"
};

export function Shell({ children }) {
  return (
    <div className="min-h-screen bg-brand-mist bg-mesh pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-4 md:px-8 md:py-8">{children}</div>
    </div>
  );
}

export function TopBar({ currentScreen }) {
  return (
    <div className="sticky top-3 z-40 mb-6 flex items-center justify-between rounded-3xl border border-white/80 bg-white/75 px-4 py-3 shadow-soft backdrop-blur-2xl md:px-6">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-emerald-500 text-white shadow-glass">
          <Sparkles size={21} />
        </div>
        <div>
          <p className="text-sm font-black tracking-tight text-slate-950">MoneyMitra 360</p>
          <p className="text-xs font-medium text-slate-500">{currentScreen}</p>
        </div>
      </div>
      <div className="hidden items-center gap-2 md:flex">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">AI Safe Mode</span>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">Prototype</span>
      </div>
    </div>
  );
}

export function Button({ children, variant = "primary", className = "", onClick, icon = true }) {
  const variants = {
    primary: "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-glass hover:shadow-fintech",
    secondary: "bg-white text-slate-900 border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50",
    emerald: "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-glass",
    ghost: "bg-transparent text-slate-700 hover:bg-white/70"
  };
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -2 }}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition ${variants[variant]} ${className}`}
    >
      {children}
      {icon && <ArrowRight size={16} />}
    </motion.button>
  );
}

export function Card({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -3 }}
      className={`rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-soft backdrop-blur-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function Badge({ children, tone = "indigo" }) {
  const tones = {
    indigo: "bg-indigo-50 text-indigo-700 ring-indigo-100",
    emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
    slate: "bg-slate-100 text-slate-700 ring-slate-200"
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${tones[tone]}`}>{children}</span>;
}

export function MetricCard({ label, value, delta, tone = "indigo" }) {
  const gradient = tone === "emerald" ? "from-emerald-500 to-teal-500" : "from-indigo-600 to-violet-600";
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-black tracking-tight text-slate-950">{value}</p>
        </div>
        <div className={`rounded-2xl bg-gradient-to-br ${gradient} px-3 py-2 text-xs font-black text-white shadow-glass`}>{delta}</div>
      </div>
    </Card>
  );
}

export function ProgressRing({ value = 65, label = "Score", size = 154 }) {
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#E2E8F0" strokeWidth={stroke} fill="transparent" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#scoreGradient)"
          strokeWidth={stroke}
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <p className="text-4xl font-black tracking-tighter text-slate-950">{value}</p>
        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{label}</p>
      </div>
    </div>
  );
}

export function RecommendationCard({ item, onExplain }) {
  return (
    <Card className="group relative overflow-hidden">
      <div className={`absolute right-[-45px] top-[-45px] h-28 w-28 rounded-full bg-gradient-to-br ${toneMap[item.accent]} opacity-10 blur-sm`} />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <Badge tone={item.accent === "emerald" ? "emerald" : item.accent === "slate" ? "slate" : "indigo"}>{item.tag}</Badge>
          <h3 className="mt-4 text-2xl font-black tracking-tight text-slate-950">{item.title}</h3>
          <p className="mt-2 text-sm font-semibold text-slate-500">Why Recommended:</p>
          <p className="text-sm text-slate-600">{item.why}</p>
        </div>
        <div className={`rounded-2xl bg-gradient-to-br ${toneMap[item.accent]} px-3 py-2 text-xs font-black shadow-glass`}>{item.score}</div>
      </div>
      <div className="mt-5 grid gap-2">
        {item.benefits.map((benefit) => (
          <div key={benefit} className="flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">
            <CheckCircle2 size={16} className="text-emerald-500" /> {benefit}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <Button variant={item.accent === "emerald" ? "emerald" : "primary"} className="flex-1">{item.cta}</Button>
        <button onClick={onExplain} className="grid h-12 w-12 place-items-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">
          <Info size={18} />
        </button>
      </div>
    </Card>
  );
}

export function Timeline({ steps }) {
  return (
    <div className="space-y-3">
      {steps.map((step, index) => {
        const done = step.status === "completed";
        const active = step.status === "active";
        return (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex gap-4 rounded-3xl border p-4 ${active ? "border-indigo-200 bg-indigo-50/80" : "border-white bg-white/75"}`}
          >
            <div className="flex flex-col items-center">
              <div className={`grid h-10 w-10 place-items-center rounded-2xl ${done ? "bg-emerald-500 text-white" : active ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400"}`}>{done ? <CheckCircle2 size={19} /> : <Circle size={17} />}</div>
              {index !== steps.length - 1 && <div className={`mt-2 h-8 w-px ${done ? "bg-emerald-300" : "bg-slate-200"}`} />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <p className="font-black text-slate-950">{step.title}</p>
                <Badge tone={done ? "emerald" : active ? "indigo" : "slate"}>{done ? "Done" : active ? "Now" : "Pending"}</Badge>
              </div>
              <p className="mt-1 text-sm font-medium text-slate-500">{step.note}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function MiniBarChart({ data, type = "bar" }) {
  return (
    <div className="space-y-4">
      {data.map((item, idx) => (
        <div key={item.label}>
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-500">
            <span>{item.label}</span>
            <span>{item.value}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: item.width || `${item.value}%` }}
              transition={{ duration: 0.9, delay: idx * 0.08 }}
              className={`h-full rounded-full bg-gradient-to-r ${type === "emerald" ? "from-emerald-400 to-teal-500" : "from-indigo-500 to-violet-500"}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
