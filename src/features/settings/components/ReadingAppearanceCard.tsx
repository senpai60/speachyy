import { useState } from 'react'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'

const READING_SIZES = ['Compact', 'Comfortable', 'Large'] as const

export function ReadingAppearanceCard() {
  const [spotlightDimming, setSpotlightDimming] = useState(true)
  const [defaultFocusOnly, setDefaultFocusOnly] = useState(false)
  const [readingSize, setReadingSize] =
    useState<(typeof READING_SIZES)[number]>('Comfortable')

  return (
    <SurfaceCard className="settings-card">
      <div className="settings-card__head">
        <div>
          <SectionLabel>Reading &amp; Focus</SectionLabel>
          <h2 className="settings-card__title">Typography &amp; Visual Calm</h2>
        </div>
      </div>

      <div className="settings-rows">
        <div className="settings-row">
          <div className="settings-row__info">
            <span className="settings-row__label">Spotlight dimming</span>
            <span className="settings-row__desc">
              Quietly dim neighboring sentences so your eyes stay on the active one.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={spotlightDimming}
            aria-label="Toggle spotlight dimming"
            onClick={() => setSpotlightDimming((prev) => !prev)}
            className={`ui-switch ${spotlightDimming ? 'ui-switch--on' : ''}`}
          >
            <span className="ui-switch__thumb" />
          </button>
        </div>

        <div className="settings-row">
          <div className="settings-row__info">
            <span className="settings-row__label">Start in Focus Current mode</span>
            <span className="settings-row__desc">
              Show only the selected sentence in the practice queue by default.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={defaultFocusOnly}
            aria-label="Toggle focus only default"
            onClick={() => setDefaultFocusOnly((prev) => !prev)}
            className={`ui-switch ${defaultFocusOnly ? 'ui-switch--on' : ''}`}
          >
            <span className="ui-switch__thumb" />
          </button>
        </div>

        <div className="settings-row">
          <div className="settings-row__info">
            <span className="settings-row__label">Article reading size</span>
            <span className="settings-row__desc">
              Body text scale inside the distraction-free article reader.
            </span>
          </div>
          <div className="segmented-control" role="group" aria-label="Article reading size">
            {READING_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setReadingSize(size)}
                className={`segmented-control__item ${
                  readingSize === size ? 'segmented-control__item--active' : ''
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>
    </SurfaceCard>
  )
}
