import { useNavigate } from 'react-router-dom'
import { RANKING, getLive, won, discountRate } from '../data/lives.js'

export default function HolidayBanner() {
  const navigate = useNavigate()
  return (
    <section className="holiday">
      <div className="holiday__head">
        <span className="holiday__date">12.10 - 12.25</span>
        <h2 className="holiday__title">
          홀리데이+세일
          <br />
          선물&amp;홈파티 준비! <span>›</span>
        </h2>
        <div className="holiday__deco" aria-hidden>🎄🎁🚂</div>
      </div>

      <div className="ranking">
        <div className="ranking__meta">오늘 8.5만명이 확인 중</div>
        {RANKING.map((r) => {
          const live = getLive(r.liveId)
          const p = live.products[0]
          return (
            <button key={r.rank} className="rank-item" onClick={() => navigate(`/live/${live.id}`)}>
              <div className="rank-item__num">
                <strong>{r.rank}</strong>
                <span className={r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : 'same'}>
                  {r.delta > 0 ? `▲${r.delta}` : r.delta < 0 ? `▼${-r.delta}` : '-'}
                </span>
              </div>
              <img src={p.image} alt="" loading="lazy" />
              <div className="rank-item__info">
                <p className="rank-item__brand">{live.brand}</p>
                <p className="rank-item__name">{p.name}</p>
                <p className="rank-item__price">
                  <em>{discountRate(p.original, p.price)}%</em> {won(p.price)}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
