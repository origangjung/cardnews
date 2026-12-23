import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

export function ReaderDialog({ pages, currentPage, dialog, onSelect, onClose }) {
  const ref = useRef(null)
  const [index, setIndex] = useState(dialog.index)
  const [zoom, setZoom] = useState(false)
  const { images } = pages[currentPage]
  const image = images[index]

  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])

  function changePhoto(step) {
    setIndex(i => (i + step + images.length) % images.length)
    setZoom(false)
  }

  return (
    <dialog ref={ref} aria-labelledby="dialog-title"
      className={dialog.overview ? 'contents' : 'preview'}
      onCancel={onClose}
      onClick={event => { if (event.target === ref.current) onClose() }}
      onKeyDown={event => {
        if (dialog.overview || zoom || images.length < 2) return
        if (event.key === 'ArrowLeft') changePhoto(-1)
        if (event.key === 'ArrowRight') changePhoto(1)
      }}
    >
      <div className="dialog-bar">
        <h2 id="dialog-title">{dialog.overview ? '전체보기' : (image.title ?? image.caption ?? image.alt)}</h2>
        {!dialog.overview && images.length > 1 && <>
          <button aria-label="이전 이미지" onClick={() => changePhoto(-1)}><Icon name="prev" /></button>
          <button aria-label="다음 이미지" onClick={() => changePhoto(1)}><Icon name="next" /></button>
        </>}
        <button aria-label="닫기" onClick={onClose} autoFocus><Icon name="close" /></button>
      </div>
      {dialog.overview ? (
        <div className="contents-grid">
          {pages.map(({ id, label, thumbnail, activity }, i) => (
            <button key={id} aria-current={i === currentPage ? 'page' : undefined}
              onClick={() => { onSelect(i); onClose() }}>
              <img src={thumbnail} alt="" />
              <strong>{label}</strong>{activity?.title}
            </button>
          ))}
        </div>
      ) : (
        <div key={index} className="preview-scroll">
          <button className={zoom ? 'magnified' : ''} aria-label={zoom ? '축소' : '확대'} onClick={() => setZoom(!zoom)}>
            <img src={image.src} alt={image.alt}/>
          </button>
        </div>
      )}
    </dialog>
  )
}
