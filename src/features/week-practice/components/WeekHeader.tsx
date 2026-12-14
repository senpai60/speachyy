import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { WEEK_DAYS } from '../data/mockWeekData'

interface WeekHeaderProps {
  weekDate?: string
  filledCount: number
  targetCount: number
  todayIndex: number
}

function formatWeekRange(weekDate?: string): string {
  const start = weekDate ? new Date(weekDate) : new Date()
  if (Number.isNaN(start.getTime())) {
    return 'Current Week'
  }
  const end = new Date(start)
  end.setDate(start.getDate() + 6)

  const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })
  return `${fmt.format(start)} – ${fmt.format(end)}`
}

export function WeekHeader({
  weekDate,
  filledCount,
  targetCount,
  todayIndex,
}: WeekHeaderProps) {
  const progressPercent = Math.min(
    100,
    Math.round((filledCount / Math.max(1, targetCount)) * 100)
  )

  return (
    <header className="week-header">
      <div>
        <div className="week-header__eyebrow">
          <SectionLabel>Current Week</SectionLabel>
          <Pill tone="accent">Daily Practice</Pill>
        </div>
        <h1 className="week-header__title">15 Weekly Sentences</h1>
        <p className="week-header__subtitle">
          {formatWeekRange(weekDate)} · Insert 15 sentences and practice them daily
        </p>
      </div>

      <div className="week-header__right">
        <div className="week-cadence" aria-label="Weekly cadence">
          {WEEK_DAYS.map((day, index) => (
            <span
              key={`${day}-${index}`}
              className={`week-cadence__day ${
                index === todayIndex ? 'week-cadence__day--today' : ''
              }`}
            >
              {day}
            </span>
          ))}
        </div>

        <div className="week-quota">
          <span className="week-quota__label">
            {filledCount} / {targetCount} sentences
          </span>
          <div className="week-quota__bar">
            <div className="week-quota__fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>
    </header>
  )
}
