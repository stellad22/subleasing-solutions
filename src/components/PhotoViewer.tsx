import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

type Props = {
  photos: string[]
  title: string
  startIndex: number
  onClose: () => void
}

/** Full-screen photo viewer: arrows / keyboard / swipe to browse, Esc or click outside to close. */
export function PhotoViewer({ photos, title, startIndex, onClose }: Props) {
  const [index, setIndex] = useState(startIndex)
  const touchX = useRef<number | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const count = photos.length

  const prev = useCallback(() => setIndex(i => (i - 1 + count) % count), [count])
  const next = useCallback(() => setIndex(i => (i + 1) % count), [count])

  useEffect(() => {
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  return (
    <div
      className="viewer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photos`}
      onMouseDown={e => e.target === e.currentTarget && onClose()}
      onTouchStart={e => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={e => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 40) (dx > 0 ? prev : next)()
        touchX.current = null
      }}
    >
      <div className="viewer-top">
        <span>{index + 1} / {count}</span>
        <button ref={closeBtn} className="viewer-close" onClick={onClose} aria-label="Close photos"><Icon name="close" /></button>
      </div>

      <div className="viewer-stage" onMouseDown={e => e.target === e.currentTarget && onClose()}>
        {count > 1 && <button className="viewer-arrow left" onClick={prev} aria-label="Previous photo"><Icon name="back" size={22} /></button>}
        <img src={photos[index]} alt={`${title} — photo ${index + 1} of ${count}`} />
        {count > 1 && <button className="viewer-arrow right" onClick={next} aria-label="Next photo"><Icon name="back" size={22} /></button>}
      </div>

      {count > 1 && (
        <div className="viewer-thumbs">
          {photos.map((p, i) => (
            <button key={p + i} className={i === index ? 'active' : ''} onClick={() => setIndex(i)} aria-label={`Show photo ${i + 1}`}>
              <img src={p} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
