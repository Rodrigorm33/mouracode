import { motion } from 'framer-motion'
import { pipelineSteps } from '../data'
import { SectionTag } from './ui/SectionTag'
import { Reveal } from './ui/Reveal'

export function Pipeline() {
  return (
    <Reveal className="rounded-[32px] border border-white/8 bg-white/[0.03] p-6 sm:p-8" id="projetos">
      <SectionTag>Projetos</SectionTag>
      <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
        Produto em produção. Pipelines reais. OSS verificável.
      </h2>
      <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
        Não portfolios de curso. Código que roda, usuários reais, contribuições rastreáveis.
      </p>

      <div className="mt-8 rounded-[28px] border border-emerald-300/10 bg-[linear-gradient(180deg,rgba(16,185,129,0.06),rgba(255,255,255,0.02))] p-5 text-base font-semibold text-emerald-100 sm:text-lg">
        Backend Python · Pipelines de dados · GovTech BR.
      </div>

      <section className="relative mt-10 space-y-5 pl-4 sm:pl-10">
        <div className="absolute bottom-0 left-[15px] top-0 w-px bg-[linear-gradient(180deg,rgba(34,211,238,0.08),rgba(34,197,94,0.85),rgba(34,211,238,0.08))] sm:left-[27px]" />
        {pipelineSteps.map(([name, desc], index) => (
          <motion.article
            key={name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: 'tween', delay: index * 0.08, duration: 0.45 }}
            className="relative grid gap-4 sm:grid-cols-[56px_1fr] sm:gap-5"
          >
            <motion.div
              initial={{ scale: 0.9, boxShadow: '0 0 0 rgba(34,197,94,0)' }}
              whileInView={{ scale: 1, boxShadow: '0 0 18px rgba(34,197,94,0.55)' }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ type: 'tween', delay: index * 0.08 + 0.05, duration: 0.35 }}
              className="relative z-10 grid h-8 w-8 place-items-center rounded-full border border-green-400/40 bg-green-500 text-[11px] font-mono text-black sm:h-12 sm:w-12"
            >
              {index + 1}
            </motion.div>

            <motion.div
              initial={{ borderColor: 'rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.03)' }}
              whileInView={{ borderColor: 'rgba(74,222,128,0.22)', backgroundColor: 'rgba(20,32,24,0.58)' }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ type: 'tween', delay: index * 0.08 + 0.05, duration: 0.35 }}
              className="rounded-[22px] border p-5 backdrop-blur"
            >
              <h3 className="font-mono text-lg text-green-400 sm:text-xl">{name}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{desc}</p>
            </motion.div>
          </motion.article>
        ))}
      </section>
    </Reveal>
  )
}
