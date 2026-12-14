import { useState } from 'react'
import { AppShell } from './app/AppShell'
import type { FeatureTab } from './app/navigation'
import { ArticlesPage } from './features/articles'
import { WeekPracticePage } from './features/week-practice'

function App() {
  const [activeTab, setActiveTab] = useState<FeatureTab>('week-practice')

  return (
    <AppShell activeTab={activeTab} onSelectTab={setActiveTab}>
      {activeTab === 'week-practice' ? <WeekPracticePage /> : <ArticlesPage />}
    </AppShell>
  )
}

export default App
