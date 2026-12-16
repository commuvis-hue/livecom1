import { Link } from 'react-router-dom'

export default function Placeholder({ title }) {
  return (
    <section className="placeholder">
      <div className="placeholder__icon">🛠️</div>
      <h2>{title}</h2>
      <p>준비 중인 화면입니다.</p>
      <Link to="/" className="placeholder__btn">홈으로</Link>
    </section>
  )
}
