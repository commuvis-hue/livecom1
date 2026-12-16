import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getLive, formatViewers, won, discountRate } from '../data/lives.js'

const NICKS = ['겨울나기', 'shop_lover', '초코우유', '알뜰맘', 'jun***', '하루하루', '득템요정', 'mint22', '오늘도장보기', '라방러']
const MSGS = [
  '와 가격 미쳤다 😍', '방금 결제했어요!', '사이즈 문의드려요~', '이벤트 응모 어떻게 해요?', '배송 언제 와요?',
  '작년에 사서 잘 쓰고 있어요', '색상 다른 것도 있나요?', '추가할인 쿠폰 받았어요 👍', '재고 얼마 안 남았대요!', '선물용으로 딱이네요 🎁',
]
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

export default function LivePlayer() {
  const { id } = useParams()
  const navigate = useNavigate()
  const live = getLive(id)

  const videoRef = useRef(null)
  const chatRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [paused, setPaused] = useState(false)
  const [viewers, setViewers] = useState(live?.viewers ?? 0)
  const [likes, setLikes] = useState(live?.likes ?? 0)
  const [hearts, setHearts] = useState([])
  const [chats, setChats] = useState(() => [
    { id: 0, nick: '라이브몰', text: '라이브에 오신 것을 환영합니다! 채팅 매너를 지켜주세요 🙏', notice: true },
  ])
  const [input, setInput] = useState('')
  const [sheetOpen, setSheetOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [chatHidden, setChatHidden] = useState(false)

  // 가짜 실시간 채팅 / 시청자 수 변화
  useEffect(() => {
    if (!live) return
    const t = setInterval(() => {
      setChats((c) => [...c.slice(-40), { id: Date.now() + Math.random(), nick: pick(NICKS), text: pick(MSGS) }])
      if (live.status === 'live') setViewers((v) => Math.max(0, v + Math.floor(Math.random() * 400 - 120)))
      if (Math.random() > 0.6) spawnHeart()
    }, 1800)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live])

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' })
  }, [chats])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1800)
    return () => clearTimeout(t)
  }, [toast])

  if (!live) {
    return (
      <div className="player-empty">
        <p>라이브를 찾을 수 없어요.</p>
        <button onClick={() => navigate('/')}>홈으로</button>
      </div>
    )
  }

  function spawnHeart() {
    const h = { id: Date.now() + Math.random(), x: Math.random() * 40 - 20, hue: Math.floor(Math.random() * 360) }
    setHearts((arr) => [...arr.slice(-20), h])
    setTimeout(() => setHearts((arr) => arr.filter((a) => a.id !== h.id)), 2200)
  }

  const like = () => {
    setLikes((n) => n + 1)
    spawnHeart()
  }

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play().catch(() => {}); setPaused(false) } else { v.pause(); setPaused(true) }
  }

  const toggleMute = (e) => {
    e.stopPropagation()
    const v = videoRef.current
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const send = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setChats((c) => [...c, { id: Date.now(), nick: '나', text, mine: true }])
    setInput('')
  }

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: live.title, url: location.href })
      else { await navigator.clipboard.writeText(location.href); setToast('링크가 복사되었어요') }
    } catch { /* 취소 */ }
  }

  const p = live.products[0]
  const isLive = live.status === 'live'

  return (
    <div className="player">
      <video
        ref={videoRef}
        className="player__video"
        src={live.video}
        poster={live.poster}
        autoPlay
        muted
        loop
        playsInline
        onClick={togglePlay}
      />
      <div className="player__shade" />

      {/* 상단 바 */}
      <div className="player__top">
        <div className="player__host">
          <img src={live.poster} alt="" />
          <div>
            <p className="player__brand">{live.brand}</p>
            <div className="player__stats">
              {isLive ? <span className="badge-live">LIVE</span> : <span className="badge-upcoming">예고</span>}
              {isLive && <span>👁 {formatViewers(viewers)}</span>}
              <span>♥ {likes.toLocaleString()}</span>
            </div>
          </div>
          <button className="follow-btn" onClick={() => setToast('알림 받기를 설정했어요')}>+ 알림</button>
        </div>
        <div className="player__top-right">
          <button className="round-btn" onClick={toggleMute} aria-label="소리">{muted ? '🔇' : '🔊'}</button>
          <button className="round-btn" onClick={() => navigate(-1)} aria-label="닫기">✕</button>
        </div>
      </div>

      {!isLive && (
        <div className="player__upcoming">
          <p>{live.startAt} 시작 예정</p>
          <span>미리보기 영상을 재생 중입니다</span>
        </div>
      )}

      {paused && <div className="player__paused" onClick={togglePlay}>▶</div>}
      {muted && (
        <button className="unmute-hint" onClick={toggleMute}>🔇 탭하여 소리 켜기</button>
      )}

      {/* 하트 애니메이션 */}
      <div className="hearts">
        {hearts.map((h) => (
          <span key={h.id} className="heart" style={{ '--x': `${h.x}px`, color: `hsl(${h.hue} 90% 65%)` }}>♥</span>
        ))}
      </div>

      {/* 하단 */}
      <div className="player__bottom">
        {!chatHidden && (
          <div className="chat" ref={chatRef}>
            {chats.map((c) => (
              <p key={c.id} className={'chat__line' + (c.notice ? ' is-notice' : '') + (c.mine ? ' is-mine' : '')}>
                <b>{c.nick}</b> {c.text}
              </p>
            ))}
          </div>
        )}

        <button className="product-bar" onClick={() => setSheetOpen(true)}>
          <img src={p.image} alt="" />
          <div className="product-bar__info">
            <p>{p.name}</p>
            <strong><em>{discountRate(p.original, p.price)}%</em> {won(p.price)}</strong>
          </div>
          <span className="product-bar__count">{live.products.length}</span>
        </button>

        <form className="chat-input" onSubmit={send}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="채팅을 입력해주세요" maxLength={100} />
          <button type="button" className="round-btn" onClick={() => setChatHidden((v) => !v)} aria-label="채팅 숨기기">💬</button>
          <button type="button" className="round-btn" onClick={share} aria-label="공유">↗</button>
          <button type="button" className="round-btn like-btn" onClick={like} aria-label="좋아요">♥</button>
        </form>
      </div>

      {/* 상품 바텀시트 */}
      {sheetOpen && (
        <div className="sheet-backdrop" onClick={() => setSheetOpen(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet__handle" />
            <h3>라이브 상품 {live.products.length}</h3>
            <ul>
              {live.products.map((item) => (
                <li key={item.id} className="sheet-item">
                  <img src={item.image} alt="" />
                  <div className="sheet-item__info">
                    <p className="sheet-item__name">{item.name}</p>
                    <p className="sheet-item__orig">{won(item.original)}</p>
                    <p className="sheet-item__price"><em>{discountRate(item.original, item.price)}%</em> {won(item.price)}</p>
                  </div>
                  <button className="buy-btn" onClick={() => { setToast('장바구니에 담았어요 (데모)'); setSheetOpen(false) }}>구매</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
