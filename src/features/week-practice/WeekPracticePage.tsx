import { DailySentenceList } from './components/DailySentenceList'
import { PracticeFocusCard } from './components/PracticeFocusCard'
import { SentenceComposer } from './components/SentenceComposer'
import { WeekHeader } from './components/WeekHeader'
import { useWeekPractice } from './hooks/useWeekPractice'
import './weekPractice.css'

export function WeekPracticePage() {
  const {
    week,
    slots,
    filledCount,
    targetCount,
    todayIndex,
    selectedSlot,
    setSelectedSlot,
    activeSlot,
    isLoading,
    isSaving,
    error,
    clearError,
    addSentence,
    addBulk,
    toggleDay,
  } = useWeekPractice()

  return (
    <section className="week-page" aria-label="Week Practice">
      <WeekHeader
        weekDate={week?.date}
        filledCount={filledCount}
        targetCount={targetCount}
        todayIndex={todayIndex}
      />

      <div className="week-top-grid">
        <SentenceComposer
          filledCount={filledCount}
          targetCount={targetCount}
          isSaving={isSaving}
          error={error}
          onClearError={clearError}
          onAddSentence={addSentence}
          onAddBulk={addBulk}
        />
        <PracticeFocusCard
          slot={activeSlot}
          todayIndex={todayIndex}
          onToggleToday={toggleDay}
        />
      </div>

      <DailySentenceList
        slots={slots}
        selectedSlot={selectedSlot}
        isLoading={isLoading}
        onSelectSlot={setSelectedSlot}
        onToggleDay={toggleDay}
      />
    </section>
  )
}
