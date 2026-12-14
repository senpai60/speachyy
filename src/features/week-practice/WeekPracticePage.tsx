import { DailySentenceList } from './components/DailySentenceList'
import { PracticeFocusCard } from './components/PracticeFocusCard'
import { SentenceComposer } from './components/SentenceComposer'
import { WeekHeader } from './components/WeekHeader'
import './weekPractice.css'

export function WeekPracticePage() {
  return (
    <section className="week-page" aria-label="Week Practice">
      <WeekHeader />

      <div className="week-top-grid">
        <SentenceComposer />
        <PracticeFocusCard />
      </div>

      <DailySentenceList />
    </section>
  )
}
