import { useEffect, useRef, useState, useCallback } from 'react'
import Lenis from './vendor/lenis.mjs'
import ProductCanvas from './components/ProductCanvas.jsx'
import AmbientShader from './components/AmbientShader.jsx'

const FLAVORS = [
  { id: 'ruby', name: '冰芯红莓', en: 'Ruby Core', color: '#e8454f', note: '酸甜明亮，如第一口草莓冰。', spec: '五层冰晶 · 金属哑光外壳' },
  { id: 'lime', name: '冰川青柠', en: 'Glacier Lime', color: '#a8d832', note: '锋利清醒，入口即提神。', spec: '五层冰晶 · 金属哑光外壳' },
  { id: 'ocean', name: '深海蓝莓', en: 'Deep Blue', color: '#2fb9e0', note: '冷冽干净，像刚碎开的冰。', spec: '五层冰晶 · 金属哑光外壳' },
  { id: 'grape', name: '暮光紫葡萄', en: 'Twilight Grape', color: '#5f4ad1', note: '深色果香，低调但有力量。', spec: '五层冰晶 · 金属哑光外壳' },
]

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { el.classList.add('is-visible'); io.unobserve(el) } })
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

function Jump({ children, delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { el.classList.add('is-visible'); io.unobserve(el) } })
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className="jump" style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

function Divider({ word, en, speed }) {
  return (
    <section className="black-divider" aria-label={word}>
      <Jump><span className="divider-word" data-speed={speed}>{word}</span></Jump>
      <p className="divider-en">{en}</p>
    </section>
  )
}

function IntroHero({ flavor, onDone }) {
  return (
    <section className="intro-hero" id="intro">
      <div className="intro-glow" />
      <ProductCanvas flavor={flavor.id} dark intro onIntroDone={onDone} />
      <div className="intro-label">
        <span>ICE POP</span>
        <strong>Pro Max</strong>
        <em>旗舰冰感系列 · EST. 2026</em>
      </div>
    </section>
  )
}

function Nav({ scrollTo }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const go = (e, sel) => { e.preventDefault(); scrollTo(sel) }
  return (
    <nav className={'gnav' + (scrolled ? ' scrolled' : '')}>
      <div className="gnav-inner">
        <a className="gnav-logo" href="#intro" onClick={(e) => go(e, '#intro')}>冰感 · Ice Pop Pro Max</a>
        <ul className="gnav-menu">
          <li><a href="#intro" onClick={(e) => go(e, '#intro')}>头版</a></li>
          <li><a href="#overview" onClick={(e) => go(e, '#overview')}>概览</a></li>
          <li><a href="#detail" onClick={(e) => go(e, '#detail')}>材质</a></li>
          <li><a href="#flavors" onClick={(e) => go(e, '#flavors')}>口味</a></li>
          <li><a href="#specs" onClick={(e) => go(e, '#specs')}>规格</a></li>
        </ul>
        <a className="gnav-buy" href="#buy" onClick={(e) => go(e, '#buy')}>选购</a>
      </div>
    </nav>
  )
}

function BlackHero({ flavor }) {
  const go = (e, sel) => { e.preventDefault(); document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' }) }
  const chips = ['金属哑光外壳', '果肉冰芯', '五层冰晶工艺']
  return (
    <section className="black-hero" id="overview">
      <div className="hero-copy">
        <p className="eyebrow dark">全新 Ice Pop Pro Max · 旗舰系列</p>
        <Jump><h1 className="dark-h1">把冰，<br />变成旗舰。</h1></Jump>
        <p className="dark-sub">金属哑光外壳 · 果肉冰芯 · 五层冰晶。轮廓光在黑暗中慢慢亮起，向下滚动，让镜头绕着它走一圈——每一道冰晶细节，都值得被看见。</p>
        <div className="hero-chips">
          {chips.map((chip, i) => <span key={chip} style={{ transitionDelay: `${i * 80}ms` }}>{chip}</span>)}
        </div>
        <div className="hero-cta">
          <a className="primary white" href="#detail" onClick={(e) => go(e, '#detail')}>了解材质 <span>→</span></a>
        </div>
        <div className="scroll-cue"><span>向下滚动，Ice Pop Pro Max 开始旋转</span><i /></div>
      </div>
      <div className="hero-stage dark-stage">
        <div className="stage-glow" />
        <ProductCanvas flavor={flavor.id} dark scroll={{ from: 0.18, to: 1.35, turn: Math.PI * 1.7, zoom: 3.6, tilt: 0.24 }} />
        <div className="stage-hint dark-hint">拖拽旋转 · 滚轮缩放 · 滚动驱动镜头</div>
      </div>
    </section>
  )
}

function Detail() {
  const items = [
    { title: '金属质感', text: '高光贴着冰晶边缘切过，像被抛光过的金属——只在黑暗里亮起。' },
    { title: '哑光毛玻璃', text: '半透霜感外壳，光线在内部慢慢散射。不刺眼，有呼吸感。' },
    { title: '轮廓光', text: '暖橙侧光沿着产品轮廓走，勾勒出一条清晰的线，像被夜色轻轻托着。' },
  ]
  const stats = [
    ['冰层厚度', '0.42 mm'],
    ['表面折射', '1.31'],
    ['高光硬度', '92'],
  ]
  return (
      <section className="black-detail" id="detail">
      <div className="detail-stage" data-speed="0.8">
        <ProductCanvas flavor="ruby" dark moment={1} />
      </div>
      <div className="detail-copy">
        <Reveal><p className="eyebrow dark">材质 · 工艺拆解</p></Reveal>
        <Jump><h2 className="dark-h2">黑暗里，<br />只看见光的轮廓。</h2></Jump>
        <div className="material-list">
          {items.map((item, i) => <Reveal key={item.title} delay={i * 70}><div className="material-item"><strong>{item.title}</strong><span>{item.text}</span></div></Reveal>)}
        </div>
        <div className="material-stats">
          {stats.map(([k, v], i) => <Reveal key={k} delay={i * 50}><div className="stat-cell"><strong>{v}</strong><span>{k}</span></div></Reveal>)}
        </div>
      </div>
    </section>
  )
}

function Flavors({ flavor, setFlavor }) {
  return (
    <section className="black-flavors" id="flavors">
      <Reveal><p className="eyebrow dark">口味配置</p></Reveal>
      <Jump><h2 className="dark-h2">四款冰，四种光。</h2></Jump>
      <Reveal delay={140}><p className="dark-sub">选择口味，3D Ice Pop Pro Max 会同步更换外壳与冰芯的颜色、光线与情绪。</p></Reveal>
      <div className="dark-flavor-grid">
        {FLAVORS.map((item, i) => (
          <Reveal key={item.id} delay={i * 70}>
            <button className={'dark-flavor-card' + (flavor.id === item.id ? ' active' : '')} style={{ '--accent': item.color }} onClick={() => setFlavor(item)}>
              <span className="dark-swatch" />
              <strong>{item.name}<em>{item.en}</em></strong>
              <small>{item.note}</small>
              <i>{item.spec} · 选择 →</i>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function LifeAds() {
  const ads = [
    {
      flip: false,
      img: 'images/icepop-ad-white-web.webp',
      title: '冰感，随时上桌。',
      text: '广告不是生活抓拍。是一支 Ice Pop Pro Max 被郑重地举到镜头前，轮廓光沿着冰晶边缘划出一道线。',
      params: ['金属哑光外壳', '-18°C 专业冷链', '五层冰晶结构'],
    },
    {
      flip: true,
      img: 'images/icepop-ad-black-web.webp',
      title: '一支冰，一个瞬间。',
      text: '黑暗里，冷调光落在冰面与脸庞之间。产品是主角，留白是呼吸，情绪在克制中展开。',
      params: ['果肉冰芯', '抗融冰层', '可降解冰感铝箔'],
    },
    {
      flip: false,
      img: 'images/icepop-ad-child-web.webp',
      title: '童心，也有旗舰味。',
      text: '孩子把冰棒举到镜头前，笑容是唯一不需要后期调色的高光。',
      params: ['冰芯五层晶格', '安全冰感涂层', '可降解冰感铝箔'],
    },
  ]
  return (
    <section className="appendix section-white" id="life">
      {ads.map((ad) => (
        <Reveal key={ad.title}>
          <div className={'mag-ad' + (ad.flip ? ' flip' : '')}>
            <div className="mag-copy">
              <p className="eyebrow light">生活方式 · 广告</p>
              <h2 className="mag-title">{ad.title}</h2>
              <p className="mag-text">{ad.text}</p>
              <ul className="mag-params">
                {ad.params.map((param) => <li key={param}>{param}</li>)}
              </ul>
            </div>
            <figure className="mag-photo">
              <img src={ad.img} alt={ad.title} loading="lazy" decoding="async" />
            </figure>
          </div>
        </Reveal>
      ))}
    </section>
  )
}

function Specs() {
  const rows = [
    ['名称', 'Ice Pop Pro Max · 旗舰版'],
    ['尺寸', '120 × 38 × 12 mm'],
    ['重量', '85 g'],
    ['冰层', '五层晶格结构'],
    ['外壳', '金属哑光 · 抗融冰层'],
    ['冰芯', '果肉冰芯'],
    ['口味', '红莓 / 青柠 / 蓝莓 / 紫葡萄'],
    ['温度', '-18°C 专业冷链'],
    ['常温保持', '12 分钟不软塌'],
    ['包装', '可降解冰感铝箔 · 防融快递盒'],
    ['认证', 'ISO 22000 食品安全'],
    ['产地', '中国 · 冰感工坊'],
  ]
  return (
    <section className="appendix section-white" id="specs">
      <Reveal><p className="eyebrow light">规格</p></Reveal>
      <Reveal delay={80}><h2 className="light-h2">Ice Pop Pro Max 技术规格。</h2></Reveal>
      <div className="spec-grid">
        {rows.map(([k, v], i) => <Reveal key={k} delay={i * 30}><div className="spec-row"><span>{k}</span><strong>{v}</strong></div></Reveal>)}
      </div>
    </section>
  )
}

function Buy() {
  const tiers = [
    { name: '单支装', price: '¥16', per: '单支 · 冷链直送', feats: ['自选口味', '冰感铝箔包装', '下单 48 小时内发出'], featured: false },
    { name: '六支装', price: '¥79', per: '平均 ¥13.2/支', feats: ['可混搭四口味', '加赠冰感贴纸', '冷链优先发货'], featured: true },
    { name: '冰感礼盒', price: '¥158', per: '六支 + 冰感礼袋', feats: ['附冰感卡片', '节日送礼首选', '定制祝福语可备注'], featured: false },
  ]
  return (
    <section className="appendix section-light" id="buy">
      <Reveal><p className="eyebrow light">选购</p></Reveal>
      <Reveal delay={80}><h2 className="light-h2">选择你的 Ice Pop Pro Max。</h2></Reveal>
      <div className="tier-grid">
        {tiers.map((t, i) => <Reveal key={t.name} delay={i * 80}><div className={'tier-card' + (t.featured ? ' featured' : '')}><h3>{t.name}</h3><div className="price">{t.price}</div><p>{t.per}</p><ul className="tier-feats">{t.feats.map((f) => <li key={f}>{f}</li>)}</ul><button className="primary blue">加入购物袋</button></div></Reveal>)}
      </div>
    </section>
  )
}

export default function App() {
  const [flavor, setFlavor] = useState(FLAVORS[0])
  const [introDone, setIntroDone] = useState(false)
  const lenisRef = useRef(null)
  const onIntroDone = useCallback(() => setIntroDone(true), [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })
    lenisRef.current = lenis
    let raf = 0
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [])

  // Momentum-based parallax: elements carry data-speed (0.8x = deeper product,
  // 1.2x = closer background typography). translateY is driven per frame so the
  // layers move at subtly different velocities, giving the page physical weight.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-speed]'))
    if (!els.length) return undefined
    els.forEach((el) => { el.style.willChange = 'transform' })
    let raf = 0
    const apply = () => {
      raf = 0
      const vh = window.innerHeight
      for (const el of els) {
        const r = el.getBoundingClientRect()
        const center = r.top + r.height / 2 - vh / 2
        const speed = Number.parseFloat(el.dataset.speed) || 1
        const delta = Math.max(-90, Math.min(90, center * (1 - speed)))
        el.style.transform = `translate3d(0, ${delta.toFixed(2)}px, 0)`
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply) }
    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const scrollTo = (selector) => {
    const target = document.querySelector(selector)
    if (target) lenisRef.current?.scrollTo(target, { offset: 0, duration: 1.6 })
  }

  return (
    <div className="site-dark">
      <AmbientShader flavor={flavor.id} />
      <Nav scrollTo={scrollTo} />
      <main>
        <IntroHero flavor={flavor} onDone={onIntroDone} />
        <Divider word="冰感" en="THE COLD SENSATION" />
        <BlackHero flavor={flavor} />
        <Divider word="工艺" en="THE CRAFT" speed="1.2" />
        <Detail />
        <Divider word="口味" en="THE FLAVORS" />
        <Flavors flavor={flavor} setFlavor={setFlavor} />
        <Specs />
        <LifeAds />
        <Buy />
      </main>
      <footer className="footer-light">
        <p>Ice Pop Pro Max · 旗舰冰感系列 · 冰感工坊 · 中国制造</p>
        <p>客服 400-860-2026 · 冷链直送 · © 2026 Ice Pop。以产品发布级设计语言演绎。</p>
      </footer>
    </div>
  )
}
