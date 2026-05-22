import { motion } from 'framer-motion'
import { Reveal } from './ui/Reveal'
import { SectionTag } from './ui/SectionTag'
import { cn } from '../lib/utils'

const malariaTargets = ['PfPKAr / 5K8S', 'PfLDH / 4PLZ']

function MalariaGlyph() {
  return (
    <svg viewBox="0 0 320 240" className="h-auto w-full max-w-[320px] text-cyan-200/90">
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="160" cy="120" rx="82" ry="42" />
        <ellipse cx="160" cy="120" rx="52" ry="22" />
        <path d="M78 120h-28M270 120h-28M160 78V46M160 194v-32" />
        <path d="M112 96c12-18 28-28 48-28s36 10 48 28" />
        <path d="M112 144c12 18 28 28 48 28s36-10 48-28" />
        <circle cx="50" cy="120" r="7" fill="currentColor" />
        <circle cx="160" cy="36" r="7" fill="currentColor" />
        <circle cx="270" cy="120" r="7" fill="currentColor" />
        <circle cx="160" cy="204" r="7" fill="currentColor" />
      </g>
    </svg>
  )
}

export function Mp02Asset() {
  return (
    <Reveal className="relative overflow-hidden rounded-[32px] p-[1px]">
      <motion.div
        className="absolute inset-0 rounded-[32px] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(56,189,248,0.82),rgba(16,185,129,0.42),rgba(96,165,250,0.38),rgba(56,189,248,0.82))]"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />
      <div className="relative rounded-[31px] border border-white/8 bg-[linear-gradient(180deg,rgba(11,14,19,0.98),rgba(5,7,11,0.98))] p-6 sm:p-8">
        <SectionTag>Programa Patenteado · MP-02 / Projeto Intercept</SectionTag>
        <div className="mt-5 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'tween', duration: 0.55 }}
            className="rounded-[26px] border border-white/8 bg-white/[0.03] p-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-cyan-200">projeto intercept / malaria signal report</p>
            <div className="mt-6 rounded-[22px] border border-cyan-400/12 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),rgba(255,255,255,0.02)_65%)] p-6">
              <MalariaGlyph />
            </div>
            <div className="mt-6 space-y-3 font-mono text-sm text-slate-300">
              <p>Ativo: MP-02 / Intercept</p>
              <p>Lead asset: Adapaleno</p>
              <p>Indicacao: malaria por Plasmodium falciparum</p>
              <p>Status de PI: patente publicada no INPI</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'tween', duration: 0.55, delay: 0.05 }}
          >
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              O segundo programa ja protegido, com tese clara em malaria.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
              O <span className="font-mono text-cyan-200">MP-02 (Intercept)</span> expande a tese da plataforma para doencas negligenciadas.
              O mesmo ativo de referencia foi priorizado contra alvos de malaria, abrindo uma frente patenteada com alto potencial
              de parceria translacional e validacao experimental direcionada.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[22px] border border-white/8 bg-white/[0.04] p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">tese de PI</p>
                <p className="mt-3 font-mono text-2xl text-cyan-100">Patente Publicada</p>
              </div>
              <div className="rounded-[22px] border border-white/8 bg-white/[0.04] p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">frente terapeutica</p>
                <p className="mt-3 font-mono text-2xl text-emerald-100">Malaria</p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[22px] border border-cyan-500/14 bg-cyan-500/6 p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">status atual</p>
                <p className="mt-3 font-mono text-lg text-cyan-100">Protecao Intelectual Ativa</p>
                <p className="mt-2 text-sm text-slate-300">Frente patenteada e priorizada para validacao experimental</p>
              </div>
              <div className="rounded-[22px] border border-amber-400/14 bg-amber-400/6 p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">proximo marco</p>
                <p className="mt-3 font-mono text-lg text-amber-100">Ensaios Antimalaricos</p>
                <p className="mt-2 text-sm text-slate-300">Confirmacao biologica em alvos e modelos de malaria</p>
              </div>
            </div>

            <div className="mt-6 rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">alvos priorizados / frente malaria</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {malariaTargets.map((target) => (
                  <span
                    key={target}
                    className={cn(
                      'rounded-full border border-white/8 bg-white/[0.04] px-3 py-2 font-mono text-xs text-slate-200',
                      'transition-colors duration-300 hover:border-cyan-400/24 hover:text-cyan-100',
                    )}
                  >
                    {target}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
              <p className="text-base leading-8 text-slate-300">
                O Projeto Intercept fortalece a tese de portfolio da MP DeepTech: um unico framework, multiplos programas
                patenteaveis e linhas independentes de valorizacao cientifica e economica.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Reveal>
  )
}
