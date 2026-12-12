import { useEffect, useState } from 'react'

/** Wie useState, speichert den Wert aber in localStorage (Schlüssel `anatomie3d.<key>`). */
export function usePersistedState<T>(
  key: string,
  initial: T,
  isValid: (v: unknown) => v is T,
): [T, (v: T) => void] {
  const storageKey = `anatomie3d.${key}`
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw)
        if (isValid(parsed)) return parsed
      }
    } catch {
      // Speicher nicht verfügbar oder Wert defekt → Standardwert.
    }
    return initial
  })
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      // Nur für diese Sitzung.
    }
  }, [storageKey, value])
  return [value, setValue]
}
