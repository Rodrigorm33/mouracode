import { motion } from 'framer-motion'
import { stats } from '../data'
import { SectionTag } from './ui/SectionTag'
import { Reveal } from './ui/Reveal'

export function Stats() {
  return (
    <Reveal className="rounded-[32px] border border-white/8 bg-white/[0.03] p-6 sm:p-8" id="numeros">
      <SectionTag>Números</SectionTag>
      <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
        Código que entrega, não só que compila.
      </h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map(([value, label], index) => (
          <motion.article
            key={label}
            className="rounded-[24px] border border-white/8 bg-white/[0.04] p-6"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ type: 'tween', delay: index * 0.08, duration: 0.55 }}
          >
            <p className="font-mono text-4xl font-bold text-emerald-100 sm:text-5xl">{value}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-slate-300 sm:text-sm">{label}</p>
          </motion.article>
        ))}
      </div>
    </Reveal>
  )
}
