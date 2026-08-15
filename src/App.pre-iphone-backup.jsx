import { useMemo, useState } from 'react'
import IcePopScene from './components/IcePopScene.jsx'

const flavors = [
  { id: 'scarlet', name: '草莓赤焰', color: '#ff594f', note: '酸甜、明亮、带一点危险。' },
  { id: 'aqua', name: '海盐极光', color: '#44d9ef', note: '冷冽、干净、像刚碎开的冰。' },
  { id: 'violet', name: '黑莓暮光', color: '#8a63f7', note: '深色果香，低调但有力量。' },
  { id: 'lime', name: '青柠闪电', color: '#c9f54d', note: '锋利、清醒、瞬间提神。' },
]

function resolveIntent(input, fallbackFlavor) {
  const text = input.toLowerCase()
  const flavor = flavors.find((item) => text.includes(item.name.slice(0, 2)) || text.includes(item.id) || (item.id === 'aqua' && text.includes('蓝')) || (item.id === 'lime' && text.includes('绿'))) || fallbackFlavor
  if (/旋转|转起来|spin|转一圈/.test(text)) return { action: 'spin', power: 0.25, flavor, reply: '已让 Ice Pop 开始旋转。拖动模型，可以从任何角度观察它。' }
  if (/爆发|炸开|explode|能量/.test(text)) return { action: 'explode', flavor, reply: '能量模式已点亮。冰晶粒子和镜面高光正在同步响应。' }
  if (/聚焦|靠近|看细节|focus/.test(text)) return { action: 'focus', flavor, reply: '镜头已推近。现在可以看见半透明冰层和内芯的层次。' }
  if (/冰|冻结|freeze/.test(text)) return { action: 'freeze', flavor, reply: '冰晶模式已启动。每一颗粒子都会围绕产品缓慢漂浮。' }
  if (/颜色|换成|草莓|海盐|黑莓|青柠|红色|蓝色|紫色|绿色/.test(text)) return { action: 'focus', flavor, reply: `已切换到「${flavor.name}」。${flavor.note}` }
  return { action: 'focus', flavor, reply: '我理解你的意思了。试试说“旋转一圈”“换成海盐极光”“让我看冰层细节”或“启动能量模式”。' }
}

export default function App() {
  const [flavor, setFlavor] = useState(flavors[0])
  const [command, setCommand] = useState({ action: 'idle' })
  const [message, setMessage] = useState('旋转一圈，让我看看冰层细节。')
  const [chat, setChat] = useState([{ who: 'ice', text: '我是 Ice Pop AI。告诉我想怎样探索这支冰。' }])
  const [isListening, setIsListening] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const currentLabel = useMemo(() => `${flavor.name} · ${flavor.note}`, [flavor])

  const setFlavorAndFocus = (next) => {
    setFlavor(next)
    setCommand({ action: 'focus', flavor: next.id, at: Date.now() })
  }

  const handleCommand = async (text) => {
    const local = resolveIntent(text, flavor)
    setFlavor(local.flavor)
    setCommand({ action: local.action, power: local.power, at: Date.now() })
    setChat((items) => [...items.slice(-3), { who: 'you', text }])
    try {
      const response = await fetch('/api/ice', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text }) })
      if (!response.ok) throw new Error('AI service unavailable')
      const result = await response.json()
      // An explicit flavor in the user's command is authoritative; the model may phrase a correct reply while choosing a different enum.
      const explicitlyRequestedFlavor = /\u8349\u8393|\u6d77\u76d0|\u9ed1\u8393|\u9752\u67e0|\u7ea2\u8272|\u84dd\u8272|\u7d2b\u8272|\u7eff\u8272/.test(text)
      const aiFlavor = explicitlyRequestedFlavor ? local.flavor : (flavors.find((item) => item.id === result.flavor) || local.flavor)
      setFlavor(aiFlavor)
      setCommand({ action: result.action || local.action, power: local.power, at: Date.now() })
      setChat((items) => [...items.slice(-4), { who: 'ice', text: result.reply || local.reply }])
    } catch {
      setChat((items) => [...items.slice(-4), { who: 'ice', text: local.reply }])
    }
  }

  const submit = (event) => {
    event?.preventDefault()
    const text = message.trim()
    if (!text) return
    setMessage('')
    handleCommand(text)
  }

  const startVoice = () => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!Recognition) {
      setChat((items) => [...items.slice(-3), { who: 'ice', text: '此浏览器不支持网页语音识别。直接输入命令即可。' }])
      return
    }
    const recognition = new Recognition()
    recognition.lang = 'zh-CN'
    recognition.interimResults = false
    recognition.onstart = () => setIsListening(true)
    recognition.onend = () => setIsListening(false)
    recognition.onerror = () => setIsListening(false)
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript
      setMessage('')
      handleCommand(text)
    }
    recognition.start()
  }

  return (
    <div className="site-shell" style={{ '--flavor': flavor.color }}>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Ice Pop 首页"><span className="mark-dot" />ice pop</a>
        <nav className="main-nav" aria-label="主导航">
          <a href="#experience">体验</a><a href="#craft">工艺</a><a href="#intelligence">智能</a>
        </nav>
        <div className="nav-end"><button className="quiet-button" onClick={() => setMenuOpen(!menuOpen)}>菜单</button><a className="buy-button" href="#experience">探索</a></div>
        {menuOpen && <div className="mini-menu"><a href="#experience">产品体验</a><a href="#craft">冰晶工艺</a><a href="#intelligence">Ice AI</a></div>}
      </header>

      <main id="top">
        <section className="hero-section" id="experience">
          <div className="hero-copy"><p className="eyebrow">ICE POP / 01</p><h1>让一支冰。<br /><em>成为主角。</em></h1><p className="hero-intro">不是一张产品图。是一件可以被看见、被旋转、被对话的冷感作品。</p><div className="hero-cta"><button className="primary-cta" onClick={() => setCommand({ action: 'focus', at: Date.now() })}>进入冰的内部 <span>↓</span></button><span>拖拽模型探索</span></div></div>
          <div className="hero-stage"><div className="stage-tag stage-tag-left">001 / REALTIME OBJECT</div><IcePopScene tone={flavor.color} command={command} /><div className="stage-tag stage-tag-bottom">{currentLabel}</div><div className="drag-pill"><span className="drag-icon">↔</span>拖拽旋转</div></div>
          <div className="hero-index"><span>Scroll to explore</span><span>01 — 04</span></div>
        </section>

        <section className="flavor-section" id="craft">
          <div className="section-label">02 / CHOOSE THE TEMPERATURE</div><div className="flavor-heading"><h2>不是换颜色。<br />是换一种<span>性格。</span></h2><p>每个口味都改变光线、情绪和与 AI 对话时的语气。</p></div>
          <div className="flavor-grid">{flavors.map((item, index) => <button key={item.id} className={`flavor-card ${flavor.id === item.id ? 'is-active' : ''}`} style={{ '--card': item.color }} onClick={() => setFlavorAndFocus(item)}><span className="flavor-number">0{index + 1}</span><span className="flavor-orb" /><strong>{item.name}</strong><small>{item.note}</small><i>选择 →</i></button>)}</div>
        </section>

        <section className="craft-section"><div className="craft-visual"><div className="ice-ring"><span /><span /><span /></div><div className="material-card"><span>01</span><strong>冰晶外壳</strong><p>高透光、强镜面、触感冷冽。</p></div></div><div className="craft-copy"><p className="eyebrow">03 / MADE OF LIGHT</p><h2>冰不是平的。<br />光也不该是。</h2><p>真实三维网格、物理材质和多光源实时渲染，让每一次拖拽都出现不同的高光与折射。</p><div className="metrics"><div><strong>60</strong><span>FPS 目标帧率</span></div><div><strong>360°</strong><span>自由观察角度</span></div><div><strong>∞</strong><span>实时材质变化</span></div></div></div></section>

        <section className="ai-section" id="intelligence"><div className="ai-heading"><p className="eyebrow">04 / ICE POP INTELLIGENCE</p><h2>不要点按钮。<br /><span>直接对它说。</span></h2><p>Ice Pop AI 会把自然语言翻译为产品的动作、颜色和镜头语言。</p></div><div className="ai-console"><div className="console-top"><span className="live-dot" /> ICE POP / LIVE SESSION <span className="console-status">WEB VOICE READY</span></div><div className="chat-log">{chat.map((item, index) => <div className={`chat-line ${item.who}`} key={`${item.text}-${index}`}><span>{item.who === 'you' ? 'YOU' : 'ICE AI'}</span><p>{item.text}</p></div>)}</div><form className="command-bar" onSubmit={submit}><button type="button" className={isListening ? 'voice-control listening' : 'voice-control'} onClick={startVoice} aria-label="语音输入">◉</button><input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="说：旋转一圈，换成海盐极光…" /><button className="send-control" type="submit">发送 ↗</button></form><div className="prompt-row"><button onClick={() => { setMessage('旋转一圈'); setCommand({ action: 'spin', power: .25, at: Date.now() }) }}>旋转一圈</button><button onClick={() => { setMessage('让我看冰层细节'); setCommand({ action: 'focus', at: Date.now() }) }}>看冰层细节</button><button onClick={() => { setMessage('启动能量模式'); setCommand({ action: 'explode', at: Date.now() }) }}>启动能量模式</button></div></div></section>

        <section className="closing-section"><p className="eyebrow">THE END IS ONLY THE BEGINNING</p><h2>冰，终于<br />有了自己的<span>宇宙。</span></h2><button className="primary-cta" onClick={() => setCommand({ action: 'explode', at: Date.now() })}>唤醒 Ice Pop <span>↗</span></button></section>
      </main>
      <footer><span>© 2026 ICE POP</span><span>REALTIME 3D EXPERIENCE</span><span>MADE FOR THE COLD</span></footer>
    </div>
  )
}
