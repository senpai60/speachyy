import { useState } from 'react'
import { Pill } from '../../shared/components/Pill'
import { SectionLabel } from '../../shared/components/SectionLabel'
import { ArticleLibrarySidebar } from './components/ArticleLibrarySidebar'
import { ArticleReader } from './components/ArticleReader'
import { MOCK_ARTICLES } from './data/mockArticlesData'
import './articles.css'

export function ArticlesPage() {
  const [selectedId, setSelectedId] = useState(MOCK_ARTICLES[0].id)
  const selectedArticle =
    MOCK_ARTICLES.find((article) => article.id === selectedId) ?? MOCK_ARTICLES[0]

  return (
    <section className="articles-page" aria-label="Related and Saved Articles">
      <header className="articles-header">
        <div>
          <div className="articles-header__eyebrow">
            <SectionLabel>Reading Library</SectionLabel>
            <Pill tone="saved">Permanent Archive</Pill>
          </div>
          <h1 className="articles-header__title">Sentence-Related Articles</h1>
          <p className="articles-header__subtitle">
            Read articles connected to your weekly sentences and save favorites permanently
          </p>
        </div>

        <div className="articles-filter-group" aria-label="Article filter preview">
          <button type="button" className="articles-filter-tab articles-filter-tab--active">
            Related to Week
          </button>
          <button type="button" className="articles-filter-tab">
            Saved Permanently
          </button>
        </div>
      </header>

      <div className="articles-workspace">
        <ArticleLibrarySidebar
          articles={MOCK_ARTICLES}
          selectedId={selectedArticle.id}
          onSelect={setSelectedId}
        />
        <ArticleReader article={selectedArticle} />
      </div>
    </section>
  )
}
