import campus from '../assets/cardnews/campus.webp'
import { Icon } from './Icon'

export function HeroCover({ onStart }) {
  return (
    <article className="cover">
      <img className="cover-art" src={campus} alt="" fetchPriority="high" />
      <div className="cover-copy">
        <h1>공감 서포터즈<br />
          <span>카드뉴스
            <svg viewBox="0 0 60 56" fill="none" aria-hidden="true">
              <path d="M8 23 14 4M23 32 44 14M30 47l24-3" stroke="#ffb51b" strokeLinecap="round" strokeWidth="8" />
            </svg>
          </span>
        </h1>
        <p>2026학년도 혁신지원사업 서포터즈단<br />함께 배우고, 함께 성장하는 이야기</p>
        <button className="start" onClick={onStart}>카드뉴스 보기 <Icon name="arrow" /></button>
      </div>
    </article>
  )
}
