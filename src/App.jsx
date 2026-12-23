import { useEffect, useState } from 'react'
import './App.css'
import { Icon } from './components/Icon'
import { PageControls } from './components/PageControls'
import { PageViewer } from './components/PageViewer'
import { ReaderDialog } from './components/ReaderDialog'
import { TimelineNav } from './components/TimelineNav'
import { activities } from './data/activities'
import { coverImage, closingImage } from './data/cardImages'
import campus from './assets/cardnews/campus.webp'

const pages = [
  { id: 'cover', label: '표지', thumbnail: campus, images: [{ src: coverImage, alt: '공감 서포터즈 카드뉴스 표지' }] },
  ...activities.map(activity => ({
    id: activity.month,
    label: Number(activity.month) + '월',
    thumbnail: activity.photo.src,
    images: activity.posters ?? [activity.photo],
    activity,
  })),
  { id: 'closing', label: '마무리', thumbnail: closingImage, images: [{ src: closingImage, alt: '연암공과대학교 소개' }] },
]

function App() {
  const [currentPage, setCurrentPage] = useState(0)
  const [dialog, setDialog] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const page = pages[currentPage]
  const goPrev = () => setCurrentPage(i => Math.max(0, i - 1))
  const goNext = () => setCurrentPage(i => Math.min(pages.length - 1, i + 1))
  const openPhoto = (index = 0) => setDialog({ index })

  useEffect(() => {
    for (const neighbor of [pages[currentPage - 1], pages[currentPage + 1]]) {
      for (const { src } of neighbor?.images ?? []) {
        const image = new Image()
        image.fetchPriority = 'low'
        image.src = src
      }
    }
  }, [currentPage])

  useEffect(() => {
    const syncFullscreen = () => setExpanded(Boolean(document.fullscreenElement))
    const keyDown = event => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]')) return
      if (event.key === 'Escape' && !document.fullscreenElement) setExpanded(false)
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        if (event.key === 'ArrowLeft') goPrev()
        else goNext()
      }
    }
    document.addEventListener('fullscreenchange', syncFullscreen)
    window.addEventListener('keydown', keyDown)
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen)
      window.removeEventListener('keydown', keyDown)
    }
  }, [])

  async function toggleFullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen()
    else if (expanded) setExpanded(false)
    else if (document.fullscreenEnabled) {
      try {
        await document.documentElement.requestFullscreen()
      } catch {
        setExpanded(true)
      }
    } else setExpanded(true)
  }

  return (
    <div className={expanded ? 'reader expanded' : 'reader'}>
      <header className="reader-header">
        <div className="header-inner">
          <button className="brand" onClick={() => setCurrentPage(0)} aria-label="공감 서포터즈 카드뉴스 표지로 이동">
            <img src="/favicon.svg" alt="" />공감 서포터즈
          </button>
          <TimelineNav pages={pages} currentPage={currentPage} onSelect={setCurrentPage} />
          <button className="overview" onClick={() => setDialog({ overview: true })} aria-haspopup="dialog">
            <Icon name="grid" />전체보기
          </button>
        </div>
      </header>
      <PageViewer key={page.id} page={page} onNext={goNext} onPrev={goPrev} onOpen={openPhoto} />
      <PageControls
        currentPage={currentPage} totalPages={pages.length}
        onPrev={goPrev} onNext={goNext} onOpen={() => openPhoto()}
        expanded={expanded} onExpand={toggleFullscreen}
      />
      {dialog && (
        <ReaderDialog pages={pages} currentPage={currentPage} dialog={dialog}
          onSelect={setCurrentPage} onClose={() => setDialog(null)} />
      )}
    </div>
  )
}

export default App
