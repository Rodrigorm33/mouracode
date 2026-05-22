import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Github, Linkedin, Mail } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { SectionTag } from './ui/SectionTag'

const rodrigo = {
  name: 'Rodrigo Moura',
  role: 'Engenheiro de Software · Backend Python · GovTech BR',
  bio: 'Servidor Público de Carreira. Pós Graduado em Segurança Pública pela Universidade de Vila Velha — UVV. Backend Python com foco em pipelines de dados, governança e sistemas para o setor público. MultasGO em produção, 4 PRs merged no PrefectHQ/prefect, 10+ anos no serviço público.',
  photo: '/rodrigo.jpeg',
}

function PhotoLightbox({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 grid place-items-center bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.08) 2px, rgba(255,255,255,0.08) 4px)' }}
      />

      <div className="pointer-events-none absolute left-4 top-4 h-10 w-10 border-l-2 border-t-2 border-emerald-400/50 sm:left-12 sm:top-12 sm:h-12 sm:w-12" />
      <div className="pointer-events-none absolute right-4 top-4 h-10 w-10 border-r-2 border-t-2 border-emerald-400/50 sm:right-12 sm:top-12 sm:h-12 sm:w-12" />
      <div className="pointer-events-none absolute bottom-4 left-4 h-10 w-10 border-b-2 border-l-2 border-emerald-400/50 sm:bottom-12 sm:left-12 sm:h-12 sm:w-12" />
      <div className="pointer-events-none absolute bottom-4 right-4 h-10 w-10 border-b-2 border-r-2 border-emerald-400/50 sm:bottom-12 sm:right-12 sm:h-12 sm:w-12" />

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        onClick={onClose}
        className="absolute right-4 top-4 z-50 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur transition-colors hover:border-emerald-400/40 hover:bg-emerald-400/10 sm:right-8 sm:top-8 sm:h-12 sm:w-12"
      >
        <X className="h-4 w-4 sm:h-5 sm:w-5" />
      </motion.button>

      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
        className="relative mx-4 max-h-[85vh] max-w-xl overflow-hidden rounded-[24px] border border-white/10 shadow-[0_0_80px_rgba(16,185,129,0.12)] sm:max-w-2xl sm:rounded-[28px]"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          className="absolute -inset-[1px] z-0 rounded-[28px] bg-[conic-gradient(from_0deg,rgba(16,185,129,0.4),rgba(56,189,248,0.2),transparent,rgba(16,185,129,0.4))]"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />

        <div className="relative z-10 overflow-hidden rounded-[27px] bg-[#0a0a0a]">
          <img
            src={rodrigo.photo}
            alt={rodrigo.name}
            className="h-auto max-h-[65vh] w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent px-5 pb-5 pt-16 sm:px-6 sm:pb-6 sm:pt-20">
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-emerald-400/70">Rodrigo Moura · Vitória/ES · Brasil</p>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{rodrigo.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-emerald-200/70 sm:text-sm">{rodrigo.role}</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="absolute bottom-4 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 sm:bottom-8"
      >
        esc ou clique para fechar
      </motion.p>
    </motion.div>
  )
}

export function Team() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <AnimatePresence>
        {open && <PhotoLightbox onClose={() => setOpen(false)} />}
      </AnimatePresence>

      <Reveal className="rounded-[32px] border border-white/8 bg-white/[0.03] p-6 sm:p-8" id="sobre">
        <SectionTag>Sobre</SectionTag>
        <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
          Eng. de Software com 10+ anos de serviço público.
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'tween', duration: 0.5 }}
            className="group relative overflow-hidden rounded-[24px] border border-white/8 bg-white/[0.04]"
          >
            <div
              className="relative h-64 w-full cursor-pointer overflow-hidden sm:h-80"
              onClick={() => setOpen(true)}
            >
              <img
                src={rodrigo.photo}
                alt={rodrigo.name}
                className="h-full w-full object-cover object-top grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-[0.3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 via-55% to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_40%,rgba(10,10,10,0.4)_100%)]" />
              <div className="absolute inset-0 bg-emerald-500/[0.04] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            </div>

            <div className="relative z-10 -mt-16 px-6 pb-6">
              <h3 className="text-xl font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-2xl">
                {rodrigo.name}
              </h3>
              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-emerald-200/80">
                {rodrigo.role}
              </p>
            </div>
          </motion.article>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'tween', duration: 0.5, delay: 0.08 }}
            className="flex flex-col gap-5"
          >
            <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-6">
              <p className="text-sm leading-8 text-slate-300 sm:text-base">
                {rodrigo.bio}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[20px] border border-white/8 bg-white/[0.04] p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">localização</p>
                <p className="mt-3 font-mono text-base text-white">Vitória/ES · Brasil 🇧🇷</p>
              </div>
              <div className="rounded-[20px] border border-white/8 bg-white/[0.04] p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">foco</p>
                <p className="mt-3 font-mono text-base text-emerald-100">GovTech BR</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                className="shiny-button"
                href="https://github.com/Rodrigorm33"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-5 py-3 text-sm font-medium text-sky-100 transition-colors hover:border-sky-400/40"
                href="https://www.linkedin.com/in/rodrigo-moura-38059a237/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200"
                href="mailto:rodrigorm.moura@gmail.com"
              >
                <Mail className="h-4 w-4" />
                Contato
              </a>
            </div>
          </motion.div>
        </div>
      </Reveal>
    </>
  )
}
