import StatusBar from '../components/StatusBar.jsx'
import { IcWeather, IcWaves } from '../components/icons.jsx'

const hours = [
  { t: '现在', v: '26°', w: '☀️' }, { t: '14时', v: '27°', w: '🌤' }, { t: '15时', v: '28°', w: '🌤' },
  { t: '16时', v: '27°', w: '⛅' }, { t: '17时', v: '26°', w: '🌥' }, { t: '18时', v: '25°', w: '🌙' },
  { t: '19时', v: '24°', w: '🌙' }, { t: '20时', v: '23°', w: '🌙' },
]

const days = [
  { d: '今天', w: '晴间多云', hi: 29, lo: 21, icon: '☀️' },
  { d: '周四', w: '多云', hi: 28, lo: 22, icon: '⛅' },
  { d: '周五', w: '阵雨', hi: 26, lo: 21, icon: '🌧' },
  { d: '周六', w: '小雨转多云', hi: 25, lo: 20, icon: '🌦' },
  { d: '周日', w: '晴', hi: 30, lo: 22, icon: '☀️' },
  { d: '周一', w: '晴间多云', hi: 31, lo: 23, icon: '🌤' },
  { d: '周二', w: '多云转阴', hi: 28, lo: 22, icon: '☁️' },
]

export default function WeatherApp({ dark }) {
  return (
    <div className="app-window weather-app">
      <StatusBar dark={false} />
      <div className="app-scroll weather-scroll">
        <div className="weather-hero">
          <div className="weather-loc">上海</div>
          <div className="weather-temp">26°</div>
          <div className="weather-desc">晴间多云</div>
          <div className="weather-range">最高 29° · 最低 21°</div>
        </div>

        <div className="weather-panel">
          <div className="hourly-scroll">
            {hours.map((h) => (
              <div className="hour-cell" key={h.t}>
                <span>{h.t}</span>
                <b>{h.w}</b>
                <span>{h.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="weather-panel">
          <div className="weather-card-title"><IcWaves size={16} /> 10 天预报</div>
          {days.map((d) => (
            <div className="day-row" key={d.d}>
              <span className="day-name">{d.d}</span>
              <span className="day-icon">{d.icon}</span>
              <span className="day-desc">{d.w}</span>
              <span className="day-hi">{d.hi}°</span>
              <span className="day-lo">{d.lo}°</span>
            </div>
          ))}
        </div>

        <div className="weather-panel weather-extra">
          <div>
            <span>体感温度</span>
            <b>27°</b>
          </div>
          <div>
            <span>湿度</span>
            <b>58%</b>
          </div>
          <div>
            <span>风力</span>
            <b>东南风 2 级</b>
          </div>
          <div>
            <span>紫外线</span>
            <b>中等</b>
          </div>
        </div>
      </div>
    </div>
  )
}
