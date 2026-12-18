import {
  BENTUK_PINTU,
  BENTUK_RUMAH,
  type InfoVektorEigen,
  kaliMatriksVektor,
  type Matriks2x2,
  MATRIKS_IDENTITAS,
  normalisasi,
  transformasiTitik,
  type Vektor2,
} from '@/utils/aljabarLinier'

const R = 7
const GRID = Array.from({ length: 2 * 12 + 1 }, (_, i) => i - 12)

type Props = {
  matriks: Matriks2x2
  tampilkanBayangan?: boolean
  vektorEigen?: InfoVektorEigen[]
  target?: Matriks2x2
  labelAria: string
}

const keString = (titik: Vektor2[]) => titik.map((p) => `${p.x},${p.y}`).join(' ')

export function CoordinateCanvas({ matriks, tampilkanBayangan = true, vektorEigen = [], target, labelAria }: Props) {
  const rumah = transformasiTitik(matriks, BENTUK_RUMAH)
  const pintu = transformasiTitik(matriks, BENTUK_PINTU)
  const i = kaliMatriksVektor(matriks, { x: 1, y: 0 })
  const j = kaliMatriksVektor(matriks, { x: 0, y: 1 })

  return (
    <svg
      viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`}
      role="img"
      aria-label={labelAria}
      className="aspect-square h-auto w-full select-none"
    >
      <rect x={-R} y={-R} width={2 * R} height={2 * R} className="fill-background" />
      <g transform="scale(1,-1)">
        {GRID.map((k) => (
          <g key={`g${k}`} className="stroke-foreground/10" strokeWidth={0.02}>
            <line x1={k} y1={-R} x2={k} y2={R} />
            <line x1={-R} y1={k} x2={R} y2={k} />
          </g>
        ))}

        <GridTertransformasi matriks={matriks} />

        <line x1={-R} y1={0} x2={R} y2={0} className="stroke-foreground/50" strokeWidth={0.035} />
        <line x1={0} y1={-R} x2={0} y2={R} className="stroke-foreground/50" strokeWidth={0.035} />

        {vektorEigen.map(({ vektor }, idx) => {
          const u = normalisasi(vektor)
          return (
            <line
              key={`span${idx}`}
              x1={-20 * u.x}
              y1={-20 * u.y}
              x2={20 * u.x}
              y2={20 * u.y}
              className="stroke-eigen/45"
              strokeWidth={0.09}
              strokeLinecap="round"
            />
          )
        })}

        {target && <BentukTarget matriks={target} />}

        {tampilkanBayangan && (
          <g className="fill-none stroke-muted-foreground" strokeWidth={0.04} strokeDasharray="0.15 0.12">
            <polygon points={keString(BENTUK_RUMAH)} />
            <polygon points={keString(BENTUK_PINTU)} />
          </g>
        )}

        <polygon
          points={keString(rumah)}
          className="fill-primary/25 stroke-primary"
          strokeWidth={0.06}
          strokeLinejoin="round"
        />
        <polygon points={keString(pintu)} className="fill-primary/60 stroke-primary" strokeWidth={0.04} />

        {vektorEigen.map(({ vektor }, idx) => {
          const awal = { x: 1.5 * vektor.x, y: 1.5 * vektor.y }
          const akhir = kaliMatriksVektor(matriks, awal)
          return (
            <g key={`ev${idx}`}>
              <Panah ujung={awal} className="stroke-eigen/40 fill-eigen/40" tebal={0.05} putus />
              <Panah ujung={akhir} className="stroke-eigen fill-eigen" tebal={0.08} />
            </g>
          )
        })}

        <Panah ujung={i} className="stroke-basis-i fill-basis-i" tebal={0.08} />
        <Panah ujung={j} className="stroke-basis-j fill-basis-j" tebal={0.08} />
      </g>

      <LabelTitik posisi={i} teks="i" className="fill-basis-i" />
      <LabelTitik posisi={j} teks="j" className="fill-basis-j" />
      {vektorEigen.map(({ vektor }, idx) => (
        <LabelTitik
          key={`lbl${idx}`}
          posisi={kaliMatriksVektor(matriks, { x: 1.5 * vektor.x, y: 1.5 * vektor.y })}
          teks={`v${idx + 1}`}
          className="fill-eigen"
        />
      ))}
      {GRID.filter((k) => k !== 0 && Math.abs(k) < R && k % 2 === 0).map((k) => (
        <g key={`ang${k}`} className="fill-muted-foreground font-mono" fontSize={0.32}>
          <text x={k} y={0.45} textAnchor="middle">
            {k}
          </text>
          <text x={-0.2} y={-k + 0.11} textAnchor="end">
            {k}
          </text>
        </g>
      ))}
    </svg>
  )
}

function GridTertransformasi({ matriks }: { matriks: Matriks2x2 }) {
  if (matriks === MATRIKS_IDENTITAS) return null
  return (
    <g className="stroke-primary/20" strokeWidth={0.025}>
      {GRID.map((k) => {
        const v1 = kaliMatriksVektor(matriks, { x: k, y: -12 })
        const v2 = kaliMatriksVektor(matriks, { x: k, y: 12 })
        const h1 = kaliMatriksVektor(matriks, { x: -12, y: k })
        const h2 = kaliMatriksVektor(matriks, { x: 12, y: k })
        return (
          <g key={`t${k}`}>
            <line x1={v1.x} y1={v1.y} x2={v2.x} y2={v2.y} />
            <line x1={h1.x} y1={h1.y} x2={h2.x} y2={h2.y} />
          </g>
        )
      })}
    </g>
  )
}

function BentukTarget({ matriks }: { matriks: Matriks2x2 }) {
  return (
    <g className="fill-eigen/10 stroke-eigen" strokeWidth={0.06} strokeDasharray="0.25 0.12" strokeLinejoin="round">
      <polygon points={keString(transformasiTitik(matriks, BENTUK_RUMAH))} />
      <polygon points={keString(transformasiTitik(matriks, BENTUK_PINTU))} />
    </g>
  )
}

function Panah({
  ujung,
  className,
  tebal,
  putus = false,
}: {
  ujung: Vektor2
  className: string
  tebal: number
  putus?: boolean
}) {
  const panjang = Math.hypot(ujung.x, ujung.y)
  if (panjang < 0.02) return <circle cx={0} cy={0} r={0.08} className={className} />

  const u = { x: ujung.x / panjang, y: ujung.y / panjang }
  const tegak = { x: -u.y, y: u.x }
  const h = Math.min(0.3, panjang * 0.5)
  const w = h * 0.55
  const pangkal = { x: ujung.x - u.x * h, y: ujung.y - u.y * h }

  return (
    <g className={className}>
      <line
        x1={0}
        y1={0}
        x2={pangkal.x}
        y2={pangkal.y}
        strokeWidth={tebal}
        strokeLinecap="round"
        strokeDasharray={putus ? '0.12 0.1' : undefined}
      />
      <polygon
        points={`${ujung.x},${ujung.y} ${pangkal.x + tegak.x * w},${pangkal.y + tegak.y * w} ${pangkal.x - tegak.x * w},${pangkal.y - tegak.y * w}`}
        strokeWidth={0.01}
      />
    </g>
  )
}

function LabelTitik({ posisi, teks, className }: { posisi: Vektor2; teks: string; className: string }) {
  const panjang = Math.hypot(posisi.x, posisi.y) || 1
  const geser = 0.35
  const x = posisi.x + (posisi.x / panjang) * geser
  const y = -(posisi.y + (posisi.y / panjang) * geser)
  if (Math.abs(x) > R - 0.2 || Math.abs(y) > R - 0.2) return null
  return (
    <text
      x={x}
      y={y + 0.13}
      textAnchor="middle"
      fontSize={0.38}
      fontWeight={700}
      className={`font-mono ${className}`}
    >
      {teks}
    </text>
  )
}
