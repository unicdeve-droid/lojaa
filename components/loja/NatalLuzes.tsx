// Decoração de Natal do header.
//  • Desktop/tablet: guirlanda premium com bolas de vidro 3D penduradas num fio dourado.
//  • Celular (≤ 520px): guirlanda com ondas no topo + "cortinas" de luzes nos cantos.
// Puramente visual (não captura cliques). Para remover depois do Natal:
// apague a linha <NatalLuzes /> do Header.tsx.

type P = [number, number]

const quad = (t: number, a: P, b: P, c: P): P => {
  const u = 1 - t
  return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]
}
const cubic = (t: number, a: P, b: P, c: P, d: P): P => {
  const u = 1 - t
  return [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ]
}

const ARCOS: [P, P, P][] = [0, 100, 200, 300].map(x0 => [[x0, 2], [x0 + 50, 16], [x0 + 100, 2]] as [P, P, P])
const CORTINAS: { fio: [P, P, P, P]; n: number }[] = [
  { fio: [[4, 8], [0, 38], [8, 76], [3, 112]], n: 7 },
  { fio: [[12, 8], [9, 26], [15, 46], [11, 66]], n: 4 },
  { fio: [[397, 8], [400, 36], [394, 70], [398, 100]], n: 6 },
  { fio: [[390, 8], [392, 22], [388, 34], [391, 46]], n: 2 },
]
const r1 = (n: number) => Math.round(n * 10) / 10

function LampadaMobile({ x, y, i, pendente }: { x: number; y: number; i: number; pendente: boolean }) {
  const cls = `nm-b nm-c${i % 3} nm-d${i % 5} nm-p${i % 2}`
  if (pendente) {
    return (
      <g className={cls}>
        <circle className="nm-glow" cx={r1(x)} cy={r1(y + 7)} r="4.2" />
        <line x1={r1(x)} y1={r1(y)} x2={r1(x)} y2={r1(y + 3)} stroke="#2e5d33" strokeWidth="0.8" />
        <rect x={r1(x - 1.3)} y={r1(y + 2.6)} width="2.6" height="2.4" rx="0.6" fill="#2e5d33" />
        <ellipse className="nm-bulb" cx={r1(x)} cy={r1(y + 8)} rx="2.6" ry="3.5" />
        <ellipse cx={r1(x - 0.8)} cy={r1(y + 6.8)} rx="0.7" ry="1.1" fill="#fff" opacity="0.7" />
      </g>
    )
  }
  return (
    <g className={cls}>
      <circle className="nm-glow" cx={r1(x)} cy={r1(y)} r="4.6" />
      <rect x={r1(x - 1.3)} y={r1(y - 5.4)} width="2.6" height="2.6" rx="0.6" fill="#2e5d33" />
      <ellipse className="nm-bulb" cx={r1(x)} cy={r1(y)} rx="2.6" ry="3.6" />
      <ellipse cx={r1(x - 0.8)} cy={r1(y - 1.2)} rx="0.7" ry="1.1" fill="#fff" opacity="0.7" />
    </g>
  )
}

function Laco({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="-7" cy="3.5" rx="5" ry="2" transform="rotate(28 -7 3.5)" fill="#2e7d32" />
      <ellipse cx="7" cy="3.5" rx="5" ry="2" transform="rotate(-28 7 3.5)" fill="#388e3c" />
      <path d="M-1 1 L-4.5 9 L-1.8 7.4 L-0.4 2.2Z" fill="#b71c1c" />
      <path d="M1 1 L4.5 9 L1.8 7.4 L0.4 2.2Z" fill="#c62828" />
      <path d="M0 0 C-4 -6.5 -11 -5.5 -9 0 C-11 5.5 -4 4.5 0 0Z" fill="#d32f2f" />
      <path d="M0 0 C4 -6.5 11 -5.5 9 0 C11 5.5 4 4.5 0 0Z" fill="#e53935" />
      <circle cx="0" cy="0" r="1.9" fill="#b71c1c" />
      <circle cx="-1.6" cy="4.4" r="1.2" fill="#d32f2f" />
      <circle cx="1.4" cy="4.8" r="1.2" fill="#e53935" />
    </g>
  )
}

function Brilho({ x, y, d }: { x: number; y: number; d: number }) {
  return (
    <path className="nm-star" style={{ animationDelay: `${d}s` }}
      d={`M${x} ${y - 4} L${x + 1} ${y - 1} L${x + 4} ${y} L${x + 1} ${y + 1} L${x} ${y + 4} L${x - 1} ${y + 1} L${x - 4} ${y} L${x - 1} ${y - 1}Z`}
      fill="#ffd966" />
  )
}

// ── Guirlanda premium (desktop/tablet): bolas de vidro 3D num fio dourado ──
const CORES = ['red', 'gold', 'green', 'cream'] as const
function Bola({ x, cor, i }: { x: number; cor: string; i: number }) {
  const topo = 13      // onde o fio passa (ponto baixo do festão)
  const cy = 26, r = 8
  return (
    <g>
      <circle className={`nd-glow nd-d${i % 5}`} cx={x} cy={cy} r={12} fill={`url(#ng-${cor})`} filter="url(#nd-blur)" />
      <ellipse cx={x} cy={35.5} rx={6.2} ry={1.8} fill="rgba(0,0,0,0.22)" filter="url(#nd-blur)" />
      <line x1={x} y1={topo} x2={x} y2={topo + 4.5} stroke="#9c7b1e" strokeWidth="1.3" />
      <circle cx={x} cy={topo + 2.4} r={2} fill="none" stroke="url(#nd-gold)" strokeWidth="1.3" />
      <rect x={x - 2.3} y={topo + 4} width={4.6} height={3} rx={1} fill="url(#nd-gold)" />
      <circle cx={x} cy={cy} r={r} fill={`url(#ng-${cor})`} stroke="rgba(0,0,0,0.14)" strokeWidth={0.6} />
      <ellipse cx={x - 2.6} cy={cy - 3.4} rx={2.1} ry={3} fill="#fff" opacity={0.8} transform={`rotate(-20 ${x - 2.6} ${cy - 3.4})`} />
      <ellipse cx={x + 2.3} cy={cy + 3.2} rx={2.3} ry={1.2} fill="#fff" opacity={0.12} />
    </g>
  )
}

function GuirlandaPremium() {
  const N = 16, STEP = 125, W = N * STEP
  let d = `M0 6`
  for (let k = 0; k < N; k++) {
    const x0 = k * STEP
    d += ` Q${x0 + STEP / 2} 20 ${x0 + STEP} 6`
  }
  return (
    <div className="natal-luzes" aria-hidden="true">
      <svg viewBox={`0 0 ${W} 38`} preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="ng-red" cx="34%" cy="27%" r="78%">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="13%" stopColor="#ff8f8f" />
            <stop offset="48%" stopColor="#c62828" />
            <stop offset="100%" stopColor="#7d1212" />
          </radialGradient>
          <radialGradient id="ng-gold" cx="34%" cy="27%" r="78%">
            <stop offset="0" stopColor="#fffdf5" stopOpacity="0.95" />
            <stop offset="13%" stopColor="#ffe9a8" />
            <stop offset="48%" stopColor="#e3b64a" />
            <stop offset="100%" stopColor="#9c7b1e" />
          </radialGradient>
          <radialGradient id="ng-green" cx="34%" cy="27%" r="78%">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="13%" stopColor="#8fe0a0" />
            <stop offset="48%" stopColor="#2e7d32" />
            <stop offset="100%" stopColor="#134a1a" />
          </radialGradient>
          <radialGradient id="ng-cream" cx="34%" cy="27%" r="78%">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="18%" stopColor="#fbf3df" />
            <stop offset="55%" stopColor="#ecd9ac" />
            <stop offset="100%" stopColor="#bda471" />
          </radialGradient>
          <linearGradient id="nd-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4d980" />
            <stop offset="55%" stopColor="#d1a93c" />
            <stop offset="100%" stopColor="#9c7b1e" />
          </linearGradient>
          <filter id="nd-blur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>
        {/* fio dourado (festão) com leve sombra */}
        <path d={d} fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="2.6" strokeLinecap="round" transform="translate(0 1.1)" />
        <path d={d} fill="none" stroke="url(#nd-gold)" strokeWidth="2.4" strokeLinecap="round" />
        {Array.from({ length: N }).map((_, k) => (
          <Bola key={k} x={k * STEP + STEP / 2} cor={CORES[k % CORES.length]} i={k} />
        ))}
      </svg>
    </div>
  )
}

export default function NatalLuzes() {
  let k = 0
  return (
    <>
      {/* Desktop / tablet */}
      <GuirlandaPremium />

      {/* Celular */}
      <div className="natal-mobile-wrap" aria-hidden="true">
        <svg className="natal-mobile" viewBox="0 0 400 120" preserveAspectRatio="xMidYMin meet">
          <g fill="none" stroke="#c9a23a" strokeWidth="1.3" strokeLinecap="round" opacity="0.95">
            {ARCOS.map(([a, b, c], i) => (
              <path key={`a${i}`} d={`M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`} />
            ))}
            {CORTINAS.map(({ fio: [a, b, c, d] }, i) => (
              <path key={`c${i}`} d={`M${a[0]} ${a[1]} C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${d[0]} ${d[1]}`} />
            ))}
          </g>
          {ARCOS.flatMap(([a, b, c], ai) =>
            [0.25, 0.5, 0.75].map(t => {
              const [x, y] = quad(t, a, b, c)
              return <LampadaMobile key={`la${ai}-${t}`} x={x} y={y} i={k++} pendente />
            })
          )}
          {CORTINAS.flatMap(({ fio: [a, b, c, d], n }, ci) =>
            Array.from({ length: n }).map((_, j) => {
              const t = (j + 0.8) / (n + 0.3)
              const [x, y] = cubic(t, a, b, c, d)
              return <LampadaMobile key={`lc${ci}-${j}`} x={x + (j % 2 ? 1.2 : -1.2)} y={y} i={k++} pendente={false} />
            })
          )}
          <Laco x={9} y={6} />
          <Laco x={391} y={6} />
          <Brilho x={128} y={27} d={0} />
          <Brilho x={272} y={27} d={0.7} />
        </svg>
      </div>
    </>
  )
}
