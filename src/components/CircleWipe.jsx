import { useEffect, useRef, useState } from 'react'
import '../styles/circle-wipe.css'

const MESSAGE_HOLD_MS = 1400

function SparklesIcon() {
  return (
    <svg
      className="circle-wipe__sparkles"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2L13.4 8.6L20 10L13.4 11.4L12 18L10.6 11.4L4 10L10.6 8.6L12 2Z"
        fill="currentColor"
      />
      <path
        d="M19 14L19.8 17.2L23 18L19.8 18.8L19 22L18.2 18.8L15 18L18.2 17.2L19 14Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M5 15L5.6 17.4L8 18L5.6 18.6L5 21L4.4 18.6L2 18L4.4 17.4L5 15Z"
        fill="currentColor"
        opacity="0.6"
      />
    </svg>
  )
}

export default function CircleWipe({ phase, onComplete }) {
  const wipeRef = useRef(null)
  const [stage, setStage] = useState('animating')

  useEffect(() => {
    const element = wipeRef.current
    if (!element) return undefined

    const handleEnd = () => {
      if (phase === 'closing') {
        setStage('holding')
        return
      }

      onComplete?.()
    }

    element.addEventListener('animationend', handleEnd)
    return () => element.removeEventListener('animationend', handleEnd)
  }, [onComplete, phase])

  useEffect(() => {
    if (stage !== 'holding') return undefined

    const timer = setTimeout(() => {
      onComplete?.()
    }, MESSAGE_HOLD_MS)

    return () => clearTimeout(timer)
  }, [stage, onComplete])

  const wipeClassName = [
    'circle-wipe',
    `circle-wipe--${phase}`,
    stage === 'holding' && phase === 'closing' ? 'circle-wipe--full' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="circle-wipe-scene" role="status" aria-live="polite">
      <div ref={wipeRef} className={wipeClassName} />

      {stage === 'holding' && phase === 'closing' && (
        <div className="circle-wipe__message">
          <SparklesIcon />
          <p className="circle-wipe__title">¡Ya tenemos tus resultados!</p>
        </div>
      )}
    </div>
  )
}
