const range = (n) => Array.from({ length: n }, (_, i) => i)
// Deterministic pseudo-random, so the drawing looks the same on every render.
const rnd = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5; return x - Math.floor(x) }

export function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {range(46).map((i) => (
        <i key={i} style={{
          left: `${rnd(i) * 100}%`,
          width: 3 + rnd(i + 50) * 6,
          height: 3 + rnd(i + 50) * 6,
          animationDuration: `${9 + rnd(i + 90) * 12}s`,
          animationDelay: `${-rnd(i + 130) * 21}s`,
        }} />
      ))}
    </div>
  )
}

function Fir({ x, y, s, fill = '#12402f' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="-12" width="10" height="16" fill="#4a1c17" />
      {[[0, 46], [-34, 37], [-66, 27]].map(([dy, w]) => (
        <g key={dy} transform={`translate(0 ${dy})`}>
          <path d={`M0-62Q${w * 0.35}-28 ${w}-10Q0 2 ${-w}-10Q${-w * 0.35}-28 0-62Z`} fill={fill} />
          <path d={`M0-62Q${-w * 0.35}-28 ${-w}-10Q${-w * 0.6}-9 ${-w * 0.45}-15Q-8-34 0-62Z`} fill="#fff6ee" />
        </g>
      ))}
    </g>
  )
}

export function WinterHills() {
  return (
    <svg className="hills" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 190Q240 60 520 170T1060 130T1440 180V420H0Z" fill="#b8443f" />
      {[60, 170, 300, 430, 610, 760, 930, 1080, 1210, 1370].map((x, i) => (
        <Fir key={x} x={x} y={175 + (i % 3) * 14} s={0.55 + rnd(i) * 0.3} fill="#5d2230" />
      ))}
      <path d="M0 260Q330 130 720 240T1440 210V420H0Z" fill="#f0b9a8" />
      {[90, 210, 1130, 1260, 1390].map((x, i) => <Fir key={x} x={x} y={250 + (i % 2) * 22} s={1.15 + rnd(i + 4) * 0.4} />)}
      <path d="M0 330Q360 230 800 320T1440 290V420H0Z" fill="#fff6ee" />
    </svg>
  )
}

export function LockedGift() {
  return (
    <svg className="wreath" viewBox="0 0 500 330" role="img" aria-label="Ein Geschenk mit einem Herzschloss">
      <ellipse cx="250" cy="308" rx="190" ry="18" fill="#5e0d1c" opacity=".45" />
      <path d="M110 140H390V292q0 14-14 14H124q-14 0-14-14Z" fill="#1c5a40" />
      <path d="M320 140h70V292q0 14-14 14H320Z" fill="#12402f" />
      <path d="M228 140h44V306h-44Z" fill="#ffd476" />
      <rect x="94" y="98" width="312" height="50" rx="8" fill="#2f7a55" />
      <path d="M320 98h78q8 0 8 8v34q0 8-8 8h-78Z" fill="#1c5a40" />
      <path d="M228 98h44v50h-44Z" fill="#ffe09a" />
      <path d="M250 96C214 20 128 14 128 58C128 92 204 98 250 96Z" fill="#ffd476" />
      <path d="M250 96C286 20 372 14 372 58C372 92 296 98 250 96Z" fill="#e8b04a" />
      <path d="M238 88C208 50 160 40 158 60C158 78 208 86 238 88ZM262 88C292 50 340 40 342 60C342 78 292 86 262 88Z" fill="#a3182b" />
      <rect x="230" y="72" width="40" height="34" rx="10" fill="#ffe09a" />
      <path d="M225 208v-22a25 25 0 0 1 50 0v22" fill="none" stroke="#fff6ee" strokeWidth="11" />
      <path d="M250 284C176 238 196 194 226 196Q243 198 250 214Q257 198 274 196C304 194 324 238 250 284Z" fill="#e02c3c" stroke="#fff6ee" strokeWidth="5" />
      <path d="M250 226a9 9 0 0 1 5 16l3 14h-16l3-14a9 9 0 0 1 5-16Z" fill="#5e0d1c" />
    </svg>
  )
}

const CANDLES = [[118, 122], [196, 60], [304, 60], [382, 122]]

function Needles({ from, to, seed }) {
  return range(130).map((i) => {
    const a = from + ((to - from) * i) / 129
    const r = 0.86 + rnd(i + seed) * 0.3
    const x = 250 + Math.cos(a) * 190 * r
    const y = 200 + Math.sin(a) * 46 * r
    const t = rnd(i + seed + 7) * Math.PI * 2
    return (
      <path key={i} d={`M${x} ${y}l${Math.cos(t) * 24} ${Math.sin(t) * 15}`}
        stroke={['#0f3b2b', '#1c5a40', '#2f7a55'][i % 3]} strokeWidth="7" strokeLinecap="round" />
    )
  })
}

export function Wreath({ lit }) {
  return (
    <svg className="wreath" viewBox="0 -12 500 294" role="img" aria-label={`Adventskranz, ${lit} von 4 Kerzen brennen`}>
      <ellipse cx="250" cy="248" rx="225" ry="28" fill="#5e0d1c" opacity=".45" />
      <ellipse cx="250" cy="200" rx="190" ry="46" fill="none" stroke="#0f3b2b" strokeWidth="44" />
      <Needles from={Math.PI} to={Math.PI * 2} seed={3} />
      {CANDLES.map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          {i < lit && <circle cy="-22" r="46" fill="#ffd98a" opacity=".28" />}
          <rect x="-21" width="42" height="112" rx="5" fill="#fff1dc" />
          <path d="M5 0h11q5 0 5 5v102q0 5-5 5H5Z" fill="#eccfa9" />
          <ellipse rx="21" ry="6" fill="#fffaf0" />
          <path d="M0 0v-11" stroke="#3b1a14" strokeWidth="3" />
          {i < lit && (
            <g className="flame">
              <path d="M0-52Q17-26 10-13Q0-3-10-13Q-17-26 0-52Z" fill="#ffb02e" />
              <path d="M0-35Q8-20 5-13Q0-8-5-13Q-8-20 0-35Z" fill="#fff3c4" />
            </g>
          )}
        </g>
      ))}
      <Needles from={0} to={Math.PI} seed={40} />
      {range(11).map((i) => {
        const a = 0.12 + (i * (Math.PI - 0.24)) / 10
        const x = 250 + Math.cos(a) * 192
        const y = 204 + Math.sin(a) * 45
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={i % 2 ? 13 : 8} fill={i % 2 ? '#e8b04a' : '#e02c3c'} />
            <circle cx={x - 3} cy={y - 4} r={i % 2 ? 4 : 2.5} fill="#fff" opacity=".75" />
          </g>
        )
      })}
    </svg>
  )
}

export function Harbour() {
  return (
    <svg className="harbour" viewBox="0 0 1000 430" preserveAspectRatio="xMidYMax slice" role="img"
      aria-label="Ein beleuchtetes Ausflugsschiff im abendlichen Hamburger Hafen vor Elbphilharmonie, Speicherstadt und Kränen">
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b6a70" /><stop offset="1" stopColor="#0b3a42" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a9ded6" /><stop offset="1" stopColor="#4d9c9d" />
        </linearGradient>
      </defs>
      <circle cx="560" cy="66" r="34" fill="#fff1d0" />

      <g fill="none" stroke="#0c444c" strokeWidth="9" strokeLinejoin="round">
        {[60, 170].map((x) => (
          <path key={x} d={`M${x} 270V120M${x + 50} 270V120M${x - 12} 190H${x + 62}M${x - 45} 120H${x + 125}M${x + 25} 120V78L${x + 120} 120M${x + 25} 78L${x - 40} 120`} />
        ))}
      </g>

      {[640, 716, 792, 868, 944].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 275V170h14v-16h14v-16h20v16h14v16h14v105Z`} fill={i % 2 ? '#8e2f33' : '#a63c39'} />
          <path d={`M${x} 170h14v-16h14v-16h20v16h14v16h14v-6h-10v-16h-14v-16h-28v16h-14v16h-10Z`} fill="#fff6ee" />
          {range(9).map((n) => (
            <rect key={n} x={x + 13 + (n % 3) * 20} y={178 + Math.floor(n / 3) * 29} width="10" height="17" rx="5"
              fill={rnd(n + i * 9) > 0.35 ? '#ffd476' : '#5d1c26'} />
          ))}
        </g>
      ))}

      <path d="M340 275V178H520V275Z" fill="#96383a" />
      {range(24).map((n) => <rect key={n} x={352 + (n % 8) * 20.5} y={192 + Math.floor(n / 8) * 25} width="8" height="11" fill="#5d1c26" />)}
      <path d="M340 172V62Q368 98 398 78Q428 50 456 84Q488 108 520 34V172Z" fill="url(#glass)" />
      <path d="M340 62Q368 98 398 78Q428 50 456 84Q488 108 520 34" fill="none" stroke="#fff6ee" strokeWidth="6" />
      {range(32).map((n) => rnd(n + 20) > 0.4 && (
        <rect key={n} x={350 + (n % 8) * 21} y={112 + Math.floor(n / 8) * 15} width="13" height="8" fill="#ffe6a3" />
      ))}

      <rect y="272" width="1000" height="160" fill="url(#water)" />
      <rect y="268" width="1000" height="9" fill="#0a3139" />
      {range(44).map((i) => (
        <rect key={i} x={rnd(i + 5) * 980} y={286 + rnd(i + 60) * 132} width={18 + rnd(i + 8) * 46} height="3.5" rx="2"
          fill={i % 3 ? '#4fa3a1' : '#ffd476'} opacity=".6" />
      ))}

      <g className="ship">
        <path d="M250 336H745Q726 392 690 398H300Q262 388 250 336Z" fill="#c3202f" />
        <path d="M250 336H745L741 348H254Z" fill="#fff6ee" />
        <path d="M262 368Q276 392 300 398H690Q714 394 729 372Z" fill="#7d1220" />
        <path d="M310 336V288H640L664 336Z" fill="#fff6ee" />
        {range(8).map((i) => <rect key={i} x={324 + i * 38} y="299" width="28" height="22" rx="3" fill="#ffc95c" />)}
        <path d="M530 288V250H604L618 288Z" fill="#f3d9c5" />
        <path d="M542 280V260H598L606 280Z" fill="#ffe6a3" />
        <rect x="300" y="282" width="350" height="8" rx="4" fill="#1c5a40" />
        <path d="M400 284V188M690 336V262" stroke="#4a1c17" strokeWidth="6" />
        <path d="M262 334Q340 262 400 192Q480 262 566 246Q640 246 690 266Q716 306 738 334" fill="none" stroke="#4a1c17" strokeWidth="2" />
        {[[288, 311], [318, 282], [346, 252], [374, 222], [400, 192], [428, 215], [460, 235], [496, 247], [532, 249], [570, 246], [612, 248], [652, 254], [690, 266], [709, 293], [727, 319]].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y + 5} r="6.5" fill={['#ffd476', '#ff6b5e', '#8fe0b4'][i % 3]} />
        ))}
      </g>
      <path d="M215 399Q250 386 290 398T370 398T450 398T530 398T610 398T690 398T780 396V408H215Z" fill="#a9ded6" opacity=".8" />
    </svg>
  )
}

export function TinyWorld() {
  return (
    <svg className="tiny" viewBox="0 0 1000 230" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Eine kleine Modelllandschaft mit fahrender Eisenbahn">
      <path d="M0 150L130 60L230 130L370 30L520 140L640 70L780 140L890 50L1000 120V230H0Z" fill="#4fa3a1" />
      <path d="M370 30L326 61L352 74L372 60L394 76L419 65ZM130 60L98 82L122 92L142 82L161 82ZM890 50L852 81L878 90L896 78L926 73Z" fill="#fff6ee" />
      <path d="M0 160Q250 100 520 152T1000 140V230H0Z" fill="#fff6ee" />
      {[70, 120, 330, 610, 655, 930].map((x) => <Fir key={x} x={x} y={160} s={0.5} />)}
      {[[200, '#c3202f'], [250, '#e8b04a'], [440, '#1c5a40'], [500, '#c3202f'], [760, '#e8b04a'], [812, '#c3202f']].map(([x, c]) => (
        <g key={x}>
          <rect x={x} y="128" width="36" height="32" fill={c} />
          <path d={`M${x - 5} 130L${x + 18} 106L${x + 41} 130Z`} fill="#5d2230" />
          <rect x={x + 7} y="138" width="8" height="9" fill="#ffe6a3" /><rect x={x + 21} y="138" width="8" height="9" fill="#ffe6a3" />
        </g>
      ))}
      <path d="M0 197H1000" stroke="#4a1c17" strokeWidth="5" />
      <path d="M0 203H1000" stroke="#4a1c17" strokeWidth="6" strokeDasharray="7 12" />
      <g className="train">
        {[0, 74, 148].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <rect y="162" width="66" height="28" rx="4" fill="#1c5a40" />
            {[8, 27, 46].map((w) => <rect key={w} x={w} y="168" width="12" height="10" fill="#ffe6a3" />)}
            <circle cx="15" cy="191" r="6" fill="#2b1014" /><circle cx="51" cy="191" r="6" fill="#2b1014" />
            <path d="M66 184h8" stroke="#2b1014" strokeWidth="4" />
          </g>
        ))}
        <path d="M222 190V150h28v16h20v-18h12v18h14v24Z" fill="#c3202f" />
        <rect x="229" y="156" width="14" height="11" fill="#ffe6a3" />
        {[236, 260, 284].map((x) => <circle key={x} cx={x} cy="190" r="7" fill="#2b1014" />)}
      </g>
    </svg>
  )
}
