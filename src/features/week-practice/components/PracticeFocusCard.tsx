import { VolumeIcon } from '../../../shared/components/Icons'
import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'

export function PracticeFocusCard() {
  return (
    <SurfaceCard elevated className="practice-card">
      <div className="practice-card__header">
        <SectionLabel>Today&apos;s Focus</SectionLabel>
        <Pill tone="saved">Sentence #01</Pill>
      </div>

      <p className="practice-card__quote">
        &ldquo;I try to articulate my thoughts clearly before jumping into conclusions.&rdquo;
      </p>

      <div className="practice-card__footer">
        <span className="composer-actions__hint">Daily repetition slot</span>
        <div className="practice-card__controls">
          <button type="button" className="btn-ghost">
            <VolumeIcon size={14} />
            Listen
          </button>
          <button type="button" className="btn-primary-soft">
            Mark Today
          </button>
        </div>
      </div>
    </SurfaceCard>
  )
}
