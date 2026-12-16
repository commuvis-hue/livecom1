import { NavLink } from 'react-router-dom'

const TABS = [
  { to: '/', label: '홈', end: true },
  { to: '/events', label: '이벤트' },
  { to: '/shorts', label: '숏클립' },
  { to: '/upcoming', label: '예고' },
  { to: '/category', label: '카테고리' },
]

export default function TopTabs() {
  return (
    <nav className="top-tabs">
      {TABS.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => 'top-tab' + (isActive ? ' is-active' : '')}>
          {t.label}
        </NavLink>
      ))}
    </nav>
  )
}
