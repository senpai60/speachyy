import { useCallback, useEffect, useMemo, useState } from 'react'
import { sentenceClient } from '../api/sentenceClient'

const TARGET_SENTENCES_PER_WEEK = 15

function getTodayIndex(): number {
  const day = new Date().getDay()
  return day === 0 ? 6 : day - 1
}

function extractErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    return err.message.replace(/^Error invoking remote method '[^']+':\s*(Error:\s*)?/, '')
  }
  return 'Something went wrong'
}

export function useWeekPractice() {
  const [week, setWeek] = useState<Week | null>(null)
  const [slots, setSlots] = useState<WeekSentenceSlot[]>([])
  const [selectedSlot, setSelectedSlot] = useState<number>(1)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isSaving, setIsSaving] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const todayIndex = useMemo(() => getTodayIndex(), [])

  const refreshWeek = useCallback(async () => {
    const [currentWeek, weekSlots] = await Promise.all([
      sentenceClient.getCurrentWeek(),
      sentenceClient.getWeekSlots(),
    ])
    setWeek(currentWeek)
    setSlots(weekSlots)
    return weekSlots
  }, [])

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        setIsLoading(true)
        const weekSlots = await refreshWeek()
        if (!active) return
        const firstFilled = weekSlots.find((s) => s.text !== null)
        if (firstFilled) {
          setSelectedSlot(firstFilled.slot)
        }
      } catch (err) {
        if (active) setError(extractErrorMessage(err))
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void load()
    return () => {
      active = false
    }
  }, [refreshWeek])

  const addSentence = useCallback(
    async (text: string): Promise<boolean> => {
      try {
        setError(null)
        setIsSaving(true)
        const created = await sentenceClient.addSentence({ text })
        await refreshWeek()
        setSelectedSlot(created.slot)
        return true
      } catch (err) {
        setError(extractErrorMessage(err))
        return false
      } finally {
        setIsSaving(false)
      }
    },
    [refreshWeek]
  )

  const addBulk = useCallback(
    async (lines: string[]): Promise<boolean> => {
      try {
        setError(null)
        setIsSaving(true)
        const created = await sentenceClient.addBulk(lines)
        await refreshWeek()
        if (created.length > 0) {
          setSelectedSlot(created[0].slot)
        }
        return true
      } catch (err) {
        setError(extractErrorMessage(err))
        return false
      } finally {
        setIsSaving(false)
      }
    },
    [refreshWeek]
  )

  const toggleDay = useCallback(
    async (sentenceId: string, dayIndex: number) => {
      try {
        setError(null)
        const updated = await sentenceClient.toggleDailyPractice(sentenceId, dayIndex)
        setSlots((prev) =>
          prev.map((slot) =>
            slot.id === updated.id ? { ...slot, dailyDots: updated.dailyDots } : slot
          )
        )
      } catch (err) {
        setError(extractErrorMessage(err))
      }
    },
    []
  )

  const filledCount = useMemo(
    () => slots.filter((slot) => slot.text !== null).length,
    [slots]
  )

  const activeSlot = useMemo(() => {
    const exact = slots.find((slot) => slot.slot === selectedSlot && slot.text !== null)
    return exact ?? slots.find((slot) => slot.text !== null) ?? null
  }, [slots, selectedSlot])

  return {
    week,
    slots,
    filledCount,
    targetCount: TARGET_SENTENCES_PER_WEEK,
    todayIndex,
    selectedSlot,
    setSelectedSlot,
    activeSlot,
    isLoading,
    isSaving,
    error,
    clearError: () => setError(null),
    addSentence,
    addBulk,
    toggleDay,
  }
}
