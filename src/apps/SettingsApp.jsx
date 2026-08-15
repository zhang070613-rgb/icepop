import { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { IcSearch, IcChevron, IcPlane, IcWifi, IcBluetooth, IcCellular, IcBell, IcMusic, IcMoon, IcClock, IcGear, IcSparkles, IcIce, IcChevronLeft } from '../components/icons.jsx'

function Row({ icon, grad, label, value, onClick, right }) {
  return (
    <button className="ios-row" onClick={onClick} style={{ width: '100%', textAlign: 'left', color: 'inherit', background: 'none' }}>
      <span className="row-label">
        {icon && <span className="row-icon" style={{ background: grad }}>{icon}</span>}
        {label}
      </span>
      {right ? right : (
        <span className="row-value">
          {value && <span>{value}</span>}
          <IcChevron />
        </span>
      )}
    </button>
  )
}

function Switch({ on, onChange }) {
  return <span className={'ios-switch' + (on ? ' on' : '')} onClick={(e) => { e.stopPropagation(); onChange(!on) }}><span className="thumb" /></span>
}

export default function SettingsApp({ dark, onToggleDark, onBack }) {
  const [flight, setFlight] = useState(false)
  const [notify, setNotify] = useState(true)
  const [battery, setBattery] = useState(true)

  return (
    <div className="app-window">
      <StatusBar dark={!dark} />
      <div className="app-nav">
        <div className="nav-large">
          <h1>设置</h1>
          <button className="nav-action" aria-label="搜索"><IcSearch size={20} /></button>
        </div>
      </div>

      <div className="app-scroll">
        <div className="search-field"><IcSearch size={18} /> 搜索</div>

        <div className="group">
          <button className="ios-row account-row" onClick={onBack}>
            <span className="me-avatar avatar-big">家</span>
            <span className="row-label" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
              <b style={{ fontSize: 17, fontWeight: 700 }}>张家瑞</b>
              <span style={{ fontSize: 13, color: 'var(--sys-gray)' }}>Apple ID、iCloud、家人共享</span>
            </span>
            <IcChevron />
          </button>
        </div>

        <div className="group">
          <Row icon={<IcPlane size={18} />} grad="linear-gradient(135deg,#ff9500,#ff7a00)" label="飞行模式"
            right={<Switch on={flight} onChange={setFlight} />} />
          <Row icon={<IcWifi size={18} />} grad="linear-gradient(135deg,#007aff,#0063d6)" label="无线局域网" value="icepop-5G" onClick={onBack} />
          <Row icon={<IcBluetooth size={18} />} grad="linear-gradient(135deg,#007aff,#0063d6)" label="蓝牙" value="开" onClick={onBack} />
          <Row icon={<IcCellular size={18} />} grad="linear-gradient(135deg,#34c759,#248a3d)" label="蜂窝网络" onClick={onBack} />
          <Row icon={<IcGear size={18} />} grad="linear-gradient(135deg,#8e8e93,#636366)" label="个人热点" onClick={onBack} />
        </div>

        <div className="group">
          <Row icon={<IcBell size={18} />} grad="linear-gradient(135deg,#ff2d55,#d70015)" label="通知"
            right={<Switch on={notify} onChange={setNotify} />} />
          <Row icon={<IcMusic size={18} />} grad="linear-gradient(135deg,#ff2d55,#d70015)" label="声音与触感" onClick={onBack} />
          <Row icon={<IcMoon size={18} />} grad="linear-gradient(135deg,#5856d6,#3b3a9e)" label="专注模式" onClick={onBack} />
          <Row icon={<IcClock size={18} />} grad="linear-gradient(135deg,#5856d6,#3b3a9e)" label="屏幕使用时间"
            right={<Switch on={battery} onChange={setBattery} />} />
        </div>

        <div className="group">
          <Row icon={<IcSparkles size={18} />} grad="linear-gradient(135deg,#0ea5e9,#6366f1)" label="深色模式"
            right={<Switch on={dark} onChange={onToggleDark} />} />
          <Row icon={<IcGear size={18} />} grad="linear-gradient(135deg,#8e8e93,#636366)" label="通用" onClick={onBack} />
          <Row icon={<IcIce size={18} />} grad="linear-gradient(135deg,#7dd3fc,#0ea5e9)" label="关于 icepop" value="OS 1.0" onClick={onBack} />
        </div>

        <p className="version-note">icepop OS 版本 1.0 · 一台会下雪的 iPhone</p>
      </div>
    </div>
  )
}
