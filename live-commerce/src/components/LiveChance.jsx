import { useMemo, useState } from 'react'
import { CATEGORIES, LIVES } from '../data/lives.js'
import LiveCard from './LiveCard.jsx'

const SORTS = { views: '시청순', likes: '인기순', latest: '최신순' }

export default function LiveChance() {
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('views')
  const [sortOpen, setSortOpen] = useState(false)

  const list = useMemo(() => {
    const items = LIVES.filter((l) => l.status === 'live' && (cat === 'all' || l.category === cat))
    const sorted = [...items]
    if (sort === 'views') sorted.sort((a, b) => b.viewers - a.viewers)
    if (sort === 'likes') sorted.sort((a, b) => b.likes - a.likes)
    if (sort === 'latest') sorted.reverse()
    return sorted
  }, [cat, sort])

  return (
    <section className="section">
      <div className="section__head">
        <h2 className="section__title">바로 지금! 라이브 찬스</h2>
        <div className="sort">
          <button className="sort__btn" onClick={() => setSortOpen((v) => !v)}>
            {SORTS[sort]} <span className={'chev' + (sortOpen ? ' up' : '')}>⌄</span>
          </button>
          {sortOpen && (
            <ul className="sort__menu">
              {Object.entries(SORTS).map(([k, v]) => (
                <li key={k}>
                  <button className={k === sort ? 'is-active' : ''} onClick={() => { setSort(k); setSortOpen(false) }}>
                    {v}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="chips hscroll">
        {CATEGORIES.map((c) => (
          <button key={c.key} className={'chip' + (cat === c.key ? ' is-active' : '')} onClick={() => setCat(c.key)}>
            {c.key === 'all' ? <span className="chip__all">ALL</span> : <span>{c.icon}</span>}
            {c.label}
          </button>
        ))}
      </div>

      <div className="card-row hscroll">
        {list.length ? list.map((l) => <LiveCard key={l.id} live={l} />) : <p className="empty">진행 중인 라이브가 없어요.</p>}
      </div>
    </section>
  )
}
