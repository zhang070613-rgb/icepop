import { useRef, useState } from 'react'
import StatusBar from './StatusBar.jsx'
import { IcLock, IcFlash, IcCamera, IcChevronLeft, IcWeather, IcIce } from './icons.jsx'

export default function LockScreen({ onUnlock, theme }) {
  const now = new Date()
  const hh = String(now.getHours()).padStart(2, '0')
  const mm = String(now.getMinutes()).padStart(2, '0')
  const dateStr = now.toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  const barRef = useRef(null)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)

  const onDown = (e) => {
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onMove = (e) => {
    if (!dragging || !barRef.current) return
    const rect = barRef.current.getBoundingClientRect()
    const max = rect.width - 52
    const x = Math.max(0, Math.min(max, e.clientX - rect.left - 22))
    setDragX(x)
    if (x > max * 0.7) onUnlock()
  }

  const onUp = () => {
    setDragging(false)
    setDragX(0)
  }

  return (
    <div className="lock">
      <StatusBar />
      <div className="lock-top">
        <div className="lock-time">{hh}:{mm}</div>
        <div className="lock-date">{dateStr}</div>
        <IcLock />
      </div>

      <button className="lock-corner left" aria-label="手电筒">
        <IcFlash />
      </button>
      <button className="lock-corner right" aria-label="相机">
        <IcCamera />
      </button>

      <div className="lock-notif">
        <div className="notif-card" onClick={onUnlock}>
          <span className="notif-appicon" style={{ background: 'linear-gradient(135deg,#6ee7ff,#0ea5e9)' }}>
            <IcIce size={22} />
          </span>
          <div className="notif-body">
            <div className="notif-title">
              <span>icepop</span>
              <time>刚刚</time>
            </div>
            <p className="notif-text">欢迎来到 icepop ❄️ 上滑解锁，进入你的冰感桌面。</p>
          </div>
        </div>
        <div className="notif-card" onClick={onUnlock}>
          <span className="notif-appicon" style={{ background: 'linear-gradient(135deg,#5ac8fa,#007aff)' }}>
            <IcWeather size={20} />
          </span>
          <div className="notif-body">
            <div className="notif-title">
              <span>天气</span>
              <time>5 分钟前</time>
            </div>
            <p className="notif-text">今日 26°，晴间多云，适合出门散步。</p>
          </div>
        </div>
      </div>

      <div
        className="slide-unlock"
        ref={barRef}
        style={{ cursor: dragging ? 'grabbing' : 'grab' }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div className="grabber" style={{ transform: `translateX(${dragX}px)` }}>
          <IcChevronLeft />
        </div>
      </div>
    </div>
  )
}
