# mouracode

Site pessoal de [Rodrigo Moura](https://github.com/Rodrigorm33) — Engenheiro de Software · Backend Python · GovTech BR.

🌐 **Live:** [mouracode.multasgo.com.br](https://mouracode.multasgo.com.br)

## Stack

- [Vite](https://vitejs.dev/) + [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) — animações
- [Lucide React](https://lucide.dev/) — ícones

Mobile-first, sem WebGL, com OpenGraph e JSON-LD structured data.

## Rodar local

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # gera dist/
npm run preview  # serve dist/ local
```

## Estrutura

```
src/
├── App.jsx
├── main.jsx
├── styles.css
├── data.js                     # métricas verificáveis (única fonte de verdade)
└── components/
    ├── Hero.jsx                # nome + bandeira + CTAs
    ├── Problem.jsx             # posicionamento (GovTech BR)
    ├── Pipeline.jsx            # projetos timeline
    ├── OrbitingTech.jsx        # stack visual
    ├── SalvaPasso.jsx          # showcase MultasGO
    ├── Stats.jsx               # números verificáveis
    ├── Team.jsx                # sobre + foto + LinkedIn/GitHub/email
    ├── Footer.jsx
    └── ui/
        ├── Reveal.jsx
        └── SectionTag.jsx
```

## Métricas no site

Todas as métricas exibidas (`+313 linhas`, `4 PRs merged`, `10+ anos`) são verificáveis via API pública do GitHub. Nenhum número é especulativo.

---

Construído por [Rodrigo Moura](https://github.com/Rodrigorm33) · Vitória/ES · Brasil
