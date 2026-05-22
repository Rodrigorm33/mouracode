import { motion } from 'framer-motion'
import { portfolioPrograms } from '../data'
import { Reveal } from './ui/Reveal'
import { SectionTag } from './ui/SectionTag'

export function Portfolio() {
  return (
    <Reveal className="rounded-[32px] border border-white/8 bg-white/[0.03] p-6 sm:p-8">
      <SectionTag>Portfolio & Pipeline</SectionTag>
      <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
        Moleculas Promissoras e a plataforma. Os programas sao os ativos.
      </h2>
      <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
        A MP DeepTech opera a plataforma Moleculas Promissoras. O Framework MP-7 e o motor. Cada ativo priorizado pode se tornar
        um programa independente. O MP-01 (SalvaPasso) e o lead asset mais avancado, o MP-02 (Intercept) ja sustenta uma frente patenteada em malaria,
        e os demais programas formam um pipeline promissor sob sigilo seletivo.
      </p>

      <div className="mt-8 overflow-hidden rounded-[24px] border border-white/8 bg-white/[0.03]">
        <div className="hidden grid-cols-4 gap-4 border-b border-white/8 bg-white/[0.03] px-5 py-4 text-[11px] uppercase tracking-[0.24em] text-slate-400 lg:grid">
          <span>Programa</span>
          <span>Ativo referencia</span>
          <span>Indicacao</span>
          <span>Status</span>
        </div>
        <div className="divide-y divide-white/8">
          {portfolioPrograms.map((program, index) => (
            <motion.div
              key={program.program}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'tween', duration: 0.45, delay: index * 0.06 }}
              className="grid gap-3 px-5 py-5 lg:grid-cols-4 lg:gap-4"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500 lg:hidden">Programa</p>
                <p className="font-semibold text-white">{program.program}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500 lg:hidden">Ativo referencia</p>
                <p className="font-mono text-slate-200">{program.reference}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500 lg:hidden">Indicacao</p>
                <p className="text-slate-200">{program.indication}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500 lg:hidden">Status</p>
                <span className="inline-flex rounded-full border border-emerald-500/18 bg-emerald-500/8 px-3 py-1.5 text-sm text-emerald-100">
                  {program.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
