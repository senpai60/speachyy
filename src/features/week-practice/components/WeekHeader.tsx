import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { MOCK_WEEK_META, WEEK_DAYS } from '../data/mockWeekData'

export function WeekHeader() {
  const progressPercent = Math.round(
    (MOCK_WEEK_META.filledCount / MOCK_WEEK_META.targetCount) * 100
  )

  return (
    <header className="week-header">
      <div>
        <div className="week-header__eyebrow">
          <SectionLabel>{MOCK_WEEK_META.weekLabel}</SectionLabel>
          <Pill tone="accent">Daily Practice</Pill>
        </div>
        <h1 className="week-header__title">15 Weekly Sentences</h1>
        <p className="week-header__subtitle">
          {MOCK_WEEK_META.dateRange} · Insert 15 sentences and practice them daily
        </p>
      </div>

      <div className="week-header__right">
        <div className="week-cadence" aria-label="Weekly cadence">
          {WEEK_DAYS.map((day, index) => (
            <span
              key={`${day}-${index}`}
              className={`week-cadence__day ${
                index === MOCK_WEEK_META.todayIndex ? 'week-cadence__day--today' : ''
              }`}
            >
              {day}
            </span>
          ))}
        </div>

        <div className="week-quota">
          <span className="week-quota__label">
            {MOCK_WEEK_META.filledCount} / {MOCK_WEEK_META.targetCount} sentences
          </span>
          <div className="week-quota__bar">
            <div className="week-quota__fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>
    </header>
  )
}
