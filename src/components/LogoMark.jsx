const RED = 'M766 358A543 543 0 0 1 1005 498L868 664A324 324 0 1 0 868 1082L1011 1227A543 543 0 0 1 763 1393H1651V1192H1089V973H1576V772H1089V559H1643V358Z'

/**
 * The CE mark, redrawn as vector from the original logo. With `animate` it assembles:
 * grey corners close in, the round centre of the C opens, then the three bars of the E slide out.
 */
export default function LogoMark({ animate = false, className = '', style }) {
  return (
    <svg viewBox="65 358 1586 1035" className={`${animate ? 'mark' : ''} ${className}`} style={style} aria-hidden="true">
      <path className="mark-corner" fill="#33373c" d="M65 358H427A543 543 0 0 0 65 745Z" />
      <path className="mark-corner" fill="#33373c" d="M65 1012A543 543 0 0 0 427 1393H65Z" />
      {animate ? [0, 1, 2].map((i) => <path key={i} className={`mark-bar mark-bar-${i}`} fill="#c30118" d={RED} />) : <path fill="#c30118" d={RED} />}
    </svg>
  )
}
