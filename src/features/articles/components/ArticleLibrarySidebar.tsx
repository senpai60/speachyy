import { BookmarkIcon } from '../../../shared/components/Icons'
import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'
import type { RelatedArticle } from '../data/mockArticlesData'

interface ArticleLibrarySidebarProps {
  articles: RelatedArticle[]
  selectedId: string
  onSelect: (id: string) => void
}

export function ArticleLibrarySidebar({
  articles,
  selectedId,
  onSelect,
}: ArticleLibrarySidebarProps) {
  return (
    <SurfaceCard className="article-list-panel">
      <div className="article-list-panel__top">
        <SectionLabel>Linked Reading</SectionLabel>
        <Pill>{articles.length} articles</Pill>
      </div>

      <div className="article-list">
        {articles.map((article) => {
          const isActive = article.id === selectedId
          return (
            <button
              key={article.id}
              type="button"
              onClick={() => onSelect(article.id)}
              className={`article-card ${isActive ? 'article-card--active' : ''}`}
            >
              <div className="article-card__top">
                <Pill tone="accent">Sentence #{article.linkedSentenceNumber}</Pill>
                <span
                  className={
                    article.isSavedPermanently ? 'saved-icon-active' : 'saved-icon-muted'
                  }
                  aria-label={article.isSavedPermanently ? 'Saved permanently' : 'Not saved'}
                >
                  <BookmarkIcon size={14} filled={article.isSavedPermanently} />
                </span>
              </div>

              <h3 className="article-card__title">{article.title}</h3>

              <div className="article-card__meta">
                <span>{article.source}</span>
                <span>{article.readTime}</span>
              </div>
            </button>
          )
        })}
      </div>
    </SurfaceCard>
  )
}
