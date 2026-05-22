import { motion } from 'framer-motion'
import { Reveal } from './ui/Reveal'
import { SectionTag } from './ui/SectionTag'
import { cn } from '../lib/utils'

const cards = [
  {
    title: 'GovTech BR',
    eyebrow: 'posicionamento',
    body: 'Servidor Público de Carreira com formação em Segurança Pública e Governança. Conhece o ambiente operacional, o processo licitatório, a legislação e as restrições técnicas reais — do lado de dentro. Diferencial único no mercado brasileiro.',
    accent: 'emerald',
    large: true,
  },
  {
    title: '10 anos',
    eyebrow: 'serviço público · carreira',
    body: 'Governança, legislação e proteção de dados na prática. Sem curva de aprendizado sobre o cliente — ele é o cliente.',
    accent: 'slate',
  },
  {
    title: 'Da API ao deploy',
    eyebrow: 'MultasGO · backend + interface',
    body: 'API, motor de busca próprio, segurança em camadas, interface e deploy — construído e mantido ponta a ponta.',
    accent: 'slate',
  },
]

export function Problem() {
  return (
    <Reveal className="rounded-[32px] border border-white/8 bg-white/[0.03] p-6 sm:p-8">
      <SectionTag>Posicionamento</SectionTag>
      <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
        A combinação rara: sabe construir e sabe onde vai rodar.
      </h2>

      <div className="mt-8 grid gap-4 lg:grid-cols-3 lg:grid-rows-[minmax(200px,1fr)_minmax(200px,1fr)]">
        {cards.map((card, index) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'tween', duration: 0.55, delay: index * 0.08 }}
            className={cn(
              'rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6 backdrop-blur',
              card.large && 'lg:col-span-2 lg:row-span-2',
              card.accent === 'emerald' && 'bg-[linear-gradient(180deg,rgba(16,100,60,0.22),rgba(255,255,255,0.02))]',
            )}
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">{card.eyebrow}</p>
            <p
              className={cn(
                'mt-6 font-mono text-5xl font-bold sm:text-6xl',
                card.accent === 'emerald'
                  ? 'text-emerald-200 drop-shadow-[0_0_18px_rgba(110,231,183,0.22)]'
                  : 'text-slate-100',
              )}
            >
              {card.title}
            </p>
            <p className={cn('mt-6 max-w-xl text-sm leading-7 text-slate-300', card.large && 'text-base leading-8')}>
              {card.body}
            </p>
          </motion.article>
        ))}
      </div>
    </Reveal>
  )
}
