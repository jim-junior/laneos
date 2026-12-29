// Vector redraw of the LaneOS mark from assets/logo.png: two parallel lanes
// that sweep down and bend into the road. Uses currentColor-free fills so it
// stays on-brand in both light and dark themes.
export function LaneMark({ size = 28, className, title = 'LaneOS' }) {
  return (
    <svg
      viewBox="0 0 495 475"
      width={size}
      height={(size * 475) / 495}
      className={className}
      role="img"
      aria-label={title}
    >
      <path
        fill="#1952F1"
        d="M134 0H222L105 282C92 315 100 350 120 375C135 395 155 410 180 410H451L418 472H130C60 472 5 418 5 345C5 322 10 302 18 282Z"
      />
      <path
        fill="#1952F1"
        d="M246 0H333L214 282C205 305 215 328 240 328H491L459 390H180C135 390 108 350 118 310C120 300 122 292 126 282Z"
      />
    </svg>
  )
}

export function Wordmark({ size = 26 }) {
  return (
    <span className="lane-wordmark" style={{ fontSize: size * 0.78 }}>
      <LaneMark size={size} />
      <span>
        Lane<span className="lane-os">OS</span>
      </span>
    </span>
  )
}
