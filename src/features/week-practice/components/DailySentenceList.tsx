import { SparkArrowIcon } from '../../../shared/components/Icons'
import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'
import { WEEK_DAYS } from '../data/mockWeekData'

interface DailySentenceListProps {
  slots: WeekSentenceSlot[]
  selectedSlot: number
  isLoading: boolean
  onSelectSlot: (slot: number) => void
  onToggleDay: (sentenceId: string, dayIndex: number) => void
}

export function DailySentenceList({
  slots,
  selectedSlot,
  isLoading,
  onSelectSlot,
  onToggleDay,
}: DailySentenceListProps) {
  return (
    <SurfaceCard className="sentence-list-card">
      <div className="sentence-list__header">
        <div>
          <SectionLabel>Practice Queue</SectionLabel>
          <h2 className="sentence-list__title">Weekly 15-Sentence Sheet</h2>
        </div>
        <Pill>{isLoading ? 'Loading...' : 'Mon – Sun cadence'}</Pill>
      </div>

      <div className="sentence-list__rows">
        {slots.map((item) => {
          const isEmpty = item.text === null
          const isSelected = !isEmpty && item.slot === selectedSlot
          const slotNumber = String(item.slot).padStart(2, '0')

          return (
            <div
              key={item.slot}
              onClick={() => {
                if (!isEmpty) {
                  onSelectSlot(item.slot)
                }
              }}
              className={`sentence-row ${isEmpty ? 'sentence-row--empty' : 'sentence-row--interactive'} ${
                isSelected ? 'sentence-row--selected' : ''
              }`.trim()}
            >
              <span className="sentence-row__index">{slotNumber}</span>

              <div className="sentence-row__body">
                {isEmpty ? (
                  <span className="sentence-row__placeholder">
                    Empty sentence slot — reserved for week practice
                  </span>
                ) : (
                  <>
                    <span className="sentence-row__text">{item.text}</span>
                    {(item.contextTag || item.linkedArticleTitle) && (
                      <div className="sentence-row__meta">
                        {item.contextTag && <Pill>{item.contextTag}</Pill>}
                        {item.linkedArticleTitle && (
                          <span className="sentence-row__article-link">
                            <SparkArrowIcon size={12} />
                            {item.linkedArticleTitle}
                          </span>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="sentence-row__right">
                <div className="daily-dots" aria-label="7-day practice dots">
                  {item.dailyDots.map((done, idx) =>
                    isEmpty || !item.id ? (
                      <span
                        key={idx}
                        className={`daily-dots__item ${done ? 'daily-dots__item--done' : ''}`}
                      />
                    ) : (
                      <button
                        key={idx}
                        type="button"
                        title={`Toggle ${WEEK_DAYS[idx] ?? `Day ${idx + 1}`}`}
                        aria-label={`Toggle day ${idx + 1}`}
                        onClick={(event) => {
                          event.stopPropagation()
                          if (item.id) {
                            onToggleDay(item.id, idx)
                          }
                        }}
                        className={`daily-dots__btn daily-dots__item ${
                          done ? 'daily-dots__item--done' : ''
                        }`}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </SurfaceCard>
  )
}
