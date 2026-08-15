import { useEffect, useState } from 'react'
import { IcSignal, IcWifi, IcBattery } from './icons.jsx'

function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

export default function StatusBar({ dark = false, onGrab }) {
  const now = useNow()
  const hh = String(now.getHours()).padStart(2, '0')
  const mm = String(now.getMinutes()).padStart(2, '0')

  return (
    <div
      className="statusbar"
      style={{ color: dark ? '#000' : '#fff' }}
      onPointerDown={onGrab}
    >
      <span style={{ paddingLeft: 4 }}>{hh}:{mm}</span>
      <span className="sb-icons">
        <IcSignal />
        <IcWifi />
        <IcBattery level={0.82} />
      </span>
    </div>
  )
}
