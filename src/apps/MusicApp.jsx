import { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { IcSearch, IcPlay, IcPause, IcForward, IcBackward, IcMusicNote } from '../components/icons.jsx'

const albums = [
  { name: '冰感 Chill', artist: '深夜电台', grad: 'linear-gradient(135deg,#38bdf8,#6366f1)' },
  { name: '薄荷清晨', artist: '海风乐队', grad: 'linear-gradient(135deg,#34d399,#0ea5e9)' },
  { name: '冰川幻想', artist: '极光', grad: 'linear-gradient(135deg,#818cf8,#c084fc)' },
  { name: '夏日气泡', artist: '苏打', grad: 'linear-gradient(135deg,#fbbf24,#f97316)' },
  { name: '深海之蓝', artist: 'Luna', grad: 'linear-gradient(135deg,#0ea5e9,#0f172a)' },
]

const tracks = [
  { title: '冰镇汽水', artist: 'icepop Radio', dur: '3:42' },
  { title: '薄荷蓝', artist: '海风乐队', dur: '4:05' },
  { title: '雪夜电台', artist: '深夜电台', dur: '5:17' },
  { title: '浮冰', artist: '极光', dur: '3:28' },
]

export default function MusicApp({ onBack }) {
  const [playing, setPlaying] = useState(true)
  const [progress, setProgress] = useState(0.42)
  const [current, setCurrent] = useState(tracks[0])

  return (
    <div className="app-window music-app" data-theme="dark">
      <StatusBar />
      <div className="app-nav music-nav">
        <div className="nav-large">
          <h1>现在就听</h1>
          <button className="nav-action" aria-label="搜索"><IcSearch size={20} /></button>
        </div>
      </div>

      <div className="app-scroll music-scroll">
        <div className="album-rail">
          {albums.map((a) => (
            <div className="album-card" key={a.name} onClick={() => setCurrent({ title: a.name, artist: a.artist, dur: '3:59' })}>
              <span className="album-art" style={{ background: a.grad }}>
                <IcMusicNote size={30} />
              </span>
              <span className="album-name">{a.name}</span>
              <span className="album-artist">{a.artist}</span>
            </div>
          ))}
        </div>

        <h2 className="music-section">最近播放</h2>
        <div className="track-list">
          {tracks.map((t, i) => (
            <button className={'track-row' + (current.title === t.title ? ' active' : '')} key={t.title} onClick={() => setCurrent(t)}>
              <span className="track-num">{current.title === t.title ? <IcMusicNote size={18} /> : i + 1}</span>
              <span className="track-meta">
                <b>{t.title}</b>
                <span>{t.artist}</span>
              </span>
              <span className="track-dur">{t.dur}</span>
            </button>
          ))}
        </div>

        <div className="music-player">
          <div className="mp-art" style={{ background: 'linear-gradient(135deg,#38bdf8,#6366f1)' }}>
            <IcMusicNote size={40} />
          </div>
          <div className="mp-meta">
            <b>{current.title}</b>
            <span>{current.artist}</span>
          </div>
          <div className="mp-controls">
            <button className="mp-btn" onClick={() => setProgress(Math.max(0, progress - 0.1))}><IcBackward size={22} /></button>
            <button className="mp-btn main" onClick={() => setPlaying(!playing)}>
              {playing ? <IcPause size={24} /> : <IcPlay size={24} />}
            </button>
            <button className="mp-btn" onClick={() => setProgress(Math.min(1, progress + 0.1))}><IcForward size={22} /></button>
          </div>
          <div className="mp-progress">
            <div className="ios-slider" onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setProgress(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)))
            }}>
              <div className="track"><div className="fill" style={{ width: `${progress * 100}%` }} /></div>
              <div className="knob" style={{ left: `${progress * 100}%` }} />
            </div>
            <div className="mp-times">
              <span>1:33</span><span>{current.dur}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
