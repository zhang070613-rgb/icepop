import StatusBar from './StatusBar.jsx'
import { apps, dockApps } from './appsConfig.jsx'
import { IcIce, IcWaves, IcPlane, IcMoon, IcBell, IcBluetooth, IcCellular, IcChevronLeft, IcChevron } from './icons.jsx'

function AppTile({ app, onOpen, size }) {
  return (
    <button className="app-icon" onClick={() => onOpen(app.id)} aria-label={app.name}>
      <span className="tile" style={{ background: app.grad, width: size, height: size }}>
        <span style={{ color: app.color || '#fff' }}>{app.icon}</span>
        {app.badge && <span className="badge">{app.badge}</span>}
      </span>
      <span className="label">{app.name}</span>
    </button>
  )
}

export default function HomeScreen({ onOpen, onControlCenter, dark, theme }) {
  const now = new Date()
  const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const dateShort = now.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })

  return (
    <div className="home">
      <StatusBar dark={dark} onGrab={onControlCenter} />
      <div
        className="cc-grab-zone"
        onPointerDown={onControlCenter}
        title="下拉打开控制中心"
      />

      <div className="home-scroll">
        <div className="widget-row">
          <div className="widget widget-weather" style={{ background: 'linear-gradient(150deg, rgba(255,255,255,0.34), rgba(255,255,255,0.16))' }}>
            <div>
              <div className="w-city">上海</div>
              <div className="w-temp">26°</div>
            </div>
            <div>
              <div className="w-desc">晴间多云 · 最高 29°</div>
            </div>
          </div>
          <div className="widget widget-clock" style={{ background: 'linear-gradient(150deg, rgba(20,20,30,0.5), rgba(20,20,30,0.32))' }}>
            <div className="w-city">icepop 桌面</div>
            <div className="w-time">{hhmm}</div>
            <div className="w-date">{dateShort}</div>
          </div>
        </div>

        <div className="app-grid">
          {apps.map((a) => (
            <AppTile key={a.id} app={a} onOpen={onOpen} />
          ))}
        </div>
      </div>

      <div className="page-dots">
        <i className="active" />
        <i />
        <i />
      </div>

      <div className="dock">
        {dockApps.map((a) => (
          <button key={a.id} className="app-icon" onClick={() => onOpen(a.id)} aria-label={a.name} style={{ gap: 0 }}>
            <span className="tile" style={{ background: a.grad, color: a.color || '#fff' }}>
              {a.icon}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
