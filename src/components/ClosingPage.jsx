import { closingImage } from '../data/cardImages'

export function ClosingPage({ onOpen }) {
  return (
    <button className="closing" onClick={onOpen} aria-label="마무리 카드 크게 보기">
      <img src={closingImage} alt="공감으로 연결하고, 변화로 성장합니다. 연암공과대학교와 함께 더 나은 미래로!" />
    </button>
  )
}
