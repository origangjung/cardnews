import { useRef } from 'react'
import { ActivityCard } from './ActivityCard'
import { HeroCover } from './HeroCover'
import { ClosingPage } from './ClosingPage'

export function PageViewer({ page, onNext, onPrev, onOpen }) {
  const touch = useRef(null)
  function swipe(event) {
    const start = touch.current
    touch.current = null
    if (!start || event.touches.length || window.visualViewport?.scale > 1) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > Math.max(60, Math.abs(end.clientY - start.clientY) * 2)) {
      if (dx > 0) onPrev()
      else onNext()
    }
  }

  return (
    <main className={'stage ' + (page.activity ? 'article-stage' : 'art-stage')}
      aria-label={page.activity?.title ?? page.label}
      tabIndex={page.activity ? 0 : undefined}
      onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null }}
      onTouchEnd={swipe}
    >
      {page.id === 'cover' && <HeroCover onStart={onNext} />}
      {page.activity && <ActivityCard activity={page.activity} onOpen={onOpen} />}
      {page.id === 'closing' && <ClosingPage onOpen={() => onOpen()} />}
    </main>
  )
}
