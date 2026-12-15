import { useState } from 'react'
import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'

const ACCENT_OPTIONS = ['en-US', 'en-GB'] as const
const SPEED_OPTIONS = ['0.85x', '1.0x', '1.15x'] as const
const START_DAY_OPTIONS = ['Monday', 'Sunday'] as const

export function PracticePreferencesCard() {
  const [accent, setAccent] = useState<(typeof ACCENT_OPTIONS)[number]>('en-US')
  const [speed, setSpeed] = useState<(typeof SPEED_OPTIONS)[number]>('1.0x')
  const [weekStart, setWeekStart] = useState<(typeof START_DAY_OPTIONS)[number]>('Monday')

  return (
    <SurfaceCard className="settings-card">
      <div className="settings-card__head">
        <div>
          <SectionLabel>Practice</SectionLabel>
          <h2 className="settings-card__title">Weekly Schedule &amp; Speech</h2>
        </div>
        <Pill tone="accent">15 / week</Pill>
      </div>

      <div className="settings-rows">
        <div className="settings-row">
          <div className="settings-row__info">
            <span className="settings-row__label">Week starts on</span>
            <span className="settings-row__desc">
              Determines when a new 15-sentence practice week begins.
            </span>
          </div>
          <div className="segmented-control" role="group" aria-label="Week start day">
            {START_DAY_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setWeekStart(option)}
                className={`segmented-control__item ${
                  weekStart === option ? 'segmented-control__item--active' : ''
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-row">
          <div className="settings-row__info">
            <span className="settings-row__label">Spoken accent</span>
            <span className="settings-row__desc">
              Preferred voice pronunciation used by the Listen control.
            </span>
          </div>
          <div className="segmented-control" role="group" aria-label="Spoken accent">
            {ACCENT_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setAccent(option)}
                className={`segmented-control__item ${
                  accent === option ? 'segmented-control__item--active' : ''
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-row">
          <div className="settings-row__info">
            <span className="settings-row__label">Playback speed</span>
            <span className="settings-row__desc">
              Adjust speaking pace while shadowing sentences.
            </span>
          </div>
          <div className="segmented-control" role="group" aria-label="Playback speed">
            {SPEED_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSpeed(option)}
                className={`segmented-control__item ${
                  speed === option ? 'segmented-control__item--active' : ''
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </SurfaceCard>
  )
}
