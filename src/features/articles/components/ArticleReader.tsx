import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'
import type { RelatedArticle } from '../data/mockArticlesData'
import { SavedBadge } from './SavedBadge'

interface ArticleReaderProps {
  article: RelatedArticle
}

export function ArticleReader({ article }: ArticleReaderProps) {
  return (
    <SurfaceCard elevated className="reader-card">
      <div className="reader-card__topbar">
        <div className="reader-card__meta">
          <Pill>{article.source}</Pill>
          <span>{article.readTime}</span>
        </div>

        <SavedBadge saved={article.isSavedPermanently} />
      </div>

      <div className="reader-linked-callout">
        <SectionLabel>Related to Sentence #{article.linkedSentenceNumber}</SectionLabel>
        <p className="reader-linked-callout__sentence">
          &ldquo;{article.linkedSentenceText}&rdquo;
        </p>
      </div>

      <article className="reader-article-body">
        <h2 className="reader-article-title">{article.title}</h2>
        <div className="reader-article-paragraphs">
          {article.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </SurfaceCard>
  )
}
