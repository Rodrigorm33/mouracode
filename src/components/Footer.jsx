import { Reveal } from './ui/Reveal'
import { Github, Linkedin } from 'lucide-react'

function BrazilMark() {
  return (
    <div className="relative h-5 w-7 overflow-hidden rounded-sm border border-white/10 bg-[#0b5c2b] shadow-[0_0_18px_rgba(16,185,129,0.12)]">
      <div className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#f4c430]" />
      <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#133c8b]" />
    </div>
  )
}

export function Footer() {
  return (
    <Reveal className="rounded-[24px] border border-white/8 bg-white/[0.02] px-6 py-7 sm:px-8 sm:py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <BrazilMark />
          <p className="font-mono text-sm text-slate-500">
            Rodrigo Moura · Vitória/ES · Brasil · Backend Python · GovTech BR
          </p>
        </div>
        <p className="font-mono text-sm text-slate-500">
          © 2025 mouracode.multasgo.com.br
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href="https://github.com/Rodrigorm33"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 font-mono text-sm text-slate-300 transition-colors hover:border-emerald-400/20 hover:text-emerald-200"
        >
          <Github className="h-3.5 w-3.5" />
          github.com/Rodrigorm33
        </a>
        <a
          href="https://www.linkedin.com/in/rodrigo-moura-38059a237/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 font-mono text-sm text-slate-300 transition-colors hover:border-sky-400/20 hover:text-sky-200"
        >
          <Linkedin className="h-3.5 w-3.5" />
          LinkedIn
        </a>
        <a
          href="https://github.com/Rodrigorm33/MultasGO"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/12 bg-emerald-400/6 px-3.5 py-2 font-mono text-sm text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.08)]"
        >
          MultasGO
        </a>
      </div>

      <p className="mt-5 max-w-4xl font-mono text-sm leading-7 text-slate-500">
        Engenheiro de Software · Backend Python · Pipelines de dados · GovTech BR.
        Servidor Público de Carreira, Vitória/ES · Brasil.
      </p>
    </Reveal>
  )
}
