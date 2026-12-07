import { useEffect, useState } from 'react'

/**
 * useState that persists its value in localStorage.
 * Falls back to the initial value when storage is unavailable
 * (e.g. private browsing mode or quota exceeded).
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore write errors – the app keeps working with in-memory state.
    }
  }, [key, value])

  return [value, setValue]
}
