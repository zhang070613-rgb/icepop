import { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import {
  IcUser, IcHome, IcExplore, IcBell, IcPlus, IcHeart, IcComment, IcShare,
  IcSparkles, IcWaves, IcIce, IcSearch, IcChevronLeft,
} from '../components/icons.jsx'

const feeds = [
  {
    id: 1, tab: '为你', grad: 'linear-gradient(135deg,#0ea5e9,#6366f1 55%,#a855f7)',
    tag: '灵感', title: '海盐冰橙气泡水', text: '下班后的五分钟仪式感：半颗橙子、一勺海盐、满杯冰块，气泡在杯壁跳舞。这个夏天的快乐就是这么简单。',
    likes: 1284, comments: 216, time: '2 小时前',
  },
  {
    id: 2, tab: '为你', grad: 'linear-gradient(135deg,#22d3ee,#0ea5e9 60%,#3b82f6)',
    tag: '壁纸', title: '今日冰蓝渐变壁纸', text: '把整个夏天装进屏幕。4K 冰感渐变，锁屏和主屏都好看。保存即用，壁纸库每天更新。',
    likes: 862, comments: 104, time: '4 小时前',
  },
  {
    id: 3, tab: '关注', grad: 'linear-gradient(135deg,#818cf8,#c084fc 60%,#e879f9)',
    tag: '冰感榜', title: '本周冰感指数 Top 10', text: '社区票选出炉：极简冰感桌面、冰川蓝穿搭、薄荷绿收纳……你上榜了吗？点开查看完整榜单。',
    likes: 2305, comments: 388, time: '6 小时前',
  },
  {
    id: 4, tab: '冰感榜', grad: 'linear-gradient(135deg,#34d399,#22d3ee 55%,#38bdf8)',
    tag: '教程', title: '五分钟布置冰感桌面', text: '壁纸 → 小组件 → 图标排序，三步让你的 iPhone 主页降温 5°C。清凉一夏，从桌面开始。',
    likes: 541, comments: 63, time: '昨天',
  },
]

const exploreItems = [
  { id: 'e1', name: '极简冰感', count: '12.4k 帖子', grad: 'linear-gradient(135deg,#7dd3fc,#0ea5e9)' },
  { id: 'e2', name: '冰川蓝穿搭', count: '8.1k 帖子', grad: 'linear-gradient(135deg,#93c5fd,#6366f1)' },
  { id: 'e3', name: '夏日冰饮', count: '15.7k 帖子', grad: 'linear-gradient(135deg,#6ee7b7,#0d9488)' },
  { id: 'e4', name: '清凉桌面', count: '6.3k 帖子', grad: 'linear-gradient(135deg,#a5f3fc,#0891b2)' },
  { id: 'e5', name: '薄荷之夜', count: '3.9k 帖子', grad: 'linear-gradient(135deg,#99f6e4,#14b8a6)' },
  { id: 'e6', name: '冰感音乐', count: '5.2k 帖子', grad: 'linear-gradient(135deg,#c4b5fd,#8b5cf6)' },
]

const notifyItems = [
  { id: 'n1', icon: <IcHeart size={18} />, text: '小冰 和 48 人赞了你的帖子', time: '10 分钟前', hot: true },
  { id: 'n2', icon: <IcComment size={18} />, text: '阿蓝 评论了你：「好清爽！已保存壁纸」', time: '1 小时前' },
  { id: 'n3', icon: <IcUser size={18} />, text: '冰薄荷 关注了你', time: '3 小时前' },
  { id: 'n4', icon: <IcBell size={18} />, text: '本周冰感指数榜单已更新', time: '昨天' },
]

function FeedCard({ feed, dark }) {
  const [liked, setLiked] = useState(false)
  return (
    <div className="feed-card">
      <div className="feed-cover" style={{ background: feed.grad }}>
        <div className="feed-tag">{feed.tag}</div>
        <div className="feed-ice"><IcIce size={34} /></div>
        <div className="feed-time">{feed.time}</div>
      </div>
      <div className="feed-body">
        <h3>{feed.title}</h3>
        <p>{feed.text}</p>
        <div className="feed-actions">
          <button className={liked ? 'like on' : 'like'} onClick={() => setLiked(!liked)}>
            <IcHeart filled={liked} />
            <span>{liked ? feed.likes + 1 : feed.likes}</span>
          </button>
          <button className="feed-act"><IcComment /><span>{feed.comments}</span></button>
          <button className="feed-act"><IcShare /><span>分享</span></button>
        </div>
      </div>
    </div>
  )
}

export default function IcepopApp({ dark, onBack }) {
  const [tab, setTab] = useState('为你')
  const [bottom, setBottom] = useState('home')
  const filtered = tab === '为你' ? feeds.filter((f) => f.tab === '为你' || f.tab === '关注')
    : tab === '关注' ? feeds.filter((f) => f.tab === '关注')
    : feeds.filter((f) => f.tab === '冰感榜')

  return (
    <div className="app-window" data-theme={dark ? 'dark' : 'light'}>
      <StatusBar dark={!dark} />
      <div className="app-nav">
        <div className="nav-large">
          <h1 className="brand-title">icepop</h1>
          <button className="nav-action" aria-label="个人">
            <IcUser size={20} />
          </button>
        </div>
      </div>

      <div className="app-scroll">
        <div className="seg-wrap">
          <div className="seg">
            {['为你', '关注', '冰感榜'].map((t) => (
              <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {bottom === 'home' && (
          <div className="feed-list">
            {filtered.map((f) => (
              <FeedCard key={f.id} feed={f} dark={dark} />
            ))}
          </div>
        )}

        {bottom === 'explore' && (
          <div className="explore-grid">
            {exploreItems.map((e) => (
              <button className="explore-item" key={e.id}>
                <span className="explore-grad" style={{ background: e.grad }}><IcIce size={26} /></span>
                <span className="explore-name">{e.name}</span>
                <span className="explore-count">{e.count}</span>
              </button>
            ))}
          </div>
        )}

        {bottom === 'notify' && (
          <div className="notify-list">
            {notifyItems.map((n) => (
              <div className="notify-row" key={n.id}>
                <span className="notify-ico">{n.icon}</span>
                <div>
                  <p>{n.text}</p>
                  <time>{n.time}</time>
                </div>
                {n.hot && <span className="notify-dot" />}
              </div>
            ))}
          </div>
        )}

        {bottom === 'me' && (
          <div className="me-panel">
            <div className="me-card">
              <span className="me-avatar">家</span>
              <div className="me-info">
                <b>icepop 用户</b>
                <span>@icepop_daily · 冰感生活家</span>
              </div>
              <button className="me-edit">编辑</button>
            </div>
            <div className="me-stats">
              <div><b>128</b><span>帖子</span></div>
              <div><b>4.2k</b><span>关注者</span></div>
              <div><b>386</b><span>正在关注</span></div>
            </div>
          </div>
        )}

        {bottom === 'post' && (
          <div className="post-panel">
            <div className="post-box">
              <span className="post-grad" style={{ background: 'linear-gradient(135deg,#7dd3fc,#0ea5e9)' }}>
                <IcSparkles size={22} />
              </span>
              <div className="post-input" contentEditable suppressContentEditableWarning>
                分享你的冰感时刻…
              </div>
            </div>
            <div className="post-row">
              <button className="post-chip"><IcWaves size={16} /> 添加图片</button>
              <button className="post-chip"><IcSearch size={16} /> 添加标签</button>
              <button className="post-send">发布</button>
            </div>
          </div>
        )}
      </div>

      <div className="app-tabbar">
        <button className={'tab-item' + (bottom === 'home' ? ' active' : '')} onClick={() => setBottom('home')}>
          <IcHome size={22} /><span>首页</span>
        </button>
        <button className={'tab-item' + (bottom === 'explore' ? ' active' : '')} onClick={() => setBottom('explore')}>
          <IcExplore size={22} /><span>探索</span>
        </button>
        <button className={'tab-item' + (bottom === 'post' ? ' active' : '')} onClick={() => setBottom('post')}>
          <span className="post-plus"><IcPlus size={20} /></span><span>发布</span>
        </button>
        <button className={'tab-item' + (bottom === 'notify' ? ' active' : '')} onClick={() => setBottom('notify')}>
          <IcBell size={22} /><span>通知</span>
        </button>
        <button className={'tab-item' + (bottom === 'me' ? ' active' : '')} onClick={() => setBottom('me')}>
          <IcUser size={22} /><span>我的</span>
        </button>
      </div>
    </div>
  )
}
