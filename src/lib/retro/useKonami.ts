import { useEffect, useRef } from 'react'

const KONAMI = [
  'arrowup',
  'arrowup',
  'arrowdown',
  'arrowdown',
  'arrowleft',
  'arrowright',
  'arrowleft',
  'arrowright',
  'b',
  'a',
]

/**
 * Fires `onTrigger` when the user enters the Konami Code anywhere outside form inputs.
 */
export function useKonami(onTrigger: () => void) {
  const indexRef = useRef(0)
  const callbackRef = useRef(onTrigger)

  useEffect(() => {
    callbackRef.current = onTrigger
  }, [onTrigger])

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const target = ev.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }

      const key = ev.key.toLowerCase()
      const expected = KONAMI[indexRef.current]
      if (key === expected) {
        indexRef.current += 1
        if (indexRef.current === KONAMI.length) {
          indexRef.current = 0
          callbackRef.current()
        }
      } else {
        indexRef.current = key === KONAMI[0] ? 1 : 0
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}
