import React from "react";
import { motion, Variants } from "framer-motion";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { StatGrid } from "../components/StatGrid";
import { ChartSection } from "../components/ChartSection";
import { ActivitySection } from "../components/ActivitySection";

const pageVariants: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002D62] via-[#040816] to-[#001329] text-white flex flex-col">
      <Header />
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-10 xl:px-16 max-w-7xl mx-auto w-full">
        <motion.section
          variants={pageVariants}
          initial="initial"
          animate="animate"
          className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-stretch mb-10"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-xs sm:text-sm font-medium tracking-wide text-emerald-100">
                Plateforme SaaS RH et statistiques multi tenant
              </p>
            </div>
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight leading-tight">
                Pilotage global des agences, RH et parc en temps quasi reel.
              </h1>
              <p className="text-sm sm:text-base text-white/70 max-w-2xl">
                Un tableau de bord unifie pour croiser les indicateurs RH, financiers et operationnels de chaque agence, avec une visualisation premium adaptee aux equipes de direction comme aux responsables terrain.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="relative overflow-hidden rounded-full bg-gradient-to-r from-[#00AEEF] via-[#40E0D0] to-emerald-400 px-5 sm:px-6 py-2.5 text-sm sm:text-base font-medium text-slate-950 shadow-lg shadow-cyan-500/40 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-cyan-400/60">
                <span className="relative z-10">Decouvrir le cockpit de direction</span>
                <span className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 hover:opacity-100" />
              </button>
              <button className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 sm:px-5 py-2.5 text-sm sm:text-base font-medium text-white/80 backdrop-blur transition hover:bg-white/10">
                <span className="h-2 w-2 rounded-full bg-emerald-400/80 group-hover:bg-emerald-300 transition" />
                <span>Explorer les indicateurs RH avances</span>
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 px-4 py-3 text-sm sm:text-xs md:text-sm">
                <p className="text-emerald-200 text-xs font-medium uppercase tracking-[0.18em] mb-1">
                  Donnees agence unifiees
                </p>
                <p className="text-white/80">
                  Consolidation immedate des indicateurs issus des CRM metiers, de la paie et des outils de pointage.
                </p>
              </div>
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/5 px-4 py-3 text-sm sm:text-xs md:text-sm">
                <p className="text-cyan-200 text-xs font-medium uppercase tracking-[0.18em] mb-1">
                  Gouvernance RH
                </p>
                <p className="text-white/80">
                  Suivi fin des plannings, contrats, 1to1 et objectifs sofistique sans complexite pour les managers.
                </p>
              </div>
              <div className="rounded-2xl border border-violet-400/20 bg-violet-500/5 px-4 py-3 text-sm sm:text-xs md:text-sm">
                <p className="text-violet-200 text-xs font-medium uppercase tracking-[0.18em] mb-1">
                  Formulaires metiers dynamiques
                </p>
                <p className="text-white/80">
                  Moteur de formulaires complexes pour remonter les decisions terrain avec une vision analytique immediate.
                </p>
              </div>
            </div>
          </div>

          <motion.div
            className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-[#001B3A] to-[#000814] p-4 sm:p-5 md:p-6 overflow-hidden shadow-[0_0_80px_rgba(0,172,255,0.3)]"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: { delay: 0.2, duration: 0.9 } }}
          >
            <div className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-gradient-to-br from-[#00AEEF] via-[#40E0D0] to-emerald-300 opacity-40 blur-3xl" />
            <div className="pointer-events-none absolute -left-10 bottom-[-60px] h-48 w-48 rounded-full bg-[#7B1FA2] opacity-40 blur-3xl" />

            <div className="relative flex items-center justify-between gap-3 mb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/60 mb-1">Vue synthese</p>
                <p className="text-sm sm:text-base font-medium text-white/90">
                  Cockpit multi agences
                </p>
              </div>
              <div className="flex items-center gap-2 text-[10px] sm:text-xs bg-black/40 rounded-full px-2.5 py-1 border border-white/10">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white/70">Flux en temps quasi reel</span>
              </div>
            </div>

            <div className="relative grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-2xl bg-black/40 border border-white/10 p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[11px] text-white/60">Taux d engagement
                  </p>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-400/40 px-2 py-0.5 text-[10px] text-emerald-200">+8,3 %</span>
                </div>
                <p className="text-xl sm:text-2xl font-semibold">87,4 %</p>
                <div className="mt-3 flex items-end gap-0.5 h-12">
                  {[40, 48, 52, 60, 55, 68, 72, 70, 78, 82].map((v, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-full bg-gradient-to-t from-emerald-500/40 via-emerald-300 to-emerald-200"
                      initial={{ height: 0 }}
                      animate={{ height: `${v}%` }}
                      transition={{ delay: 0.3 + i * 0.04, duration: 0.5, type: "spring", stiffness: 120 }}
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-black/30 border border-white/10 p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[11px] text-white/60">Taux de remplissage des plannings
                  </p>
                  <span className="rounded-full bg-cyan-500/15 border border-cyan-400/40 px-2 py-0.5 text-[10px] text-cyan-100">+3,1 pts</span>
                </div>
                <p className="text-xl sm:text-2xl font-semibold">94,2 %</p>
                <div className="mt-3 relative h-16">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 via-[#00AEEF]/10 to-emerald-400/10" />
                  <svg viewBox="0 0 160 64" className="relative h-full w-full">
                    <defs>
                      <linearGradient id="lineGradient" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor="#00AEEF" />
                        <stop offset="50%" stopColor="#40E0D0" />
                        <stop offset="100%" stopColor="#4ADE80" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M4 44C20 38 28 30 40 32C52 34 58 26 70 24C82 22 94 30 106 26C118 22 130 16 144 18"
                      fill="none"
                      stroke="url(#lineGradient)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.4, duration: 1.4 }}
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="relative grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-black/40 border border-white/10 p-3 flex flex-col justify-between">
                <p className="text-[11px] text-white/60 mb-1">Satisfaction collaborateurs moyenne
                </p>
                <p className="text-xl font-semibold mb-1">4,7 / 5</p>
                <div className="flex items-center gap-1 text-[10px] text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>+320 reponses sur les 30 derniers jours</span>
                </div>
              </div>
              <div className="rounded-2xl bg-black/30 border border-white/10 p-3 flex flex-col justify-between">
                <p className="text-[11px] text-white/60 mb-1">Missions actives
                </p>
                <p className="text-xl font-semibold mb-1">126</p>
                <p className="text-[10px] text-emerald-200">+18 vs periode precedente</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-[#00AEEF]/20 via-[#40E0D0]/10 to-emerald-500/20 border border-cyan-400/40 p-3 flex flex-col justify-between overflow-hidden">
                <p className="text-[11px] text-white/70 mb-1">Score de readiness migration
                </p>
                <p className="text-xl font-semibold mb-1">92 %</p>
                <p className="text-[10px] text-white/70">Plateforme prete pour une migration controlee et securisee depuis Lovable.
                </p>
                <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#00AEEF] via-[#40E0D0] to-emerald-400"
                    initial={{ width: "0%" }}
                    animate={{ width: "92%" }}
                    transition={{ delay: 0.5, duration: 1.2 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        <StatGrid />
        <ChartSection />
        <ActivitySection />
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
