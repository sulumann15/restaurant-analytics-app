import { Navbar } from './Navbar'
import { Hero } from './Hero'
import { BackgroundDecor } from './BackgroundDecor'
import { Dashboard } from '../dashboard/Dashboard'

export function AppShell() {
  return (
    <div className="min-h-screen">
      <BackgroundDecor />
      <Navbar />
      <main>
        <Hero />
        <Dashboard />
      </main>
    </div>
  )
}
