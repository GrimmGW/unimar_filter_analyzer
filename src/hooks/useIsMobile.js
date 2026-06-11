import { useEffect, useState } from 'react'

export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(`(max-width: ${breakpoint}px)`).matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint}px)`)
    const coarsePointer = window.matchMedia('(pointer: coarse)')

    const update = () => {
      setIsMobile(mediaQuery.matches && coarsePointer.matches)
    }

    update()
    mediaQuery.addEventListener('change', update)
    coarsePointer.addEventListener('change', update)

    return () => {
      mediaQuery.removeEventListener('change', update)
      coarsePointer.removeEventListener('change', update)
    }
  }, [breakpoint])

  return isMobile
}
