import { useState } from 'react'
import { LIVES, won, discountRate } from '../data/lives.js'

export default function Upcoming() {
  const [alarms, setAlarms] = useState({})
  const list = LIVES.filter((l) => l.status === 'upcoming')

  return (
    <section className="section">
      <h2 className="section__title">라이브 예고</h2>
      <ul className="upcoming-list">
        {list.map((l) => {
          const p = l.products[0]
          const on = alarms[l.id]
          return (
            <li key={l.id} className="upcoming-item">
              <img className="upcoming-item__thumb" src={l.poster} alt="" loading="lazy" />
              <div className="upcoming-item__info">
                <span className="upcoming-item__time">{l.startAt}</span>
                <p className="upcoming-item__title">{l.title}</p>
                <p className="upcoming-item__price">
                  <em>{discountRate(p.original, p.price)}%</em> {won(p.price)}
                </p>
                <button
                  className={'alarm-btn' + (on ? ' is-on' : '')}
                  onClick={() => setAlarms((a) => ({ ...a, [l.id]: !a[l.id] }))}
                >
                  {on ? '🔔 알림 설정됨' : '🔕 알림 받기'}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
