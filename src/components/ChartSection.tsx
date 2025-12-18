import React from "react";
import { motion } from "framer-motion";

const kpiLabels = ["Agence Nord", "Agence Sud", "Agence Est", "Agence Ouest"];
const kpiValues = [78, 91, 84, 69];

const circleSegments = [
  { label: "Temps plein", value: 58, color: "#40E0D0" },
  { label: "Temps partiel", value: 27, color: "#00AEEF" },
  { label: "Freelance", value: 15, color: "#7B1FA2" },
];

export const ChartSection: React.FC = () => {
  return (
    <section className="mb-10 grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-stretch">
      <motion.article
        className="relative overflow-hidden rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-[#001B3A] via-[#000814] to-black p-4 sm:p-6 shadow-[0_0_60px_rgba(34,211,238,0.6)]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-gradient-to-br from-[#00AEEF] via-[#40E0D0] to-emerald-300 opacity-40 blur-3xl" />
        <div className="relative flex items-center justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/60 mb-1">KPI d activite agence</p>
            <h3 className="text-base sm:text-lg font-semibold text-white">Comparaison des scores d efficacite par agence</h3>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-white/60">
            <span className="flex h-7 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Synchronisation semaine N</span>
            </span>
          </div>
        </div>

        <div className="relative grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start">
          <div className="relative rounded-2xl bg-black/40 border border-white/10 p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[11px] text-white/60">Score composite
              </p>
              <p className="text-[11px] text-emerald-200">Agences pilotees sur 100</p>
            </div>
            <div className="mt-3 flex flex-col gap-3">
              {kpiLabels.map((label, index) => {
                const value = kpiValues[index];
                return (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-24 sm:w-28 text-[11px] text-white/65 truncate">{label}</div>
                    <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#00AEEF] via-[#40E0D0] to-emerald-400"
                        initial={{ width: "0%" }}
                        whileInView={{ width: `${value}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
                      />
                    </div>
                    <div className="w-10 text-right text-[11px] text-white/70">{value}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative rounded-2xl bg-black/40 border border-white/10 p-4 flex flex-col gap-3">
            <p className="text-[11px] text-white/60">Repartition des profils actifs
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="relative flex items-center justify-center">
                <motion.div
                  className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-gradient-to-br from-[#00AEEF]/30 via-[#40E0D0]/15 to-transparent flex items-center justify-center"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <div className="absolute inset-4 rounded-full border border-white/15" />
                  <div className="absolute inset-6 rounded-full border border-cyan-400/40" />
                  <div className="absolute inset-9 rounded-full border border-emerald-400/60" />
                  <p className="relative text-xs text-center max-w-[4.5rem] leading-snug text-white/80">
                    Mix d effectif agence
                  </p>
                </motion.div>
              </div>

              <div className="flex-1 space-y-2">
                {circleSegments.map((segment) => (
                  <div key={segment.label} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: segment.color }}
                      />
                      <span className="text-xs text-white/70">{segment.label}</span>
                    </div>
                    <span className="text-xs text-white/80">{segment.value} %</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.article>

      <motion.aside
        className="relative overflow-hidden rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-[#001B3A] via-[#002D62] to-[#000814] p-4 sm:p-5 flex flex-col justify-between"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-emerald-400/60 via-[#40E0D0]/40 to-transparent opacity-70 blur-3xl" />
        <div className="relative mb-3">
          <p className="text-xs uppercase tracking-[0.22em] text-white/60 mb-1">Monitoring RH
          </p>
          <h3 className="text-base sm:text-lg font-semibold text-white">Risque RH et priorites par tenant</h3>
        </div>

        <div className="relative space-y-3">
          {["Groupe A", "Groupe B", "Groupe C"].map((tenant, index) => (
            <motion.div
              key={tenant}
              className="flex items-center justify-between gap-3 rounded-2xl bg-black/40 border border-white/10 px-3 py-2.5"
              whileHover={{ scale: 1.01, y: -2 }}
            >
              <div className="flex flex-col">
                <p className="text-xs font-medium text-white/80">{tenant}</p>
                <p className="text-[11px] text-white/60">Vue combinee RH, parc et finance.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex flex-col items-end">
                  <span className="text-xs text-white/80">Risque controle</span>
                  <span className="text-[11px] text-emerald-200">score {78 + index * 5} / 100</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative mt-4 flex items-center justify-between text-[11px] text-white/60">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Scoring base sur les donnees des 90 derniers jours</span>
          </div>
          <span className="hidden sm:inline-flex rounded-full bg-white/10 border border-white/15 px-2 py-0.5">
            Mise a jour automatique
          </span>
        </div>
      </motion.aside>
    </section>
  );
};
