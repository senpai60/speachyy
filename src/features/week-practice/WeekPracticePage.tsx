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

  const filledSlots = slots.filter((slot) => slot.text !== null)
  const activeIdx = activeSlot
    ? filledSlots.findIndex((slot) => slot.slot === activeSlot.slot)
    : -1
  const hasPrev = activeIdx > 0
  const hasNext = activeIdx >= 0 && activeIdx < filledSlots.length - 1

  const handlePrev = () => {
    if (hasPrev) {
      setSelectedSlot(filledSlots[activeIdx - 1].slot)
    }
  }

  const handleNext = () => {
    if (hasNext) {
      setSelectedSlot(filledSlots[activeIdx + 1].slot)
    }
  }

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
          hasPrev={hasPrev}
          hasNext={hasNext}
          onPrev={handlePrev}
          onNext={handleNext}
          onToggleToday={toggleDay}
        />
      </div>

      <DailySentenceList
        slots={slots}
        selectedSlot={activeSlot?.slot ?? selectedSlot}
        isLoading={isLoading}
        onSelectSlot={setSelectedSlot}
        onToggleDay={toggleDay}
      />
    </section>
  )
}
