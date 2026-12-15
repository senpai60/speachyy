import { Pill } from '../../shared/components/Pill'
import { SectionLabel } from '../../shared/components/SectionLabel'
import { DataStorageCard } from './components/DataStorageCard'
import { GeminiApiCard } from './components/GeminiApiCard'
import { PracticePreferencesCard } from './components/PracticePreferencesCard'
import { ReadingAppearanceCard } from './components/ReadingAppearanceCard'
import './settings.css'

export function SettingsPage() {
  return (
    <section className="settings-page" aria-label="Settings">
      <header className="settings-header">
        <div>
          <div className="settings-header__eyebrow">
            <SectionLabel>Studio Preferences</SectionLabel>
            <Pill>Speachyy</Pill>
          </div>
          <h1 className="settings-header__title">Settings</h1>
          <p className="settings-header__subtitle">
            Configure weekly practice rhythm, Gemini AI access, reading comfort, and local storage
          </p>
        </div>
      </header>

      <div className="settings-grid">
        <GeminiApiCard />
        <PracticePreferencesCard />
        <ReadingAppearanceCard />
        <DataStorageCard />
      </div>
    </section>
  )
}
