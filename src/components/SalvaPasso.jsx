import { motion } from 'framer-motion'
import { Reveal } from './ui/Reveal'
import { SectionTag } from './ui/SectionTag'
import { cn } from '../lib/utils'

const features = [
  'FastAPI 0.115',
  'Python 3.12',
  'Motor TF-IDF próprio',
  'Segurança em camadas',
  'Spell correction custom',
  'Deploy em VPS',
  'SQLite · ORM',
  'Autocomplete 5 layers',
]

function ArchGlyph() {
  return (
    <svg viewBox="0 0 320 240" className="h-auto w-full max-w-[320px] text-emerald-200/90">
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {/* Client */}
        <rect x="110" y="16" width="100" height="36" rx="8" />
        <text x="160" y="39" textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="monospace">CLIENT</text>
        {/* Arrow down */}
        <path d="M160 52v20" />
        <path d="M154 66l6 8 6-8" />
        {/* FastAPI Router */}
        <rect x="80" y="76" width="160" height="36" rx="8" strokeOpacity="0.7" />
        <text x="160" y="99" textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="monospace">FASTAPI ROUTER</text>
        {/* Arrow down */}
        <path d="M160 112v20" />
        <path d="M154 126l6 8 6-8" />
        {/* Motor TF-IDF */}
        <rect x="60" y="136" width="200" height="36" rx="8" stroke="rgba(52,211,153,0.9)" strokeWidth="2" />
        <text x="160" y="159" textAnchor="middle" fontSize="11" fill="rgba(110,231,183,1)" fontFamily="monospace">MOTOR TF-IDF</text>
        {/* Arrow down */}
        <path d="M160 172v20" />
        <path d="M154 186l6 8 6-8" />
        {/* Response */}
        <rect x="110" y="196" width="100" height="34" rx="8" strokeOpacity="0.5" />
        <text x="160" y="218" textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="monospace">RESPONSE</text>
        {/* Security bracket left */}
        <path d="M48 76 Q32 76 32 94 L32 154 Q32 172 48 172" strokeOpacity="0.35" />
        <text x="22" y="130" fontSize="9" fill="rgba(148,163,184,0.6)" fontFamily="monospace" transform="rotate(-90,22,130)">SECURITY</text>
      </g>
    </svg>
  )
}

export function SalvaPasso() {
  return (
    <Reveal className="relative overflow-hidden rounded-[32px] p-[1px]" id="multasgo">
      <motion.div
        className="absolute inset-0 rounded-[32px] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(16,185,129,0.85),rgba(56,189,248,0.55),rgba(110,231,183,0.4),rgba(16,185,129,0.85))]"
        animate={{ rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
      />
      <div className="relative rounded-[31px] border border-white/8 bg-[linear-gradient(180deg,rgba(11,14,19,0.98),rgba(5,7,11,0.98))] p-6 sm:p-8">
        <SectionTag>Flagship Project · MultasGO</SectionTag>
        <div className="mt-5 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'tween', duration: 0.55 }}
            className="rounded-[26px] border border-white/8 bg-white/[0.03] p-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-emerald-200">multasgo / arquitetura backend</p>
            <div className="mt-6 rounded-[22px] border border-emerald-500/12 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.10),rgba(255,255,255,0.02)_65%)] p-6">
              <ArchGlyph />
            </div>
            <div className="mt-6 space-y-3 font-mono text-sm text-slate-300">
              <p>Produto: MultasGO · SaaS Cidadão</p>
              <p>Stack: FastAPI · Python 3.12 · SQLite</p>
              <p>Motor: TF-IDF + spell correction próprio</p>
              <p>Status: em produção · público no GitHub</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'tween', duration: 0.55, delay: 0.05 }}
          >
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              SaaS cidadão em produção, construído solo do zero.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
              Motor de busca de multas de trânsito com TF-IDF customizado, autocomplete em 5 camadas e correção ortográfica —
              sem depender de ferramentas de busca externas.
              Segurança em camadas, deploy em VPS, em produção.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[22px] border border-emerald-500/14 bg-emerald-500/6 p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">status atual</p>
                <p className="mt-3 font-mono text-lg text-emerald-100">Em Produção</p>
                <p className="mt-2 text-sm text-slate-300">devs.multasgo.com.br · usuários reais</p>
              </div>
              <div className="rounded-[22px] border border-cyan-500/14 bg-cyan-500/6 p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">repositório</p>
                <p className="mt-3 font-mono text-lg text-cyan-100">Público no GitHub</p>
                <p className="mt-2 text-sm text-slate-300">github.com/Rodrigorm33/MultasGO</p>
              </div>
            </div>

            <div className="mt-6 rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">camadas técnicas</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {features.map((f) => (
                  <span
                    key={f}
                    className={cn(
                      'rounded-full border border-white/8 bg-white/[0.04] px-3 py-2 font-mono text-xs text-slate-200',
                      'transition-colors duration-300 hover:border-emerald-500/24 hover:text-emerald-100',
                    )}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                className="shiny-button"
                href="https://github.com/Rodrigorm33/MultasGO"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Ver repositório</span>
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200"
                href="https://devs.multasgo.com.br"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver produto ao vivo
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </Reveal>
  )
}
