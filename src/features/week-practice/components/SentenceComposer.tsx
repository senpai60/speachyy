import { PlusIcon } from '../../../shared/components/Icons'
import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'

export function SentenceComposer() {
  return (
    <SurfaceCard className="composer-card">
      <div className="composer-card__top">
        <div>
          <SectionLabel>Insert Sentences</SectionLabel>
          <h2 className="composer-card__title">Add to this week&apos;s 15-sentence set</h2>
        </div>
        <Pill>Slot 07 / 15</Pill>
      </div>

      <textarea
        className="composer-input"
        readOnly
        placeholder="Type an English sentence to practice this week, or paste up to 15 sentences..."
      />

      <div className="composer-actions">
        <span className="composer-actions__hint">Target: 15 sentences per week</span>
        <div className="composer-actions__buttons">
          <button type="button" className="btn-ghost">
            Batch 15
          </button>
          <button type="button" className="btn-primary-soft">
            <PlusIcon size={14} />
            Insert Sentence
          </button>
        </div>
      </div>
    </SurfaceCard>
  )
}
