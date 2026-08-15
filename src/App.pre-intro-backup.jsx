import { useEffect, useRef, useState } from 'react'
import Lenis from './vendor/lenis.mjs'
import ProductCanvas from './components/ProductCanvas.jsx'

const FLAVORS = [
  { id: 'ruby', name: '????', color: '#e8454f', note: '?????????????', spec: '5 ??? ? ??????' },
  { id: 'lime', name: '????', color: '#a8d832', note: '???????????', spec: '5 ??? ? ??????' },
  { id: 'ocean', name: '????', color: '#2fb9e0', note: '????????????', spec: '5 ??? ? ??????' },
  { id: 'grape', name: '?????', color: '#5f4ad1', note: '????????????', spec: '5 ??? ? ??????' },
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
        <a className="gnav-logo" href="#overview" onClick={(e) => go(e, '#overview')}>?? ? Ice Pop</a>
        <ul className="gnav-menu">
          <li><a href="#overview" onClick={(e) => go(e, '#overview')}>??</a></li>
          <li><a href="#detail" onClick={(e) => go(e, '#detail')}>??</a></li>
          <li><a href="#flavors" onClick={(e) => go(e, '#flavors')}>??</a></li>
          <li><a href="#specs" onClick={(e) => go(e, '#specs')}>??</a></li>
        </ul>
        <a className="gnav-buy" href="#buy" onClick={(e) => go(e, '#buy')}>??</a>
      </div>
    </nav>
  )
}

function BlackHero({ flavor }) {
  const go = (e, sel) => { e.preventDefault(); document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <section className="black-hero" id="overview">
      <div className="hero-copy">
        <p className="eyebrow dark">?? Ice Pop ? ????</p>
        <h1 className="dark-h1">???<br />?????</h1>
        <p className="dark-sub">?????? ? ???? ? ?????????<br />?????Ice Pop ????????????????</p>
        <div className="hero-cta">
          <a className="primary white" href="#detail" onClick={(e) => go(e, '#detail')}>???? <span>?</span></a>
        </div>
        <div className="scroll-cue"><span>?????Ice Pop ????</span><i /></div>
      </div>
      <div className="hero-stage dark-stage">
        <div className="stage-glow" />
        <ProductCanvas flavor={flavor.id} dark scroll={{ from: 0.18, to: 1.35, turn: Math.PI * 1.7, zoom: 3.6, tilt: 0.24 }} />
        <div className="stage-hint dark-hint">???? ? ???? ? ??????</div>
      </div>
    </section>
  )
}

function Detail() {
  const items = [
    { title: '????', text: '?????????????????????' },
    { title: '?????', text: '?????????????????' },
    { title: '???', text: '????????????????????' },
  ]
  return (
    <section className="black-detail" id="detail">
      <div className="detail-stage">
        <ProductCanvas flavor="ruby" dark moment={1} />
      </div>
      <div className="detail-copy">
        <Reveal><p className="eyebrow dark">?? ? ????</p></Reveal>
        <Reveal delay={80}><h2 className="dark-h2">????<br />????????</h2></Reveal>
        <div className="material-list">
          {items.map((item, i) => <Reveal key={item.title} delay={i * 70}><div className="material-item"><strong>{item.title}</strong><span>{item.text}</span></div></Reveal>)}
        </div>
      </div>
    </section>
  )
}

function Flavors({ flavor, setFlavor }) {
  return (
    <section className="black-flavors" id="flavors">
      <Reveal><p className="eyebrow dark">????</p></Reveal>
      <Reveal delay={80}><h2 className="dark-h2">????????</h2></Reveal>
      <Reveal delay={140}><p className="dark-sub">???????? 3D Ice Pop ???????????</p></Reveal>
      <div className="dark-flavor-grid">
        {FLAVORS.map((item, i) => (
          <Reveal key={item.id} delay={i * 70}>
            <button className={'dark-flavor-card' + (flavor.id === item.id ? ' active' : '')} style={{ '--accent': item.color }} onClick={() => setFlavor(item)}>
              <span className="dark-swatch" />
              <strong>{item.name}</strong>
              <small>{item.note}</small>
              <i>{item.spec}</i>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Specs() {
  const rows = [
    ['??', '???? ? ???? ? ????'],
    ['??', '???? ? ??????'],
    ['??', '?? / ?? / ?? / ???'],
    ['??', '-18?C ??????'],
    ['??', '??????? ? ?????'],
    ['??', '?? ? ????'],
  ]
  return (
    <section className="appendix section-white" id="specs">
      <Reveal><p className="eyebrow light">??</p></Reveal>
      <Reveal delay={80}><h2 className="light-h2">Ice Pop ?????</h2></Reveal>
      <div className="spec-grid">
        {rows.map(([k, v], i) => <Reveal key={k} delay={i * 40}><div className="spec-row"><span>{k}</span><strong>{v}</strong></div></Reveal>)}
      </div>
    </section>
  )
}

function Buy() {
  const tiers = [
    { name: 'Ice Pop ???', price: '?12', per: '?? ? ????', featured: false },
    { name: 'Ice Pop ???', price: '?59', per: '?? ?9.8/?', featured: true },
    { name: '????', price: '?128', per: '?? + ????', featured: false },
  ]
  return (
    <section className="appendix section-light" id="buy">
      <Reveal><p className="eyebrow light">??</p></Reveal>
      <Reveal delay={80}><h2 className="light-h2">???? Ice Pop?</h2></Reveal>
      <div className="tier-grid">
        {tiers.map((t, i) => <Reveal key={t.name} delay={i * 80}><div className={'tier-card' + (t.featured ? ' featured' : '')}><h3>{t.name}</h3><div className="price">{t.price}</div><p>{t.per}</p><button className="primary blue">?????</button></div></Reveal>)}
      </div>
    </section>
  )
}

export default function App() {
  const [flavor, setFlavor] = useState(FLAVORS[0])
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 3),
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

  const scrollTo = (selector) => {
    const target = document.querySelector(selector)
    if (target) lenisRef.current?.scrollTo(target, { offset: 0, duration: 1.5 })
  }

  return (
    <div className="site-dark">
      <Nav scrollTo={scrollTo} />
      <main>
        <BlackHero flavor={flavor} />
        <Detail />
        <Flavors flavor={flavor} setFlavor={setFlavor} />
        <Specs />
        <Buy />
      </main>
      <footer className="footer-light">
        <p>Ice Pop ? ??????</p>
        <p>? 2026 Ice Pop ? ????????????</p>
      </footer>
    </div>
  )
}
