import { useState } from 'react'
import { IcPlane, IcCellular, IcWifi, IcBluetooth, IcMoon, IcBrightness, IcVolume, IcPlay, IcPause, IcForward, IcBackward } from './icons.jsx'

function CCButton({ active, onClick, icon, label }) {
  return (
    <button className={'cc-btn' + (active ? ' active' : '')} onClick={onClick}>
      {icon}
      <span>{label}</span>
    </button>
  )
}

export default function ControlCenter({ onClose, theme, onToggleDark }) {
  const [plane, setPlane] = useState(false)
  const [wifi, setWifi] = useState(true)
  const [bt, setBt] = useState(true)
  const [cellular, setCellular] = useState(true)
  const [brightness, setBrightness] = useState(0.8)
  const [volume, setVolume] = useState(0.6)
  const [playing, setPlaying] = useState(true)

  const slider = (fn) => ({
    onClick: (e) => {
      const r = e.currentTarget.getBoundingClientRect()
      fn(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)))
    },
  })

  return (
    <>
      <div className="cc-backdrop" onClick={onClose} />
      <div className="cc-panel">
        <div className="cc-grid">
          <CCButton active={plane} onClick={() => setPlane(!plane)} icon={<IcPlane size={26} />} label="飞行模式" />
          <CCButton active={cellular} onClick={() => setCellular(!cellular)} icon={<IcCellular size={26} />} label="蜂窝网络" />
          <CCButton active={wifi} onClick={() => setWifi(!wifi)} icon={<IcWifi size={26} />} label="无线局域网" />
          <CCButton active={bt} onClick={() => setBt(!bt)} icon={<IcBluetooth size={26} />} label="蓝牙" />
          <CCButton active={theme === 'dark'} onClick={onToggleDark} icon={<IcMoon size={26} />} label="深色模式" />
        </div>

        <div className="cc-slider-group">
          <div className="cc-slider">
            <IcBrightness size={20} />
            <div className="ios-slider" {...slider(setBrightness)}>
              <div className="track"><div className="fill" style={{ width: `${brightness * 100}%`, background: '#fff' }} /></div>
              <div className="knob" style={{ left: `${brightness * 100}%` }} />
            </div>
          </div>
          <div className="cc-slider">
            <IcVolume size={20} />
            <div className="ios-slider" {...slider(setVolume)}>
              <div className="track"><div className="fill" style={{ width: `${volume * 100}%`, background: '#fff' }} /></div>
              <div className="knob" style={{ left: `${volume * 100}%` }} />
            </div>
          </div>
        </div>

        <div className="cc-music">
          <span className="art" />
          <div className="meta">
            <b>冰镇汽水</b>
            <span>icepop Radio</span>
          </div>
          <button className="play" onClick={() => setPlaying(!playing)}>
            {playing ? <IcPause size={20} /> : <IcPlay size={20} />}
          </button>
          <button className="play"><IcForward size={20} /></button>
        </div>
      </div>
    </>
  )
}
