import { Hero } from './components/Hero'
import { Problem } from './components/Problem'
import { Pipeline } from './components/Pipeline'
import { OrbitingTech } from './components/OrbitingTech'
import { SalvaPasso } from './components/SalvaPasso'
import { Stats } from './components/Stats'
import { Team } from './components/Team'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#030303] text-white">
      <div className="mx-auto flex min-h-screen w-[min(1180px,calc(100%-24px))] flex-col gap-6 py-6 sm:w-[min(1180px,calc(100%-32px))]">
        <Hero />
        <Problem />
        <Pipeline />
        <OrbitingTech />
        <SalvaPasso />
        <Stats />
        <Team />
        <Footer />
      </div>
    </div>
  )
}
