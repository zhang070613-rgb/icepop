import { useEffect, useRef, useState } from 'react'
import { IcIce, IcSearch, IcBag, IcChip, IcWatch, IcMusicNote, IcChevron } from './components/icons.jsx'

/* ---------- Reveal: scroll-triggered animation ---------- */
function Reveal({ children, className = '', delay = 0, scale = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('visible')
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`${scale ? 'reveal-scale' : 'reveal'} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/* ---------- Parallax: scroll-driven translate/scale ---------- */
function useParallax(strength = 0.35) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const vh = window.innerHeight
        const p = (r.top + r.height / 2 - vh / 2) / vh
        el.style.transform = `translateY(${p * strength * -100}px)`
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [strength])
  return ref
}

/* ---------- Global nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={'gnav' + (scrolled ? ' scrolled' : '')}>
      <div className="gnav-inner">
        <a className="gnav-logo" href="#top">
          <IcIce size={20} />
          icepop
        </a>
        <ul className="gnav-menu">
          <li><a href="#overview">概览</a></li>
          <li><a href="#design">设计</a></li>
          <li><a href="#champions">冠军系列</a></li>
          <li><a href="#gallery">灵感库</a></li>
          <li><a href="#pricing">价格</a></li>
          <li><a href="#support">支持</a></li>
        </ul>
        <div className="gnav-actions">
          <button aria-label="搜索"><IcSearch size={17} /></button>
          <button aria-label="购物袋"><IcBag size={17} /></button>
        </div>
      </div>
    </nav>
  )
}

/* ---------- Hero ---------- */
function Hero() {
  const artRef = useParallax(0.4)
  return (
    <section className="hero" id="top">
      <div className="hero-eyebrow">全新 icepop 16 Pro</div>
      <Reveal>
        <h1>冰感，从内到外。</h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="hero-sub">
          全新冰晶工艺机身，A18 冰感芯片，一块会呼吸的屏幕。
          为你的灵感而生，让每一次滑动都如冰川般顺滑。
        </p>
      </Reveal>
      <Reveal delay={220}>
        <div className="hero-links">
          <a href="#design">了解更多 &gt;</a>
          <a href="#pricing">购买 &gt;</a>
        </div>
      </Reveal>
      <div className="hero-art" ref={artRef}>
        <div className="hero-phone">
          <div className="screen-glow" />
        </div>
      </div>
      <div className="hero-meta">
        <span>❄️ 冰晶工艺</span>
        <span>⚡ A18 芯片</span>
        <span>🖥 冰川 ProMotion 屏幕</span>
      </div>
    </section>
  )
}

/* ---------- Dark chip section ---------- */
function ChipSection() {
  const chipRef = useParallax(-0.25)
  return (
    <section className="section section-dark" id="design">
      <div className="section-head">
        <Reveal>
          <h2>A18 冰感芯片。</h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="sub">
            5 纳米级冰晶制程，性能提升 40%，功耗降低 30%。
            冰，不只是外观，更是速度。
          </p>
        </Reveal>
      </div>
      <div className="chip-visual" ref={chipRef}>
        <Reveal scale>
          <div className="chip">
            <div className="chip-inner">
              <IcChip size={120} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Champions ---------- */
const champions = [
  { name: '哈兰德', tag: '冰感先锋', img: 'images/haaland.jpg' },
  { name: '恩佐', tag: '冰感中场', img: 'images/enzo.jpg' },
  { name: '贝林厄姆', tag: '冰感引擎', img: 'images/bellingham.jpg' },
  { name: '凯恩', tag: '冰感射手', img: 'images/kane.jpg' },
  { name: '卡塞米罗', tag: '冰感壁垒', img: 'images/casemiro.jpg' },
  { name: '马丁内利', tag: '冰感速度', img: 'images/martinelli.jpg' },
]

function Champions() {
  return (
    <section className="champions section" id="champions">
      <div className="section-head">
        <Reveal><h2>冰感冠军系列。</h2></Reveal>
        <Reveal delay={120}>
          <p className="sub">当赛场的热血遇上冰感工艺，六位冠军，六种冰的形态。</p>
        </Reveal>
      </div>
      <div className="champ-grid">
        {champions.map((c, i) => (
          <Reveal key={c.name} delay={i * 90}>
            <div className="champ-card">
              <img src={c.img} alt={c.name} loading="lazy" />
              <span className="champ-tag">{c.tag}</span>
              <span className="champ-name">{c.name}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Gallery ---------- */
function Gallery() {
  const items = Array.from({ length: 11 }, (_, i) => `images/gallery${i + 1}.jpg`)
  const [open, setOpen] = useState(null)
  return (
    <section className="gallery" id="gallery">
      <Reveal><h2>冰感灵感库。</h2></Reveal>
      <Reveal delay={120}><p className="sub">每一张，都是为 icepop 定制的冰感美学。</p></Reveal>
      <div className="gallery-track">
        {items.map((src, i) => (
          <Reveal key={src} delay={(i % 4) * 80}>
            <div className="gallery-item" onClick={() => setOpen(src)}>
              <img src={src} alt={`灵感 ${i + 1}`} loading="lazy" />
            </div>
          </Reveal>
        ))}
      </div>
      {open && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <img src={open} alt="预览" />
        </div>
      )}
    </section>
  )
}

/* ---------- Products ---------- */
function Products() {
  return (
    <section className="products" id="products">
      <div className="product-grid">
        <Reveal>
          <div className="product-card dark">
            <h3>icepop Watch</h3>
            <p>冰感随行，腕上冰川。</p>
            <div className="links"><a href="#pricing">了解更多 &gt;</a></div>
            <div className="visual">
              <div className="pwatch"><IcWatch size={80} /></div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={140}>
          <div className="product-card ice">
            <h3>icepop Air</h3>
            <p>降噪，冷得彻底。</p>
            <div className="links"><a href="#pricing">了解更多 &gt;</a></div>
            <div className="visual">
              <div className="pair"><IcMusicNote size={64} /></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Pricing ---------- */
const plans = [
  { name: 'icepop SE', price: '¥3,499', per: '起', feats: ['A16 冰感芯片', '6.1″ 冰川屏', '冰晶铝合金'], featured: false },
  { name: 'icepop 16 Pro', price: '¥7,999', per: '起', feats: ['A18 Pro 芯片', '6.3″ ProMotion 冰感屏', '钛金属冰晶机身', '冰川影像系统'], featured: true },
  { name: 'icepop Pro Max', price: '¥9,999', per: '起', feats: ['A18 Pro 芯片', '6.9″ ProMotion 冰感屏', '超长续航'], featured: false },
]

function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="section-head">
        <Reveal><h2>选择你的 icepop。</h2></Reveal>
        <Reveal delay={120}><p className="sub">三款冰感旗舰，总有一款适合你。</p></Reveal>
      </div>
      <div className="price-grid">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 110}>
            <div className={'price-card' + (p.featured ? ' featured' : '')}>
              <div className="plan">{p.name}</div>
              <div className="amount">{p.price}</div>
              <div className="per">{p.per}</div>
              <ul>
                {p.feats.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a className="price-btn" href="#top">购买</a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="footer" id="support">
      <div className="footer-inner">
        <div className="footer-links">
          <div className="footer-col">
            <h4>选购及了解</h4>
            <a href="#top">icepop 16 Pro</a>
            <a href="#products">icepop Watch</a>
            <a href="#products">icepop Air</a>
            <a href="#pricing">价格</a>
          </div>
          <div className="footer-col">
            <h4>服务</h4>
            <a href="#support">冰感支持</a>
            <a href="#support">以旧换新</a>
            <a href="#support">分期付款</a>
          </div>
          <div className="footer-col">
            <h4>关于 icepop</h4>
            <a href="#design">设计理念</a>
            <a href="#champions">冠军系列</a>
            <a href="#gallery">灵感库</a>
          </div>
          <div className="footer-col">
            <h4>开发者</h4>
            <a href="#top">icepop OS</a>
            <a href="#top">A18 芯片</a>
            <a href="#top">开发者计划</a>
          </div>
        </div>
        <div className="footer-note">
          <p>本网站由 Codex（DeepSeek v4 驱动）设计制作 · 灵感来源于 Apple 官网的设计逻辑。</p>
          <p>价格仅为展示示例。更多购买方式请咨询 icepop 冰感专卖店。</p>
          <p>Copyright © 2026 icepop Inc. 保留所有权利。</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ChipSection />
        <Champions />
        <Gallery />
        <Products />
        <Pricing />
      </main>
      <Footer />
    </>
  )
}
