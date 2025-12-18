import React from "react";
import { motion } from "framer-motion";

const links: { label: string }[] = [
  { label: "Mentions legales" },
  { label: "Politique de confidentialite" },
  { label: "Securite et RLS" },
];

const socials: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur-xl mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm text-white/70">
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-[#00AEEF] via-[#40E0D0] to-emerald-400 flex items-center justify-center text-[10px] font-semibold text-slate-950">
            NP
          </div>
          <div className="space-y-0.5">
            <p className="font-medium text-white/80">NovaPilot Agences</p>
            <p className="text-[11px] text-white/55">Pilotage RH, parc et formulaires metiers pour agences multi sites.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 sm:gap-4 justify-start sm:justify-center">
          {links.map((link) => (
            <motion.button
              key={link.label}
              className="relative overflow-hidden text-[11px] sm:text-xs text-white/60 hover:text-white whitespace-nowrap"
              whileHover={{ y: -1 }}
            >
              <motion.span
                className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
                initial={{ scaleX: 0, opacity: 0 }}
                whileHover={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
              <span className="relative z-10">{link.label}</span>
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4 justify-start sm:justify-end">
          {socials.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="relative flex items-center justify-center h-8 w-8 rounded-full border border-white/20 bg-white/5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/70 hover:text-white overflow-hidden"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent"
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
              <span className="relative z-10">{social.label.slice(0, 2)}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
};
