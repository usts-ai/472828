import React from "react";
import { motion, Variants } from "framer-motion";

type StatCardProps = {
  label: string;
  value: string;
  sublabel: string;
  trend: string;
  accent: "emerald" | "cyan" | "violet" | "amber";
};

const stats: StatCardProps[] = [
  {
    label: "Chiffre d affaires cumule",
    value: "12,4 M€",
    sublabel: "Portefeuille agence multi sites sur 12 mois glissants.",
    trend: "+11,2 %",
    accent: "emerald",
  },
  {
    label: "Effectif actif",
    value: "842",
    sublabel: "Equivalents temps plein toutes agences confondues.",
    trend: "+3,4 %",
    accent: "cyan",
  },
  {
    label: "Taux d occupation du parc",
    value: "96,1 %",
    sublabel: "Vehicules et materiels critiques disponibles et affectes.",
    trend: "Stable",
    accent: "violet",
  },
  {
    label: "Dossiers RH sensibles",
    value: "18",
    sublabel: "Suivi prioritaire sur les 30 prochains jours.",
    trend: "-5 vs mois precedent",
    accent: "amber",
  },
];

const accentClasses: Record<StatCardProps["accent"], { border: string; glow: string; badge: string }> = {
  emerald: {
    border: "border-emerald-400/40",
    glow: "shadow-[0_0_40px_rgba(16,185,129,0.45)]",
    badge: "bg-emerald-500/15 text-emerald-100 border-emerald-400/60",
  },
  cyan: {
    border: "border-cyan-400/40",
    glow: "shadow-[0_0_40px_rgba(34,211,238,0.45)]",
    badge: "bg-cyan-500/15 text-cyan-100 border-cyan-400/60",
  },
  violet: {
    border: "border-violet-400/40",
    glow: "shadow-[0_0_40px_rgba(139,92,246,0.4)]",
    badge: "bg-violet-500/15 text-violet-100 border-violet-400/60",
  },
  amber: {
    border: "border-amber-400/40",
    glow: "shadow-[0_0_40px_rgba(245,158,11,0.4)]",
    badge: "bg-amber-500/15 text-amber-100 border-amber-400/60",
  },
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
};

export const StatGrid: React.FC = () => {
  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-white/60 mb-1">Pilotage agence</p>
          <h2 className="text-lg sm:text-xl font-semibold text-white">Indicateurs clefs en un coup d oeil</h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[11px] text-white/60">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>Mise a jour synchronisee avec les CRM metiers</span>
        </div>
      </div>

      <motion.div
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat) => {
          const accent = accentClasses[stat.accent];
          return (
            <motion.article
              key={stat.label}
              variants={cardVariants}
              whileHover={{ y: -4, scale: 1.01 }}
              className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br from-white/5 via-white/0 to-white/5 ${accent.border} ${accent.glow}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_55%)]" />
              <div className="relative p-4 sm:p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-white/60 max-w-[11rem] leading-snug">
                    {stat.label}
                  </p>
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${accent.badge}`}>
                    {stat.trend}
                  </span>
                </div>
                <p className="text-2xl sm:text-3xl font-semibold text-white mt-1 mb-1">{stat.value}</p>
                <p className="text-[11px] sm:text-xs text-white/60 leading-relaxed">
                  {stat.sublabel}
                </p>
                <div className="mt-3 flex h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-white/70 via-white to-transparent"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.2 }}
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
};
