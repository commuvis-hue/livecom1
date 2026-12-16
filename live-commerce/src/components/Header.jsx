import { Link, useNavigate } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()
  return (
    <header className="header">
      <button className="icon-btn" aria-label="뒤로" onClick={() => navigate(-1)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 5l-7 7 7 7" /></svg>
      </button>
      <Link to="/" className="logo">
        <span className="logo__text">라이브몰</span>
        <span className="logo__live">LIVE</span>
      </Link>
      <div className="header__right">
        <button className="pill-btn">내활동</button>
        <button className="icon-btn" aria-label="검색">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        </button>
        <button className="icon-btn" aria-label="장바구니">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8V6a3 3 0 016 0v2" /></svg>
        </button>
      </div>
    </header>
  )
}
