import { useState } from 'react'
import { PlusIcon } from '../../../shared/components/Icons'
import { Pill } from '../../../shared/components/Pill'
import { SectionLabel } from '../../../shared/components/SectionLabel'
import { SurfaceCard } from '../../../shared/components/SurfaceCard'

interface SentenceComposerProps {
  filledCount: number
  targetCount: number
  isSaving: boolean
  error: string | null
  onClearError: () => void
  onAddSentence: (text: string) => Promise<boolean>
  onAddBulk: (lines: string[]) => Promise<boolean>
}

function parseBatchInput(raw: string): string[] {
  const trimmed = raw.trim()
  if (!trimmed) return []

  if (trimmed.startsWith('[')) {
    let parsed: unknown

    try {
      parsed = JSON.parse(trimmed)
    } catch {
      // Support JS-style single-quoted arrays or trailing commas like ['a', 'b',]
      const normalized = trimmed
        .replace(/,\s*]/g, ']')
        .replace(/'([^'\\]*(?:\\.[^'\\]*)*)'/g, (_, inner: string) =>
          JSON.stringify(inner.replace(/\\'/g, "'"))
        )
      try {
        parsed = JSON.parse(normalized)
      } catch {
        throw new Error(
          'Invalid array format. Paste ["Sentence 1", "Sentence 2"] or one sentence per line.'
        )
      }
    }

    if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === 'string')) {
      throw new Error('Batch array must contain only strings, e.g. ["Sentence 1", "Sentence 2"].')
    }

    return parsed.map((item) => item.trim()).filter(Boolean)
  }

  return trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

export function SentenceComposer({
  filledCount,
  targetCount,
  isSaving,
  error,
  onClearError,
  onAddSentence,
  onAddBulk,
}: SentenceComposerProps) {
  const [draft, setDraft] = useState('')
  const [parseError, setParseError] = useState<string | null>(null)

  const remainingCount = Math.max(0, targetCount - filledCount)
  const isFull = remainingCount === 0
  const remainingPill = isFull
    ? '0 remaining · Full'
    : `${remainingCount} remaining`

  const visibleError = parseError ?? error

  const handleInsertSingle = async () => {
    if (!draft.trim() || isSaving || isFull) return
    setParseError(null)
    const ok = await onAddSentence(draft)
    if (ok) {
      setDraft('')
    }
  }

  const handleInsertBulk = async () => {
    if (!draft.trim() || isSaving || isFull) return

    try {
      setParseError(null)
      const sentences = parseBatchInput(draft)
      if (sentences.length === 0) {
        setParseError('Provide at least one sentence in the array or lines.')
        return
      }
      const ok = await onAddBulk(sentences)
      if (ok) {
        setDraft('')
      }
    } catch (err) {
      setParseError(err instanceof Error ? err.message : 'Invalid batch input')
    }
  }

  return (
    <SurfaceCard className="composer-card">
      <div className="composer-card__top">
        <div>
          <SectionLabel>Insert Sentences</SectionLabel>
          <h2 className="composer-card__title">Add to this week&apos;s 15-sentence set</h2>
        </div>
        <Pill tone={isFull ? 'saved' : 'accent'}>{remainingPill}</Pill>
      </div>

      <textarea
        className="composer-input"
        value={draft}
        disabled={isSaving || isFull}
        onChange={(event) => {
          setDraft(event.target.value)
          if (parseError) setParseError(null)
          if (error) onClearError()
        }}
        placeholder={
          isFull
            ? 'Weekly 15-sentence set is complete.'
            : 'Type a sentence, or paste ["Sentence 1", "Sentence 2"] / multiple lines and click Batch...'
        }
      />

      {visibleError && <div className="composer-error">{visibleError}</div>}

      <div className="composer-actions">
        <span className="composer-actions__hint">
          {isFull
            ? `${targetCount} / ${targetCount} sentences added`
            : `${filledCount} / ${targetCount} added · ${remainingCount} remaining`}
        </span>
        <div className="composer-actions__buttons">
          <button
            type="button"
            className="btn-ghost"
            disabled={isSaving || isFull || !draft.trim()}
            onClick={() => void handleInsertBulk()}
          >
            Batch ({remainingCount} left)
          </button>
          <button
            type="button"
            className="btn-primary-soft"
            disabled={isSaving || isFull || !draft.trim()}
            onClick={() => void handleInsertSingle()}
          >
            <PlusIcon size={14} />
            {isSaving ? 'Saving...' : 'Insert Sentence'}
          </button>
        </div>
      </div>
    </SurfaceCard>
  )
}
