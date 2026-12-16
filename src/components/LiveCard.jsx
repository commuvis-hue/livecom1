import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatViewers, won, discountRate } from '../data/lives.js'

// 화면에 보이면 자동 재생(음소거), 벗어나면 정지
function useAutoplayInView(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: [0, 0.6, 1] }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
}

export default function LiveCard({ live }) {
  const videoRef = useRef(null)
  const navigate = useNavigate()
  useAutoplayInView(videoRef)
  const p = live.products[0]
  const isLive = live.status === 'live'

  return (
    <article className="live-card" onClick={() => navigate(`/live/${live.id}`)}>
      <div className="live-card__media">
        <video
          ref={videoRef}
          src={live.video}
          poster={live.poster}
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="live-card__badges">
          {isLive ? (
            <>
              <span className="badge-live">LIVE</span>
              <span className="badge-viewers">{formatViewers(live.viewers)} 시청</span>
            </>
          ) : (
            <span className="badge-upcoming">{live.startAt}</span>
          )}
        </div>
      </div>
      <div className="live-card__body">
        <h3 className="live-card__title">{live.title}</h3>
        {live.event && (
          <p className="live-card__event">
            {live.eventIcon && <span>{live.eventIcon}</span>}
            {live.event}
          </p>
        )}
        <div className="mini-product">
          <img src={p.image} alt="" loading="lazy" />
          <div className="mini-product__info">
            <p className="mini-product__name">{p.name}</p>
            <p className="mini-product__orig">{won(p.original)}</p>
            <p className="mini-product__price">
              <em>{discountRate(p.original, p.price)}%</em> {won(p.price)}
            </p>
          </div>
        </div>
        <div className="tags">
          {live.badges.map((b) => (
            <span key={b} className={'tag' + (b === '빠른배송' ? ' tag--fast' : '')}>
              {b}
            </span>
          ))}
        </div>
        {live.note && <p className="live-card__note">{live.note} ⓘ</p>}
      </div>
    </article>
  )
}
