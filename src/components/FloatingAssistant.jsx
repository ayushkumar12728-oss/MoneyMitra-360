import { Bot, MessageCircle } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

export default function FloatingAssistant({ onClick }) {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.06, rotate: -2 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      className="fixed bottom-28 right-5 z-40 flex items-center gap-3 rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 p-3 pr-5 text-white shadow-glass md:bottom-8 md:right-8"
    >
      <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20">
        <Bot size={21} />
      </span>
      <span className="hidden text-sm font-black md:block">Ask MoneyMitra</span>
      <MessageCircle size={18} className="hidden md:block" />
    </motion.button>
  );
}
