// iOS SF Symbols inspired icon set — consistent 24x24, fill style, 2px stroke rounded

const S = ({ children, size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    {children}
  </svg>
)

export const IcSignal = () => (
  <svg width="18" height="12" viewBox="0 0 18 12">
    <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor" />
    <rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor" />
    <rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor" />
    <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity="0.35" />
  </svg>
)

export const IcWifi = () => (
  <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
    <path d="M8.5 9.8a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Z" transform="translate(0 -1.6)" />
    <path d="M4.6 7.9a5.5 5.5 0 0 1 7.8 0l-1.4 1.4a3.5 3.5 0 0 0-5 0L4.6 7.9Z" />
    <path d="M1 4.4a9.8 9.8 0 0 1 15 0l-1.4 1.4a7.8 7.8 0 0 0-12.2 0L1 4.4Z" />
  </svg>
)

export const IcBattery = ({ level = 0.82 }) => (
  <span className="sb-battery">
    <i style={{ width: `${Math.round(level * 100)}%` }} />
  </span>
)

export const IcLock = ({ size = 22 }) => (
  <S size={size}>
    <path d="M12 2a5 5 0 0 0-5 5v3H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H17V7a5 5 0 0 0-5-5Zm-3 5a3 3 0 1 1 6 0v3H9V7Z" />
  </S>
)

export const IcFlash = () => (
  <S size={20}>
    <path d="M7 2h8l-3 7h4L7 22l3-9H6l1-11Z" />
  </S>
)

export const IcCamera = () => (
  <S size={20}>
    <path d="M9.5 3.5 8 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3l-1.5-2.5h-5ZM12 9a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />
  </S>
)

export const IcChevron = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chevron">
    <path d="m4.5 2.5 4.5 4.5-4.5 4.5" />
  </svg>
)

export const IcBack = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
    <path d="M16 4 7 13l9 9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const IcChevronLeft = () => (
  <svg width="9" height="18" viewBox="0 0 9 18" fill="none">
    <path d="M7.5 1.5 1 9l6.5 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const IcPlus = () => (
  <S size={22}>
    <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5Z" />
  </S>
)

export const IcSearch = () => (
  <S size={20}>
    <path d="M10.5 3a7.5 7.5 0 1 0 4.6 13.4l4.2 4.3 1.4-1.4-4.3-4.2A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z" />
  </S>
)

export const IcGear = () => (
  <S size={22}>
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm-1.1-6.7 1.1.2 1.1-.2 1.4 2.3 2.4-.8.8 2.4 2.3 1.4-1.2 2 1.2 2-2.3 1.4-.8 2.4-2.4-.8-1.4 2.3-1.1-.2-1.1.2-1.4-2.3-2.4.8-.8-2.4-2.3-1.4 1.2-2-1.2-2 2.3-1.4.8-2.4 2.4.8 1.4-2.3Z" />
  </S>
)

export const IcMusic = () => (
  <S size={22}>
    <path d="M9 4.5a1 1 0 0 1 .76-.97l8-2A1 1 0 0 1 19 2.5v11.3a3.4 3.4 0 1 1-2-3.1V6.3l-6 1.5v8.5a3.4 3.4 0 1 1-2-3.1V4.5Z" />
  </S>
)

export const IcPhotos = () => (
  <S size={22}>
    <path d="M4 3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h1l13-14h-3L7 19h13a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H4Zm3.5 4.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Z" transform="translate(0.5 0)" />
  </S>
)

export const IcMessage = () => (
  <S size={22}>
    <path d="M12 3C6.9 3 3 6.3 3 10.5c0 2.3 1.2 4.3 3.1 5.7L5.4 21l4.6-2.5c.6.1 1.3.2 2 .2 5.1 0 9-3.3 9-7.5S17.1 3 12 3Z" />
  </S>
)

export const IcWeather = () => (
  <S size={22}>
    <circle cx="12" cy="7" r="4.2" />
    <path d="M9.2 15a4.6 4.6 0 0 0 9.1.9A3.8 3.8 0 0 0 20 13.5a3.9 3.9 0 0 0-3.2-3.8 5.4 5.4 0 0 0-10.4.7A3.4 3.4 0 0 0 7 16.9h2.2" />
  </S>
)

export const IcCalendar = () => (
  <S size={22}>
    <path d="M7 2v2.5h2V2h6v2.5h2V2h1.5A2.5 2.5 0 0 1 21 4.5v14a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-14A2.5 2.5 0 0 1 5.5 2H7Zm-2 8v8.5h14V10H5Z" />
  </S>
)

export const IcMap = () => (
  <S size={22}>
    <path d="m12 2 3.2 1.6 4.8-1.5a1 1 0 0 1 1.3.94V18.6a1 1 0 0 1-.7.96l-5 1.6-3.6-1.8-4.8 1.8a1 1 0 0 1-1.3-.94V5.4a1 1 0 0 1 .7-.96l4.6-1.5L12 2Zm0 2.3L9.5 5.5v13l2.5-1v-13.2Zm2 1v13.2l2.5-1V4.3L14 5.3ZM7 5.3 5.5 5.8v13l1.5-.6V5.3Z" transform="translate(0.5 1)" />
  </S>
)

export const IcNote = () => (
  <S size={22}>
    <path d="M6 2h9l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 1.5V7h3.5L14 3.5Z" />
  </S>
)

export const IcAppStore = () => (
  <S size={22}>
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-5.6 14.6 1.2-2.2h4.9l1.2 2.2H9.4l-.7 1.3a1 1 0 1 1-1.7-.9l.4-.4Zm.5-3.6 2.5-4.5 1.3 2.3-1.3 2.2H6.9Zm3.7-6.7 1-1.8a1 1 0 0 1 1.7 1l-.5.8H10.6Zm4.6 1.2 3.9 6.6-1.4 2.6-2.6-4.5-1.3-2.3 1.4-2.4Z" />
  </S>
)

export const IcClock = () => (
  <S size={22}>
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-.5 2h1v6.2l4.3 2.6-.6 1-4.7-2.8V6Z" />
  </S>
)

export const IcPhone = () => (
  <S size={22}>
    <path d="M6.6 2.2a1.6 1.6 0 0 1 1.5.4l2.6 2.6a1.7 1.7 0 0 1 0 2.4L9.4 9a14 14 0 0 0 5.6 5.6l1.4-1.3a1.7 1.7 0 0 1 2.4 0l2.6 2.6a1.7 1.7 0 0 1 .4 1.5c-.3 1.4-1 2.8-2.1 3.7-1.2 1-3.3 1.2-4.5.4A22 22 0 0 1 5 13.6c-.8-1.2-.6-3.3.4-4.5.9-1.1 2.3-1.8 3.7-2.1a1.6 1.6 0 0 1 1.5.4l.4.4.4-1.8-1.4-1.4a1.7 1.7 0 0 1 0-2.4l.7-.9Z" transform="translate(1.5 0)" />
  </S>
)

export const IcMail = () => (
  <S size={22}>
    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.4 2L12 12.4 19.6 7H4.4Z" />
  </S>
)

export const IcSafari = () => (
  <S size={22}>
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm.4 4.2 3.9 6.4-6.4 3.9a.7.7 0 0 1-1-.3l-1.6-5.2 5.2-3.9a.7.7 0 0 1 .9.1Zm-2 6.3 3.2 1 1-3.2-3.2-1-1 3.2Z" transform="translate(0.5 0.5)" />
  </S>
)

export const IcHome = () => (
  <S size={22}>
    <path d="M12 3.4 20 11h-2v9h-4v-6h-4v6H6v-9H4l8-7.6Z" />
  </S>
)

export const IcExplore = () => (
  <S size={22}>
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <circle cx="12" cy="12" r="2.4" />
  </S>
)

export const IcBell = () => (
  <S size={22}>
    <path d="M12 2a6 6 0 0 1 6 6v4.5l1.7 3.4a.8.8 0 0 1-.7 1.1H5a.8.8 0 0 1-.7-1.1L6 12.5V8a6 6 0 0 1 6-6Zm-2.5 16h5a2.5 2.5 0 0 1-5 0Z" />
  </S>
)

export const IcUser = () => (
  <S size={22}>
    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c0-3.3 3-5.5 7-5.5s7 2.2 7 5.5v.5H5v-.5Z" />
  </S>
)

export const IcHeart = ({ filled = true }) => (
  <S size={20}>
    <path d="M12 20.3 4.7 13a5 5 0 0 1 0-7.1 5.1 5.1 0 0 1 7.3 0l0 .1.6.6.6-.6a5.1 5.1 0 0 1 7.3 0 5 5 0 0 1 0 7.1L12 20.3Z" fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"} strokeWidth="1.8" />
  </S>
)

export const IcComment = () => (
  <S size={20}>
    <path d="M12 4a9 9 0 0 1 9 9c0 4.4-3.6 8-8.3 8H9.4l-5.2 3 1.6-3.4A8.4 8.4 0 0 1 3 13c0-5 4-9 9-9Z" />
  </S>
)

export const IcShare = () => (
  <S size={20}>
    <path d="M12 2.5 6.5 8l1.4 1.4L11 6.3V16h2V6.3l3.1 3.1L17.5 8 12 2.5ZM4 11v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8h-2v6H6v-6H4Z" transform="translate(0 1.5)" />
  </S>
)

export const IcPlay = () => (
  <S size={22}>
    <path d="M7 4.3c0-1 1.1-1.6 2-1.1l11 6.7c.9.5.9 1.7 0 2.2L9 18.8c-.9.5-2-.1-2-1.1V4.3Z" />
  </S>
)

export const IcPause = () => (
  <S size={22}>
    <path d="M7 4h3v16H7V4Zm7 0h3v16h-3V4Z" />
  </S>
)

export const IcForward = () => (
  <S size={22}>
    <path d="M4 4.3c0-1 1.1-1.6 2-1.1l11 6.7c.9.5.9 1.7 0 2.2L6 18.8c-.9.5-2-.1-2-1.1V4.3Zm12.5 0H18v15h-1.5V4.3Z" />
  </S>
)

export const IcBackward = () => (
  <S size={22}>
    <path d="M20 4.3c0-1-1.1-1.6-2-1.1L7 9.9c-.9.5-.9 1.7 0 2.2l11 6.7c.9.5 2-.1 2-1.1V4.3ZM7.5 4.3H6v15h1.5v-15Z" />
  </S>
)

export const IcVolume = () => (
  <S size={20}>
    <path d="M4 9v6h3l5 4V5L7 9H4Z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </S>
)

export const IcBrightness = () => (
  <S size={20}>
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </S>
)

export const IcPlane = () => (
  <S size={22}>
    <path d="M21.5 3.3 20.7 2.5a1 1 0 0 0-1.1-.2L3.7 9.3a1 1 0 0 0 .1 1.9l6.6 1.5 4 4 1.5 6.6a1 1 0 0 0 1.9.1l7-15.9a1 1 0 0 0-.3-1.2Z" />
  </S>
)

export const IcBluetooth = () => (
  <S size={22}>
    <path d="m12 2 6.5 7.5-4.5 2.5 4.5 2.5L12 22v-8.6L7.5 17 6 15.5 10.4 12 6 8.5 7.5 7 12 10.6V2Zm-2 3.2v3.5L8.4 7.1 10 5.2Zm4 0 1.6 1.9-1.6 1.3V5.2Zm-4 10.1v3.5l1.6-1.9-1.6-1.6Zm4 0-1.6 1.6 1.6 1.9v-3.5Z" />
  </S>
)

export const IcCellular = () => (
  <S size={22}>
    <path d="M3 19h2v-6H3v6Zm5-2h2v-8H8v8Zm5-2h2V5h-2v10Zm5-2h2V2h-2v13Z" />
  </S>
)

export const IcMoon = () => (
  <S size={22}>
    <path d="M20.6 13.8A8.5 8.5 0 0 1 10.2 3.4 8.8 8.8 0 1 0 20.6 13.8Z" />
  </S>
)

export const IcSparkles = () => (
  <S size={18}>
    <path d="M12 3 13.8 8.2 19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM5 17l.9 2.1L8 20l-2.1.9L5 23l-.9-2.1L2 20l2.1-.9L5 17Zm12-9 .7 1.8 1.8.7-1.8.7L17 13l-.7-1.8-1.8-.7 1.8-.7L17 8Z" />
  </S>
)

export const IcMic = () => (
  <S size={18}>
    <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2Z" />
  </S>
)

export const IcSend = () => (
  <S size={18}>
    <path d="M3.4 20.4 22 12 3.4 3.6 3 10l11 2-11 2-.6 6.4Z" />
  </S>
)

export const IcFaceTime = () => (
  <S size={22}>
    <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h11A2.5 2.5 0 0 1 19 6.5v3.4l4-2.4v9l-4-2.4v3.4a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 3 17.5v-11Z" />
  </S>
)

export const IcIce = () => (
  <S size={26}>
    <path d="M12 2 4.5 7v10L12 22l7.5-5V7L12 2Zm-5.5 6.2L11 10v8.3l-4.5-3V8.2ZM13 18.3V10l4.5-1.8v8.1L13 18.3Zm-1-9.5L7.4 7 12 4.3 16.6 7 12 8.8Z" />
  </S>
)

export const IcWaves = () => (
  <S size={20}>
    <path d="M3 12c1.7 0 1.7-2 3.4-2S8.1 12 9.8 12s1.7-2 3.4-2 1.7 2 3.4 2 1.7-2 3.4-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M3 17c1.7 0 1.7-2 3.4-2s1.7 2 3.4 2 1.7-2 3.4-2 1.7 2 3.4 2 1.7-2 3.4-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
  </S>
)

export const IcDot = () => (
  <S size={22}>
    <circle cx="12" cy="12" r="3" />
  </S>
)

export const IcQuote = () => (
  <S size={20}>
    <path d="M10 7 8.5 5A6 6 0 0 0 3 11v5a3 3 0 0 0 3 3h3a3 3 0 0 0 3-3v-5a3 3 0 0 0-2-2.9ZM22 7l-1.5-2A6 6 0 0 0 15 11v5a3 3 0 0 0 3 3h3a3 3 0 0 0 3-3v-5a3 3 0 0 0-2-2.9Z" transform="translate(0 1)" />
  </S>
)

export const IcMusicNote = () => (
  <S size={20}>
    <path d="M9 3.5a1 1 0 0 1 .8-1l7-1.5A1 1 0 0 1 18 2v12.3a3 3 0 1 1-2-2.8V6.3l-5 1v9.2a3 3 0 1 1-2-2.8V3.5Z" />
  </S>
)

export const IcBag = () => (
  <S size={17}>
    <path d="M7 7V5.5A5 5 0 0 1 17 5.5V7h3v12.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 2 19.5V7h5Zm2 0h6V5.5a3 3 0 0 0-6 0V7Z" />
  </S>
)

export const IcChip = () => (
  <S size={120}>
    <rect x="14" y="14" width="92" height="92" rx="18" fill="currentColor" opacity="0.15" />
    <rect x="28" y="28" width="64" height="64" rx="12" fill="currentColor" opacity="0.35" />
    <rect x="42" y="42" width="36" height="36" rx="7" fill="currentColor" />
    <path d="M60 8h10v14H60V8ZM38 8h10v14H38V8ZM82 8h10v14H82V8ZM60 98h10v14H60V98ZM38 98h10v14H38V98ZM82 98h10v14H82V98ZM8 60h14v10H8V60ZM98 60h14v10H98V60ZM8 38h14v10H8V38ZM98 38h14v10H98V60ZM8 82h14v10H8V82ZM98 82h14v10H98V82Z" fill="currentColor" opacity="0.8" />
  </S>
)

export const IcWatch = () => (
  <S size={80}>
    <rect x="10" y="7" width="60" height="50" rx="14" fill="currentColor" opacity="0.2" />
    <path d="M27 4h26l-2.5 6h-21L27 4Zm-1 56 2.5-6h21l2.5 6H26Z" fill="currentColor" opacity="0.9" />
    <rect x="18" y="14" width="44" height="36" rx="10" fill="currentColor" opacity="0.85" />
    <path d="M40 22v10l-7 4 1.6 2.6 7-4.2V22H40Z" fill="#0b1220" />
  </S>
)
