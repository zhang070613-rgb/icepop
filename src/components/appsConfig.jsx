import {
  IcIce, IcGear, IcMusic, IcPhotos, IcMessage, IcWeather, IcCalendar,
  IcMap, IcNote, IcAppStore, IcClock, IcPhone, IcMail, IcSafari, IcFaceTime,
} from './icons.jsx'

export const apps = [
  { id: 'icepop', name: 'icepop', icon: <IcIce size={32} />, grad: 'linear-gradient(140deg,#7dd3fc 0%,#38bdf8 45%,#0ea5e9 100%)', badge: '' },
  { id: 'settings', name: '设置', icon: <IcGear size={28} />, grad: 'linear-gradient(140deg,#c7c7cc,#8e8e93 60%,#636366)', badge: '1' },
  { id: 'music', name: '音乐', icon: <IcMusic size={28} />, grad: 'linear-gradient(140deg,#ff5e7a,#ff2d55 55%,#d70015)', badge: '' },
  { id: 'photos', name: '照片', icon: <IcPhotos size={28} />, grad: 'linear-gradient(140deg,#ffe083,#ffcc00 55%,#f0a800)', badge: '' },
  { id: 'messages', name: '信息', icon: <IcMessage size={28} />, grad: 'linear-gradient(140deg,#4cd964,#34c759 55%,#248a3d)', badge: '12' },
  { id: 'weather', name: '天气', icon: <IcWeather size={28} />, grad: 'linear-gradient(140deg,#7ed4ff,#0aa4ff 60%,#0066d6)', badge: '' },
  { id: 'calendar', name: '日历', icon: <IcCalendar size={28} />, grad: 'linear-gradient(140deg,#fff,#f2f2f7)', color: '#ff3b30', badge: '' },
  { id: 'map', name: '地图', icon: <IcMap size={28} />, grad: 'linear-gradient(140deg,#b8f1c4,#5ac85a 60%,#1f9a3e)', badge: '' },
  { id: 'note', name: '备忘录', icon: <IcNote size={28} />, grad: 'linear-gradient(140deg,#fdf1a8,#ffe066 60%,#f0c400)', badge: '' },
  { id: 'appstore', name: 'App Store', icon: <IcAppStore size={28} />, grad: 'linear-gradient(140deg,#7fd7ff,#0a95f5 60%,#0055d6)', badge: '' },
  { id: 'clock', name: '时钟', icon: <IcClock size={28} />, grad: 'linear-gradient(140deg,#111,#000)', badge: '' },
  { id: 'phone', name: '电话', icon: <IcPhone size={28} />, grad: 'linear-gradient(140deg,#4cd964,#34c759 60%,#1f9a3e)', badge: '' },
]

export const dockApps = [
  { id: 'phone', name: '电话', icon: <IcPhone size={28} />, grad: 'linear-gradient(140deg,#4cd964,#34c759 60%,#1f9a3e)' },
  { id: 'safari', name: 'Safari', icon: <IcSafari size={28} />, grad: 'linear-gradient(140deg,#e8f4ff,#d6e9ff)', color: '#007aff' },
  { id: 'messages', name: '信息', icon: <IcMessage size={28} />, grad: 'linear-gradient(140deg,#4cd964,#34c759 55%,#248a3d)' },
  { id: 'music', name: '音乐', icon: <IcMusic size={28} />, grad: 'linear-gradient(140deg,#ff5e7a,#ff2d55 55%,#d70015)' },
]

export const mailApp = {
  id: 'mail', name: '邮件', icon: <IcMail size={28} />, grad: 'linear-gradient(140deg,#7fd7ff,#0a95f5 60%,#0055d6)',
}

export const facetimeApp = {
  id: 'facetime', name: 'FaceTime', icon: <IcFaceTime size={28} />, grad: 'linear-gradient(140deg,#7fd7ff,#0a95f5 60%,#0055d6)',
}

export function findApp(id) {
  return [...apps, ...dockApps, mailApp, facetimeApp].find((a) => a.id === id)
}
