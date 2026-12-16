import { useRef } from 'react'
import { SHORT_CLIPS, formatViewers } from '../data/lives.js'

function Clip({ clip }) {
  const ref = useRef(null)
  return (
    <div
      className="clip"
      onMouseEnter={() => ref.current?.play().catch(() => {})}
      onMouseLeave={() => ref.current?.pause()}
      onClick={() => (ref.current?.paused ? ref.current.play().catch(() => {}) : ref.current.pause())}
    >
      <video ref={ref} src={clip.video + '#t=1'} muted loop playsInline preload="metadata" />
      <div className="clip__overlay">
        <p className="clip__title">{clip.title}</p>
        <span className="clip__views">▶ {formatViewers(clip.views)}회</span>
      </div>
    </div>
  )
}

export default function ShortClips() {
  return (
    <section className="section">
      <h2 className="section__title">숏클립</h2>
      <div className="clip-grid">
        {SHORT_CLIPS.map((c) => <Clip key={c.id} clip={c} />)}
      </div>
    </section>
  )
}
