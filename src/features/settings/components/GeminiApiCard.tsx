import { useState } from 'react'
import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'
import { useGeminiKey } from '../hooks/useGeminiKey'

export function GeminiApiCard() {
  const {
    hasKey,
    isLoading,
    isSaving,
    feedback,
    error,
    saveKey,
    removeKey,
    clearMessages,
  } = useGeminiKey()

  const [apiKeyInput, setApiKeyInput] = useState('')
  const [showKey, setShowKey] = useState(false)

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault()
    if (isSaving || !apiKeyInput.trim()) return

    const ok = await saveKey(apiKeyInput)
    if (ok) {
      setApiKeyInput('')
      setShowKey(false)
    }
  }

  const handleRemove = async () => {
    if (isSaving || !hasKey) return
    await removeKey()
  }

  const statusPill = isLoading ? (
    <Pill>Checking...</Pill>
  ) : hasKey ? (
    <Pill tone="saved">Connected</Pill>
  ) : (
    <Pill>Not Configured</Pill>
  )

  return (
    <SurfaceCard className="settings-card">
      <div className="settings-card__head">
        <div>
          <SectionLabel>AI Integration</SectionLabel>
          <h2 className="settings-card__title">Gemini API Key</h2>
        </div>
        {statusPill}
      </div>

      <div className="settings-rows">
        <div className="settings-row settings-row--stack">
          <div className="settings-row__info">
            <span className="settings-row__label">
              {hasKey ? 'Replace or remove saved key' : 'Connect your Gemini API key'}
            </span>
            <span className="settings-row__desc">
              Stored locally in speachyy-db.json to generate articles related to your weekly sentences.
            </span>
          </div>

          <form className="gemini-form" onSubmit={(e) => void handleSave(e)}>
            <div className="gemini-input-wrap">
              <input
                type={showKey ? 'text' : 'password'}
                className="gemini-input"
                value={apiKeyInput}
                disabled={isLoading || isSaving}
                onChange={(event) => {
                  setApiKeyInput(event.target.value)
                  if (feedback || error) clearMessages()
                }}
                placeholder={
                  hasKey
                    ? 'Enter a new key to replace the saved one...'
                    : 'Paste your Gemini API key (AIza...)'
                }
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="button"
                className="gemini-reveal-btn"
                onClick={() => setShowKey((prev) => !prev)}
              >
                {showKey ? 'Hide' : 'Show'}
              </button>
            </div>

            <div className="gemini-form__actions">
              {hasKey && (
                <button
                  type="button"
                  className="settings-btn-danger"
                  disabled={isSaving}
                  onClick={() => void handleRemove()}
                >
                  Remove Key
                </button>
              )}
              <button
                type="submit"
                className="settings-btn-primary"
                disabled={isLoading || isSaving || !apiKeyInput.trim()}
              >
                {isSaving ? 'Saving...' : hasKey ? 'Update Key' : 'Save Key'}
              </button>
            </div>
          </form>

          {error && <div className="settings-msg settings-msg--error">{error}</div>}
          {feedback && !error && (
            <div className="settings-msg settings-msg--success">{feedback}</div>
          )}
        </div>
      </div>
    </SurfaceCard>
  )
}
