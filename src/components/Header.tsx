import React from "react";
import { motion } from "framer-motion";

const navItems: { label: string }[] = [
  { label: "Vue globale" },
  { label: "RH et Parc" },
  { label: "Formulaires metiers" },
  { label: "Migration et securite" },
];

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-[#000814]/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 flex items-center justify-between h-16 sm:h-20">
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-2xl bg-gradient-to-br from-[#00AEEF] via-[#40E0D0] to-emerald-400 flex items-center justify-center shadow-lg shadow-cyan-500/40 overflow-hidden">
            <motion.span
              className="absolute inset-0 bg-white/20"
              initial={{ opacity: 0, scale: 0.2, rotate: -18 }}
              animate={{ opacity: 0.3, scale: 1.4, rotate: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <span className="relative text-xs font-semibold tracking-[0.24em] uppercase text-slate-950">
              RH
            </span>
          </div>
          <div className="flex flex-col">
            <p className="text-xs sm:text-[13px] uppercase tracking-[0.28em] text-white/60">SaaS RH et statistiques</p>
            <p className="text-sm sm:text-base font-medium text-white">NovaPilot Agences</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-[13px] lg:text-sm">
          {navItems.map((item, index) => (
            <motion.button
              key={item.label}
              className="relative rounded-full px-3.5 py-1.5 text-white/70 hover:text-white transition-colors overflow-hidden"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.span
                className="absolute inset-0 bg-white/10"
                initial={{ opacity: 0, scaleX: 0 }}
                whileHover={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
              <span className="relative z-10 whitespace-nowrap">{item.label}</span>
            </motion.button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center rounded-full border border-emerald-300/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] text-emerald-100 font-medium">
            <span className="mr-1 h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Audit de migration actif</span>
          </div>
          <motion.button
            className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-white/80 hover:bg-white/10 transition flex items-center gap-1.5"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span>Mode multi tenant</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};
