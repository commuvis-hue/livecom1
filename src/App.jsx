import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Upcoming from './pages/Upcoming.jsx'
import ShortClips from './pages/ShortClips.jsx'
import Placeholder from './pages/Placeholder.jsx'
import LivePlayer from './pages/LivePlayer.jsx'
import Header from './components/Header.jsx'
import TopTabs from './components/TopTabs.jsx'
import BottomNav from './components/BottomNav.jsx'

export default function App() {
  const { pathname } = useLocation()
  const isPlayer = pathname.startsWith('/live/')

  if (isPlayer) {
    return (
      <div className="app app--player">
        <Routes>
          <Route path="/live/:id" element={<LivePlayer />} />
        </Routes>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="sticky-top">
        <Header />
        <TopTabs />
      </div>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Placeholder title="이벤트" />} />
          <Route path="/shorts" element={<ShortClips />} />
          <Route path="/upcoming" element={<Upcoming />} />
          <Route path="/category" element={<Placeholder title="카테고리" />} />
          <Route path="/search" element={<Placeholder title="검색" />} />
          <Route path="/my" element={<Placeholder title="마이쇼핑" />} />
          <Route path="/more" element={<Placeholder title="더보기" />} />
          <Route path="*" element={<Placeholder title="페이지를 찾을 수 없어요" />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}
