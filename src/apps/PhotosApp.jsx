import { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { IcSearch } from '../components/icons.jsx'

const grads = [
  'linear-gradient(135deg,#7dd3fc,#0ea5e9)', 'linear-gradient(135deg,#c4b5fd,#8b5cf6)',
  'linear-gradient(135deg,#6ee7b7,#0d9488)', 'linear-gradient(135deg,#fbbf24,#f97316)',
  'linear-gradient(135deg,#f9a8d4,#ec4899)', 'linear-gradient(135deg,#93c5fd,#3b82f6)',
  'linear-gradient(135deg,#a7f3d0,#10b981)', 'linear-gradient(135deg,#fed7aa,#ea580c)',
  'linear-gradient(135deg,#bfdbfe,#1d4ed8)', 'linear-gradient(135deg,#e9d5ff,#7e22ce)',
  'linear-gradient(135deg,#bae6fd,#0284c7)', 'linear-gradient(135deg,#fecaca,#dc2626)',
]

export default function PhotosApp({ dark }) {
  const [seg, setSeg] = useState('精选')
  return (
    <div className="app-window">
      <StatusBar dark={!dark} />
      <div className="app-nav">
        <div className="nav-large">
          <h1>照片</h1>
          <button className="nav-action" aria-label="搜索"><IcSearch size={20} /></button>
        </div>
      </div>
      <div className="app-scroll">
        <div className="seg-wrap">
          <div className="seg">
            {['精选', '图库'].map((t) => (
              <button key={t} className={seg === t ? 'active' : ''} onClick={() => setSeg(t)}>{t}</button>
            ))}
          </div>
        </div>
        {seg === '精选' ? (
          <div className="photo-hero">
            <div className="photo-hero-card" style={{ background: 'linear-gradient(160deg,#38bdf8,#4f46e5 60%,#a855f7)' }}>
              <div className="photo-hero-text">
                <b>夏日冰感日记</b>
                <span>7 月 12 日 · 上海</span>
              </div>
            </div>
            <h3 className="photo-section">最近项目</h3>
            <div className="photo-grid">
              {grads.map((g, i) => (
                <span className="photo-cell" key={i} style={{ background: g }} />
              ))}
            </div>
          </div>
        ) : (
          <div className="photo-grid gallery">
            {[...grads, ...grads].map((g, i) => (
              <span className="photo-cell" key={i} style={{ background: g }} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
