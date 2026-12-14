import { SparkArrowIcon } from '../../../shared/components/Icons'
import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'
import { MOCK_SENTENCE_SLOTS } from '../data/mockWeekData'

export function DailySentenceList() {
  return (
    <SurfaceCard className="sentence-list-card">
      <div className="sentence-list__header">
        <div>
          <SectionLabel>Practice Queue</SectionLabel>
          <h2 className="sentence-list__title">Weekly 15-Sentence Sheet</h2>
        </div>
        <Pill>Mon – Sun cadence</Pill>
      </div>

      <div className="sentence-list__rows">
        {MOCK_SENTENCE_SLOTS.map((item) => {
          const isEmpty = item.text === null
          const slotNumber = String(item.slot).padStart(2, '0')

          return (
            <div
              key={item.slot}
              className={`sentence-row ${isEmpty ? 'sentence-row--empty' : ''}`}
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
                    <div className="sentence-row__meta">
                      {item.contextTag && <Pill>{item.contextTag}</Pill>}
                      {item.linkedArticleTitle && (
                        <span className="sentence-row__article-link">
                          <SparkArrowIcon size={12} />
                          {item.linkedArticleTitle}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="sentence-row__right">
                <div className="daily-dots" aria-label="7-day practice dots">
                  {item.dailyDots.map((done, idx) => (
                    <span
                      key={idx}
                      className={`daily-dots__item ${done ? 'daily-dots__item--done' : ''}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </SurfaceCard>
  )
}
