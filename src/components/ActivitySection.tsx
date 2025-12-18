import React from "react";
import { motion } from "framer-motion";

const activities = [
  {
    type: "Audit securite",
    agency: "Agence Nord",
    time: "09:14",
    detail: "Analyse des regles RLS pour 3 tenants sensibles.",
    tone: "emerald",
  },
  {
    type: "Mise a jour planning",
    agency: "Agence Sud",
    time: "10:03",
    detail: "Reequilibrage des plannings d equipe apres nouveaux contrats.",
    tone: "cyan",
  },
  {
    type: "Formulaire metier",
    agency: "Agence Est",
    time: "11:27",
    detail: "Releve technique complexe valide pour une mission critique.",
    tone: "violet",
  },
  {
    type: "Point RH",
    agency: "Siège",
    time: "13:52",
    detail: "Suivi des dossiers sensibles et preparation des plans d actions.",
    tone: "amber",
  },
];

const toneColor: Record<string, string> = {
  emerald: "from-emerald-400/60 to-emerald-300/20",
  cyan: "from-cyan-400/60 to-cyan-300/20",
  violet: "from-violet-400/60 to-violet-300/20",
  amber: "from-amber-400/60 to-amber-300/20",
};

export const ActivitySection: React.FC = () => {
  return (
    <section className="mb-4 lg:mb-2 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
      <motion.article
        className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#000814] via-[#001B3A] to-black p-4 sm:p-5"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="relative flex items-center justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/60 mb-1">Flux d activite
            </p>
            <h3 className="text-base sm:text-lg font-semibold text-white">Chronologie des evenements clefs</h3>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[11px] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Synchronise avec les APIs metiers</span>
          </div>
        </div>

        <div className="relative flex flex-col gap-3">
          <div className="absolute left-4 top-2 bottom-4 w-px bg-gradient-to-b from-white/30 via-white/10 to-transparent" />
          {activities.map((activity, index) => (
            <motion.div
              key={`${activity.type}-${index}`}
              className="relative flex gap-3 pl-9 pr-3 py-2 rounded-2xl hover:bg-white/5 transition"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.06 }}
            >
              <div className="absolute left-2 top-3 flex items-center justify-center h-4 w-4 rounded-full bg-black border border-white/30">
                <span
                  className="h-2.5 w-2.5 rounded-full bg-gradient-to-br"
                  style={{ backgroundImage: `linear-gradient(to bottom right, ${toneColor[activity.tone].split(" ")[0].replace("from-", "#")}, #40E0D0)` }}
                />
              </div>
              <div className="flex-1 flex flex-col gap-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-medium text-white/85">{activity.type}</p>
                    <span className="text-[11px] text-white/60">{activity.agency}</span>
                  </div>
                  <span className="text-[11px] text-white/50">{activity.time}</span>
                </div>
                <p className="text-[11px] sm:text-xs text-white/65 leading-relaxed">
                  {activity.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.article>

      <motion.aside
        className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#001B3A] via-[#000814] to-black p-4 sm:p-5 flex flex-col gap-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/60 mb-1">Instantanee migration
            </p>
            <h3 className="text-base font-semibold text-white">Progression de la reprise depuis Lovable</h3>
          </div>
        </div>

        <div className="relative flex flex-col gap-3">
          <div className="rounded-2xl bg-black/40 border border-white/10 p-3 flex items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-medium text-white/80">Avancement global</p>
              <p className="text-[11px] text-white/60">Code, donnees et securite.</p>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-xl font-semibold text-white">76 %</p>
              <p className="text-[10px] text-emerald-200">Phase de bascule pilotee</p>
            </div>
          </div>

          <div className="space-y-2 text-[11px] text-white/70">
            <div className="flex items-center justify-between">
              <span>Reprise du code</span>
              <span>82 %</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00AEEF] via-[#40E0D0] to-emerald-400"
                initial={{ width: "0%" }}
                whileInView={{ width: "82%" }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>

            <div className="flex items-center justify-between mt-2">
              <span>Migration des donnees</span>
              <span>71 %</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-amber-300"
                initial={{ width: "0%" }}
                whileInView={{ width: "71%" }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              />
            </div>

            <div className="flex items-center justify-between mt-2">
              <span>Renforcement securite et RLS</span>
              <span>64 %</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400"
                initial={{ width: "0%" }}
                whileInView={{ width: "64%" }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              />
            </div>
          </div>

        </div>
      </motion.aside>
    </section>
  );
};
