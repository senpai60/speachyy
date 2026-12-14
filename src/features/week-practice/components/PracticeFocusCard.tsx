import { VolumeIcon } from '../../../shared/components/Icons'
import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'

interface PracticeFocusCardProps {
  slot: WeekSentenceSlot | null
  todayIndex: number
  hasPrev: boolean
  hasNext: boolean
  onPrev: () => void
  onNext: () => void
  onToggleToday: (sentenceId: string, dayIndex: number) => void
}

export function PracticeFocusCard({
  slot,
  todayIndex,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onToggleToday,
}: PracticeFocusCardProps) {
  const isMarkedToday = Boolean(slot?.dailyDots[todayIndex])

  const handleListen = () => {
    if (!slot?.text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(slot.text)
    utterance.lang = 'en-US'
    window.speechSynthesis.speak(utterance)
  }

  if (!slot || !slot.text) {
    return (
      <SurfaceCard elevated className="practice-card">
        <div className="practice-card__header">
          <SectionLabel>Today&apos;s Focus</SectionLabel>
          <Pill>No sentences yet</Pill>
        </div>

        <p className="practice-card__empty">
          Insert your first sentence on the left to start daily practice.
        </p>

        <div className="practice-card__footer">
          <span className="composer-actions__hint">Daily repetition slot</span>
        </div>
      </SurfaceCard>
    )
  }

  const slotLabel = `Sentence #${String(slot.slot).padStart(2, '0')}`

  return (
    <SurfaceCard elevated className="practice-card">
      <div className="practice-card__header">
        <SectionLabel>Today&apos;s Focus</SectionLabel>
        <div className="practice-card__nav">
          <button
            type="button"
            className="btn-step"
            disabled={!hasPrev}
            onClick={onPrev}
            aria-label="Previous sentence"
          >
            ←
          </button>
          <Pill tone="saved">{slotLabel}</Pill>
          <button
            type="button"
            className="btn-step"
            disabled={!hasNext}
            onClick={onNext}
            aria-label="Next sentence"
          >
            →
          </button>
        </div>
      </div>

      <p className="practice-card__quote">&ldquo;{slot.text}&rdquo;</p>

      <div className="practice-card__footer">
        <span className="composer-actions__hint">Daily repetition slot</span>
        <div className="practice-card__controls">
          <button type="button" className="btn-ghost" onClick={handleListen}>
            <VolumeIcon size={14} />
            Listen
          </button>
          <button
            type="button"
            className={isMarkedToday ? 'btn-saved-soft' : 'btn-primary-soft'}
            disabled={!slot.id}
            onClick={() => {
              if (slot.id) {
                onToggleToday(slot.id, todayIndex)
              }
            }}
          >
            {isMarkedToday ? 'Marked Today' : 'Mark Today'}
          </button>
        </div>
      </div>
    </SurfaceCard>
  )
}
