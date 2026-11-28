import { Header } from './components/Header.tsx'
import { StatsBar } from './components/stats/StatsBar.tsx'
import { Tabs } from './components/Tabs.tsx'
import { PlanView } from './components/plan/PlanView.tsx'
import { BuffsSection } from './components/buffs/BuffsSection.tsx'
import { RulesSection } from './components/buffs/RulesSection.tsx'
import { Footer } from './components/Footer.tsx'
import { useApplyTheme } from './hooks/useApplyTheme.ts'
import { useAtomValue } from 'jotai'
import { tabAtom } from './atoms/ui.ts'

export default function App() {
  useApplyTheme()
  const tab = useAtomValue(tabAtom)

  return (
    <>
      <Header />
      <div className="app">
        <StatsBar />
        <Tabs />
        <main>
          {tab === 'plan' ? (
            <PlanView />
          ) : (
            <>
              <BuffsSection />
              <RulesSection />
            </>
          )}
        </main>
        <Footer />
      </div>
    </>
  )
}
