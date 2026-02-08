import { useEffect, useRef } from 'react'
import './Lightbox.css'

export function Lightbox({ isOpen, onClose, images, currentIndex, onIndexChange }) {
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onIndexChange(Math.max(0, currentIndex - 1))
      if (e.key === 'ArrowRight') onIndexChange(Math.min(images.length - 1, currentIndex + 1))
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, currentIndex, images.length, onClose, onIndexChange])

  if (!isOpen) return null

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX
    const delta = touchStartX.current - touchEndX.current
    if (Math.abs(delta) > 50) {
      if (delta > 0) onIndexChange(Math.min(images.length - 1, currentIndex + 1))
      else onIndexChange(Math.max(0, currentIndex - 1))
    }
  }

  const goPrev = () => onIndexChange(Math.max(0, currentIndex - 1))
  const goNext = () => onIndexChange(Math.min(images.length - 1, currentIndex + 1))

  return (
    <div
      className="lightbox-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="사진 확대"
    >
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="닫기">
        ×
      </button>
      <button
        type="button"
        className="lightbox-prev"
        onClick={(e) => { e.stopPropagation(); goPrev(); }}
        aria-label="이전 사진"
        disabled={currentIndex === 0}
      >
        ‹
      </button>
      <div
        className="lightbox-content"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={images[currentIndex]}
          alt=""
          className="lightbox-image"
          draggable={false}
        />
        <span className="lightbox-counter">
          {currentIndex + 1} / {images.length}
        </span>
      </div>
      <button
        type="button"
        className="lightbox-next"
        onClick={(e) => { e.stopPropagation(); goNext(); }}
        aria-label="다음 사진"
        disabled={currentIndex === images.length - 1}
      >
        ›
      </button>
    </div>
  )
}
