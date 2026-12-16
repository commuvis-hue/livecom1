import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

// YouTube 썸네일 / 임베드 URL
export const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
const ytSrc = (id) =>
  `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}` +
  `&controls=0&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&enablejsapi=1`

/**
 * MP4(src) 또는 YouTube(youtube: 영상 ID)를 같은 방식으로 재생하는 컴포넌트
 * - active=true 일 때 재생, false 일 때 정지 (YouTube는 iframe을 아예 내려서 리소스 절약)
 * - ref로 play / pause / setMuted 제어
 */
const Media = forwardRef(function Media({ src, youtube, poster, active = true, onClick, className = '' }, ref) {
  const videoRef = useRef(null)
  const frameRef = useRef(null)
  const mutedRef = useRef(true)

  const yt = (func, args = []) =>
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*')

  useImperativeHandle(ref, () => ({
    play() { youtube ? yt('playVideo') : videoRef.current?.play().catch(() => {}) },
    pause() { youtube ? yt('pauseVideo') : videoRef.current?.pause() },
    setMuted(m) {
      mutedRef.current = m
      if (youtube) { yt(m ? 'mute' : 'unMute'); if (!m) yt('setVolume', [100]) }
      else if (videoRef.current) videoRef.current.muted = m
    },
  }), [youtube])

  // MP4: active 변화에 따라 재생/정지
  useEffect(() => {
    if (youtube || !videoRef.current) return
    if (active) videoRef.current.play().catch(() => {})
    else videoRef.current.pause()
  }, [active, youtube])

  const thumb = poster || (youtube ? ytThumb(youtube) : undefined)

  if (youtube) {
    return (
      <div className={'media media--yt ' + className} onClick={onClick}>
        {thumb && <img className="media__poster" src={thumb} alt="" />}
        {active && (
          <iframe
            ref={frameRef}
            src={ytSrc(youtube)}
            title="video"
            allow="autoplay; encrypted-media; picture-in-picture"
            onLoad={() => { if (!mutedRef.current) yt('unMute') }}
          />
        )}
      </div>
    )
  }

  return (
    <div className={'media ' + className} onClick={onClick}>
      <video ref={videoRef} src={src} poster={thumb} muted loop playsInline autoPlay={active} preload="metadata" />
    </div>
  )
})

export default Media
