import { QUICK_MENU } from '../data/lives.js'

export default function QuickMenu() {
  return (
    <div className="quick-menu hscroll">
      {QUICK_MENU.map((m) => (
        <button key={m.label} className="quick-item">
          <span className="quick-item__circle" style={{ background: m.color }}>
            {m.emoji}
          </span>
          <span className="quick-item__label">{m.label}</span>
        </button>
      ))}
    </div>
  )
}
