import { useEffect } from 'react'

// Full-screen lightbox for a project screenshot. Closes on click, the X button or Escape.
export default function ImageViewer({ src, alt, onClose }) {
  const open = Boolean(src)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <div className={`image-viewer-overlay ${open ? 'active' : ''}`} onClick={onClose} aria-hidden={!open}>
      <button type="button" className="close-viewer" aria-label="Close image preview" onClick={onClose}>
        <i className="fas fa-times" aria-hidden="true"></i>
      </button>
      {open && <img src={src} className="image-viewer-content" alt={alt} onClick={(e) => e.stopPropagation()} />}
    </div>
  )
}
