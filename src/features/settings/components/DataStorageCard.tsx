import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'

export function DataStorageCard() {
  const isElectron = typeof window !== 'undefined' && Boolean(window.sentenceApi)

  return (
    <SurfaceCard className="settings-card">
      <div className="settings-card__head">
        <div>
          <SectionLabel>Storage</SectionLabel>
          <h2 className="settings-card__title">Local Database &amp; Reset</h2>
        </div>
        <Pill tone="saved">{isElectron ? 'Electron Local JSON' : 'Browser Preview'}</Pill>
      </div>

      <div className="settings-rows">
        <div className="settings-row">
          <div className="settings-row__info">
            <span className="settings-row__label">Sentence &amp; article archive</span>
            <span className="settings-row__desc">
              Stored locally on your device inside Electron&apos;s userData folder.
            </span>
          </div>
          <span className="settings-code-badge">speachyy-db.json</span>
        </div>

        <div className="settings-row">
          <div className="settings-row__info">
            <span className="settings-row__label">Reset database from CLI</span>
            <span className="settings-row__desc">
              Clear saved weeks and test entries anytime from the project terminal.
            </span>
          </div>
          <span className="settings-code-badge">npm run db:reset</span>
        </div>
      </div>
    </SurfaceCard>
  )
}
