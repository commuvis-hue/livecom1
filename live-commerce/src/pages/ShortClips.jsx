import { useState } from 'react'
import { SHORT_CLIPS, formatViewers } from '../data/lives.js'
import Media from '../components/Media.jsx'

function Clip({ clip }) {
  const [active, setActive] = useState(false)
  return (
    <div
      className="clip"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive((v) => !v)}
    >
      <Media src={clip.video && clip.video + '#t=1'} youtube={clip.youtube} active={active} />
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
