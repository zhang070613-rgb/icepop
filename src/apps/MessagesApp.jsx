import { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { IcSearch, IcSend, IcMic, IcBack, IcFaceTime } from '../components/icons.jsx'

const convos = [
  { id: 1, name: '小冰', grad: 'linear-gradient(135deg,#7dd3fc,#0ea5e9)', last: '上滑解锁试试！', time: '刚刚', unread: 2, msg: 'icepop 上线啦 🧊' },
  { id: 2, name: '阿蓝', grad: 'linear-gradient(135deg,#c4b5fd,#8b5cf6)', last: '壁纸已保存，太清爽了', time: '10:24', unread: 0, msg: '明天一起去吃冰吗？' },
  { id: 3, name: '冰薄荷', grad: 'linear-gradient(135deg,#6ee7b7,#0d9488)', last: '周末桌游局 3 缺 1', time: '昨天', unread: 5, msg: '新歌单分享给你' },
  { id: 4, name: '家', grad: 'linear-gradient(135deg,#fbbf24,#f97316)', last: '记得取快递', time: '昨天', unread: 0, msg: '晚上回来吃饭吗' },
  { id: 5, name: '深夜电台', grad: 'linear-gradient(135deg,#f9a8d4,#ec4899)', last: '本周冰感歌单更新', time: '周二', unread: 0, msg: '把夏天装进耳机 🎧' },
]

export default function MessagesApp({ dark }) {
  const [open, setOpen] = useState(null)
  const [drafts, setDrafts] = useState({})
  const [sent, setSent] = useState({})

  const send = () => {
    if (!open || !drafts[open.id]) return
    setSent((s) => ({ ...s, [open.id]: [...(s[open.id] || []), drafts[open.id]] }))
    setDrafts((d) => ({ ...d, [open.id]: '' }))
  }

  if (open) {
    const c = open
    return (
      <div className="app-window">
        <StatusBar dark={!dark} />
        <div className="app-nav inner">
          <div className="nav-inline">
            <button className="back" onClick={() => setOpen(null)}><IcBack /><span>信息</span></button>
            <h2>{c.name}</h2>
            <button className="nav-action" style={{ flexShrink: 0 }} aria-label="FaceTime"><IcFaceTime size={20} /></button>
          </div>
        </div>
        <div className="app-scroll chat-scroll">
          <div className="chat-time">今天 {c.time}</div>
          {c.msg && (
            <div className="bubble left">{c.msg}</div>
          )}
          {(sent[c.id] || []).map((m, i) => (
            <div className="bubble right" key={i}>{m}</div>
          ))}
        </div>
        <div className="chat-bar">
          <button className="chat-mic" aria-label="语音"><IcMic size={18} /></button>
          <input
            className="chat-input"
            placeholder="iMessage"
            value={drafts[c.id] || ''}
            onChange={(e) => setDrafts((d) => ({ ...d, [c.id]: e.target.value }))}
            onKeyDown={(e) => e.key === 'Enter' && send()}
          />
          <button className="chat-send" onClick={send} aria-label="发送"><IcSend size={18} /></button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-window">
      <StatusBar dark={!dark} />
      <div className="app-nav">
        <div className="nav-large">
          <h1>信息</h1>
          <button className="nav-action" aria-label="搜索"><IcSearch size={20} /></button>
        </div>
      </div>
      <div className="app-scroll">
        <div className="search-field"><IcSearch size={18} /> 搜索</div>
        <div className="convo-list">
          {convos.map((c) => (
            <button className="convo-row" key={c.id} onClick={() => setOpen(c)}>
              <span className="convo-avatar" style={{ background: c.grad }}>{c.name[0]}</span>
              <span className="convo-main">
                <span className="convo-top">
                  <b>{c.name}</b>
                  <time>{c.time}</time>
                </span>
                <span className="convo-last">
                  {c.unread ? <b>{c.last}</b> : c.last}
                  {c.unread > 0 && <i className="convo-unread">{c.unread}</i>}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
