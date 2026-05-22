import { useEffect, useState } from 'react'
import { ArrowRight, Github } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionTag } from './ui/SectionTag'

const dynamicLines = [
  { text: 'pipelines em produção real.', duration: 2.4 },
  { text: 'código que o governo usa.', duration: 2.6 },
  { text: '10 anos construindo por dentro.', duration: 2.8 },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { type: 'tween', duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

const tags = [
  'Backend Python',
  'Pipelines de dados - ETL',
  'Backend + Interface',
  'GovTech BR',
]

export function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setIndex((current) => (current + 1) % dynamicLines.length)
    }, dynamicLines[index].duration * 1000)

    return () => window.clearTimeout(timeout)
  }, [index])

  return (
    <section className="relative min-h-[520px] overflow-hidden rounded-[36px] border border-white/8 bg-[linear-gradient(180deg,rgba(10,14,20,0.96),rgba(3,3,3,0.98))] px-6 py-10 sm:min-h-[600px] sm:px-10 sm:py-14">
      <div className="retro-grid" aria-hidden="true" />

      <div className="relative z-10 grid min-h-[inherit] grid-rows-[1fr] gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left column */}
        <motion.div
          className="flex flex-col justify-center"
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} custom={0}>
            <SectionTag>Rodrigo Moura · Vitória/ES · Brasil</SectionTag>
          </motion.div>

          <motion.div className="mt-5 grid gap-3" variants={fadeUp} custom={0.05}>
            <h1 className="text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-white sm:text-7xl">
              Backend Python · GovTech BR.
            </h1>
            <div className="flex items-center overflow-hidden py-2 min-h-[3.5rem] sm:py-3 sm:min-h-[5rem]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={dynamicLines[index].text}
                  inherit={false}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: [10, 0, -10], opacity: [0, 1, 0] }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{
                    type: 'tween',
                    duration: dynamicLines[index].duration,
                    ease: 'easeInOut',
                  }}
                  className="block whitespace-nowrap bg-gradient-to-r from-emerald-400 via-emerald-300 to-green-500 bg-clip-text font-mono text-xl font-bold leading-none tracking-[-0.02em] text-transparent sm:text-3xl"
                >
                  {dynamicLines[index].text}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p className="mt-6 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base" variants={fadeUp} custom={0.1}>
            Engenheiro de Software com foco em Backend Python, pipelines de dados e produtos para o setor público.
            Servidor Público de Carreira — MultasGO em produção, 4 PRs merged no PrefectHQ/prefect.
          </motion.p>

          <motion.div className="mt-8 flex flex-col gap-4 sm:flex-row" variants={fadeUp} custom={0.15}>
            <a
              className="shiny-button"
              href="https://github.com/Rodrigorm33/MultasGO"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Ver MultasGO</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200"
              href="https://github.com/Rodrigorm33"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </motion.div>

          <motion.div className="mt-8 flex flex-wrap gap-3" variants={fadeUp} custom={0.2}>
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-300"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right column */}
        <motion.div
          className="grid gap-5 self-start lg:self-center"
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={fadeUp}
            custom={0.1}
            className="grid min-h-[240px] place-items-center rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),rgba(255,255,255,0.04)_55%,rgba(255,255,255,0.02))] p-6 backdrop-blur sm:min-h-[300px]"
          >
            <div className="w-full space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-200">github.com/Rodrigorm33</p>
              <div className="space-y-2 font-mono text-sm text-slate-300">
                <p className="flex items-center gap-2">
                  <span className="text-emerald-400">▸</span> MultasGO — FastAPI · motor TF-IDF · produção
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-cyan-400">▸</span> Plataforma Dados Estatísticos · Pipeline ETL
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-slate-400">▸</span> PrefectHQ — 4 PRs merged open source
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-slate-400">▸</span> GithubPORT — agente Python CLI
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={0.18}
            className="rounded-[28px] border border-emerald-300/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] p-6 backdrop-blur"
          >
            <p className="text-xl font-semibold leading-tight text-white sm:text-2xl">
              Governança, Legislação e Proteção de Dados.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              GovTech BR nacional.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
