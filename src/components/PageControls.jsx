import { Icon } from './Icon'

export function PageControls({ currentPage, totalPages, onPrev, onNext, onOpen, expanded, onExpand }) {
  return (
    <footer className="page-controls">
      <button className="tool" onClick={onOpen} aria-label="원본 보기">
        <Icon name="image" /><span>원본 보기</span>
      </button>
      <div className="pager">
        <button className="step" onClick={onPrev} disabled={!currentPage} aria-label="이전 뉴스" aria-keyshortcuts="ArrowLeft">
          <Icon name="prev" />
        </button>
        <div className="page-count" role="status" aria-label={`전체 ${totalPages}쪽 중 ${currentPage + 1}쪽`}>
          <strong>{String(currentPage + 1).padStart(2, '0')}</strong>
          <span className="track"><span style={{ width: ((currentPage + 1) / totalPages) * 100 + '%' }} /></span>
          {String(totalPages).padStart(2, '0')}
        </div>
        <button className="step" onClick={onNext} disabled={currentPage === totalPages - 1} aria-label="다음 뉴스" aria-keyshortcuts="ArrowRight">
          <Icon name="next" />
        </button>
      </div>
      <button className="tool" onClick={onExpand} aria-label={expanded ? '전체화면 종료' : '전체화면'}>
        <Icon name={expanded ? 'shrink' : 'expand'} /><span>{expanded ? '전체화면 종료' : '전체화면'}</span>
      </button>
    </footer>
  )
}
