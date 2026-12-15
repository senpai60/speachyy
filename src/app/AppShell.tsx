import type { ReactNode } from 'react'
import {
  ArticleBookIcon,
  CalendarWeekIcon,
  SettingsIcon,
} from '../shared/components/Icons'
import { SectionLabel } from '../shared/components/SectionLabel'
import { FEATURE_NAV_ITEMS, type FeatureTab } from './navigation'
import './AppShell.css'

interface AppShellProps {
  activeTab: FeatureTab
  onSelectTab: (tab: FeatureTab) => void
  children: ReactNode
}

function renderFeatureIcon(id: FeatureTab) {
  if (id === 'week-practice') {
    return <CalendarWeekIcon size={16} />
  }
  if (id === 'articles') {
    return <ArticleBookIcon size={16} />
  }
  return <SettingsIcon size={16} />
}

export function AppShell({ activeTab, onSelectTab, children }: AppShellProps) {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div>
          <div className="app-brand">
            <div className="app-brand__mark">S</div>
            <div className="app-brand__text">
              <span className="app-brand__name">Speachyy</span>
              <span className="app-brand__sub">English studio</span>
            </div>
          </div>

          <nav className="app-nav" aria-label="Features">
            <div className="app-nav__group-label">
              <SectionLabel>Features</SectionLabel>
            </div>
            {FEATURE_NAV_ITEMS.map((item) => {
              const isActive = item.id === activeTab
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`app-nav__item ${isActive ? 'app-nav__item--active' : ''}`}
                >
                  <span className="app-nav__icon">{renderFeatureIcon(item.id)}</span>
                  <span className="app-nav__meta">
                    <span className="app-nav__title">{item.label}</span>
                    <span className="app-nav__hint">{item.hint}</span>
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="app-sidebar__footer">
          <div className="app-sidebar__footer-title">Daily Rhythm</div>
          <div className="app-sidebar__footer-desc">
            15 sentences a week, read and spoken every day.
          </div>
        </div>
      </aside>

      <main className="app-main">
        <div className="app-main__inner">{children}</div>
      </main>
    </div>
  )
}
