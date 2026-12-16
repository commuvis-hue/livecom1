import QuickMenu from '../components/QuickMenu.jsx'
import LiveChance from '../components/LiveChance.jsx'
import HolidayBanner from '../components/HolidayBanner.jsx'
import LiveCard from '../components/LiveCard.jsx'
import { LIVES } from '../data/lives.js'
import { Link } from 'react-router-dom'

export default function Home() {
  const upcoming = LIVES.filter((l) => l.status === 'upcoming')
  return (
    <>
      <QuickMenu />
      <LiveChance />
      <HolidayBanner />
      <section className="section">
        <div className="section__head">
          <h2 className="section__title">곧 시작하는 라이브</h2>
          <Link to="/upcoming" className="section__more">전체보기 ›</Link>
        </div>
        <div className="card-row hscroll">
          {upcoming.map((l) => <LiveCard key={l.id} live={l} />)}
        </div>
      </section>
      <footer className="footer">
        라이브몰은 테스트용 데모 서비스입니다. 영상은 공개 샘플 영상을 사용합니다.
      </footer>
    </>
  )
}
