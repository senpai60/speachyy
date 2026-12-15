import { useCallback, useEffect, useState } from 'react'
import { geminiClient } from '../api/geminiClient'

export function useGeminiKey() {
  const [hasKey, setHasKey] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    const loadStatus = async () => {
      try {
        setIsLoading(true)
        const exists = await geminiClient.checkApiKey()
        if (active) {
          setHasKey(exists)
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to check Gemini API key')
        }
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    void loadStatus()
    return () => {
      active = false
    }
  }, [])

  const saveKey = useCallback(async (apiKey: string): Promise<boolean> => {
    const trimmed = apiKey.trim()
    if (!trimmed) {
      setError('Enter a valid Gemini API key before saving.')
      setFeedback(null)
      return false
    }

    try {
      setError(null)
      setFeedback(null)
      setIsSaving(true)

      const saved = await geminiClient.setApiKey(trimmed)
      if (!saved) {
        setError('Could not save Gemini API key.')
        return false
      }

      const exists = await geminiClient.checkApiKey()
      setHasKey(exists)
      setFeedback('Gemini API key saved locally.')
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save Gemini API key')
      return false
    } finally {
      setIsSaving(false)
    }
  }, [])

  const removeKey = useCallback(async (): Promise<boolean> => {
    try {
      setError(null)
      setFeedback(null)
      setIsSaving(true)

      await geminiClient.removeApiKey()
      const exists = await geminiClient.checkApiKey()
      setHasKey(exists)
      setFeedback('Gemini API key removed.')
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove Gemini API key')
      return false
    } finally {
      setIsSaving(false)
    }
  }, [])

  const clearMessages = useCallback(() => {
    setError(null)
    setFeedback(null)
  }, [])

  return {
    hasKey,
    isLoading,
    isSaving,
    feedback,
    error,
    saveKey,
    removeKey,
    clearMessages,
  }
}
