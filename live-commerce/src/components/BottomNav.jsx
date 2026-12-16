import { NavLink } from 'react-router-dom'

const ITEMS = [
  { to: '/', label: '홈', icon: <path d="M4 10l8-6 8 6v10H4z" /> },
  { to: '/category', label: '카테고리', icon: <><circle cx="7" cy="7" r="3" /><circle cx="17" cy="7" r="3" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></> },
  { to: '/search', label: '검색', icon: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></> },
  { to: '/my', label: '마이쇼핑', icon: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></> },
  { to: '/more', label: '더보기', icon: <><circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" /></> },
]

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {ITEMS.map((it) => (
        <NavLink key={it.to} to={it.to} end className={({ isActive }) => 'bottom-nav__item' + (isActive ? ' is-active' : '')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            {it.icon}
          </svg>
          <span>{it.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
