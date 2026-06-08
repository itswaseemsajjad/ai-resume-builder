import { useEffect, useRef, useCallback } from 'react'

export function useAutoSave<T>(
  data: T,
  saveFunction: (data: T) => Promise<void>,
  delayMs: number = 2000
) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastSavedRef = useRef<string>('')

  const save = useCallback(async () => {
    const serialized = JSON.stringify(data)
    if (serialized === lastSavedRef.current) return
    lastSavedRef.current = serialized
    await saveFunction(data)
  }, [data, saveFunction])

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(save, delayMs)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [data, save, delayMs])

  return { triggerSave: save }
}
