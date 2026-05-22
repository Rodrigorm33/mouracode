import { motion } from 'framer-motion'
import { orbitLogos } from '../data'
import { SectionTag } from './ui/SectionTag'
import { Reveal } from './ui/Reveal'

const techTags = [
  'Python 3.12',
  'FastAPI',
  'httpx',
  'pydantic v2',
  'SQLAlchemy 2.0',
  'Alembic',
  'Typer',
  'Prefect',
  'Tenacity',
  'Rich',
]

export function OrbitingTech() {
  return (
    <Reveal className="rounded-[32px] border border-white/8 bg-white/[0.03] p-6 sm:p-8">
      <SectionTag>Stack Técnica</SectionTag>
      <div className="mt-5 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            Python consistente em tudo. Backend, pipelines e automação.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
            Stack lean e deliberada: ferramentas que resolvem o problema sem overhead.
            Sem frameworks por moda — cada escolha tem razão técnica.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {techTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="relative grid min-h-[320px] place-items-center overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:min-h-[360px]">
          <div className="absolute inset-6 rounded-full border border-emerald-500/10 sm:inset-8" />
          <div className="absolute inset-12 rounded-full border border-cyan-300/10 sm:inset-16" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08),transparent_55%)]" />
          <motion.div
            className="absolute inset-6 rounded-full sm:inset-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          >
            {orbitLogos.map((item, index) => (
              <span
                key={item}
                className="orbit-node hidden sm:inline-flex"
                style={{ '--angle': `${index * 120}deg`, '--radius': '124px' }}
              >
                {item}
              </span>
            ))}
          </motion.div>
          <div className="relative z-10 grid h-28 w-28 place-items-center rounded-full border border-emerald-500/18 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),rgba(255,255,255,0.02)_70%)] text-center shadow-[0_0_60px_rgba(16,185,129,0.14)] sm:h-36 sm:w-36">
            <div className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 font-mono text-sm font-bold tracking-[0.28em] text-emerald-100">
              PY
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-300">Backend</p>
          </div>
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap justify-center gap-2 sm:hidden">
            {orbitLogos.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  )
}
