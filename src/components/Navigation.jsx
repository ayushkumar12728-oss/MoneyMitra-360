import { Bot, Gauge, Home, Map, UserRound } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const items = [
  { key: "landing", label: "Home", icon: Home },
  { key: "chat", label: "AI Assistant", icon: Bot },
  { key: "journey", label: "Journey", icon: Map },
  { key: "dashboard", label: "Dashboard", icon: Gauge },
  { key: "profile", label: "Profile", icon: UserRound }
];

export default function BottomNav({ active, onChange }) {
  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 rounded-[2rem] border border-white/80 bg-white/85 p-2 shadow-fintech backdrop-blur-2xl">
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <motion.button
              key={item.key}
              whileTap={{ scale: 0.95 }}
              onClick={() => onChange(item.key)}
              className={`relative flex flex-col items-center gap-1 rounded-3xl px-2 py-3 text-[10px] font-black transition md:text-xs ${isActive ? "text-white" : "text-slate-500 hover:text-indigo-600"}`}
            >
              {isActive && <motion.div layoutId="navBubble" className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 shadow-glass" />}
              <Icon size={18} className="relative" />
              <span className="relative truncate">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
