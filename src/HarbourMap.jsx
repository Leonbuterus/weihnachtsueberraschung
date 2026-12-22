import { LINK_ANLEGER, LINK_WUNDERLAND } from './content.js'
import { buildings, paths, piers, roads, water } from './mapData.js'

const STREETS = [
  ['Brook', 345, 238, 2],
  ['Pickhuben', 492, 249, -6],
  ['Am Sandtorkai', 377, 375, -6],
  ['Kehrwieder', 62, 298, -9],
]

function Pin({ x, y, label, width, fill, href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} in Google Maps öffnen`} transform={`translate(${x} ${y})`}>
      <path d="M0 0C-8-16-20-24-20-39A20 20 0 0 1 20-39C20-24 8-16 0 0Z" fill={fill} stroke="#fff6ee" strokeWidth="3" />
      <circle cy="-39" r="7" fill="#fff6ee" />
      <rect x={-width / 2} y="-106" width={width} height="40" rx="8" fill={fill} />
      <text y="-79" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff6ee">{label}</text>
    </a>
  )
}

export default function HarbourMap() {
  return (
    <figure className="map">
      <svg viewBox="0 0 600 480" role="group" aria-label="Karte der Speicherstadt mit unserem Anleger und dem Miniatur Wunderland">
        <rect width="600" height="480" fill="#f3e2cf" />
        <path d={water} fill="#4fa3a1" fillRule="evenodd" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={piers} stroke="#e9c9ad" strokeWidth="5" />
          <path d={paths} stroke="#fffaf4" strokeWidth="3" />
          <path d={roads} stroke="#fffaf4" strokeWidth="11" />
        </g>
        <path d={buildings} fill="#c98270" fillRule="evenodd" />
        {STREETS.map(([name, x, y, angle]) => (
          <text key={name} className="street" transform={`translate(${x} ${y}) rotate(${angle})`} textAnchor="middle" fontSize="21">{name}</text>
        ))}
        <Pin x={139} y={272} label="Miniatur Wunderland" width={232} fill="#12402f" href={LINK_WUNDERLAND} />
        <Pin x={450} y={215} label="Unser Anleger" width={170} fill="#a3182b" href={LINK_ANLEGER} />
      </svg>
      <p>In Google Maps öffnen:</p>
      <div className="routes">
        <a className="go" href={LINK_ANLEGER} target="_blank" rel="noopener noreferrer">Zum Anleger</a>
        <a className="go" href={LINK_WUNDERLAND} target="_blank" rel="noopener noreferrer">Zum Wunderland</a>
      </div>
      <figcaption>
        Kartendaten © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap-Mitwirkende</a>
      </figcaption>
    </figure>
  )
}
