import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ShieldCheck, X } from "lucide-react";
import React from "react";
import { Button } from "./UI.jsx";

export default function ExplainabilityModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] grid place-items-end bg-slate-950/40 p-4 backdrop-blur-sm md:place-items-center">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            className="w-full max-w-lg rounded-[2rem] border border-white/70 bg-white p-6 shadow-fintech"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-3xl bg-indigo-50 text-indigo-600">
                  <ShieldCheck size={26} />
                </div>
                <h2 className="text-2xl font-black tracking-tight text-slate-950">Why am I recommending this?</h2>
                <p className="mt-2 text-sm font-medium text-slate-500">Transparent, explainable and consent-based AI recommendation.</p>
              </div>
              <button onClick={onClose} className="rounded-2xl bg-slate-100 p-3 text-slate-500 hover:text-slate-900"><X size={18} /></button>
            </div>

            <div className="mt-6 space-y-3">
              {["You own a business or receive recurring income", "High monthly transactions are expected", "QR payment and mobile banking need detected"].map((reason) => (
                <div key={reason} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3 text-sm font-bold text-slate-700">
                  <CheckCircle2 className="text-emerald-500" size={18} /> {reason}
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-3xl border border-emerald-100 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
              This recommendation uses consented profile data only. MoneyMitra never asks for OTP, PIN, CVV or password, and does not approve loans independently.
            </div>

            <div className="mt-6 flex gap-3">
              <Button className="flex-1" variant="primary" onClick={onClose}>Understood</Button>
              <Button className="flex-1" variant="secondary" onClick={onClose} icon={false}>Close</Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
