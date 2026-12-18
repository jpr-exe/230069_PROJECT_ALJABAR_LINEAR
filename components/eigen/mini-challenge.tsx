'use client'

import { CheckCircle2, ChevronRight, RotateCcw, Trophy, XCircle } from 'lucide-react'
import { useState } from 'react'
import {
  determinan,
  formatAngka,
  kaliMatriks,
  type Matriks2x2,
  MATRIKS_IDENTITAS,
  matriksSama,
} from '@/utils/aljabarLinier'
import { BackButton } from './back-button'
import { CoordinateCanvas } from './coordinate-canvas'
import { InverseSteps } from './inverse-steps'

type Level = {
  judul: string
  /** Jika ada: rumah sudah ditransformasi oleh matriks ini, dan pemain harus mencari inversnya. */
  awal?: Matriks2x2
  target: Matriks2x2
  pilihan: Matriks2x2[]
  petunjuk: string
}

const m = (a: number, b: number, c: number, d: number): Matriks2x2 => ({ a, b, c, d })

const LEVEL: Level[] = [
  {
    judul: 'Rumah Raksasa',
    target: m(2, 0, 0, 2),
    pilihan: [m(1, 0, 0, 2), m(2, 0, 0, 2), m(2, 0, 0, 1), m(1, 1, 0, 1)],
    petunjuk: 'Rumah membesar ke semua arah sama rata, jadi i dan j sama-sama dikali 2.',
  },
  {
    judul: 'Bayangan di Danau',
    target: m(1, 0, 0, -1),
    pilihan: [m(-1, 0, 0, 1), m(0, 1, 1, 0), m(1, 0, 0, -1), m(1, 0, 0, 1)],
    petunjuk: 'Dicerminkan terhadap sumbu X: x tetap, y dibalik tanda (j jadi (0, −1)).',
  },
  {
    judul: 'Rumah Tidur Siang',
    target: m(0, -1, 1, 0),
    pilihan: [m(0, 1, -1, 0), m(-1, 0, 0, -1), m(1, -1, 1, 1), m(0, -1, 1, 0)],
    petunjuk: 'Rotasi 90° berlawanan jarum jam: i pindah ke (0, 1), j pindah ke (−1, 0).',
  },
  {
    judul: 'Rumah Kena Angin',
    target: m(1, 1, 0, 1),
    pilihan: [m(1, 1, 0, 1), m(1, 0, 1, 1), m(2, 1, 0, 1), m(1, 2, 0, 1)],
    petunjuk: 'Shear horizontal: i tetap, j bergeser ke kanan jadi (1, 1).',
  },
  {
    judul: 'Rumah Gepeng',
    target: m(1, 0, 0, 0.5),
    pilihan: [m(0.5, 0, 0, 1), m(0.5, 0, 0, 0.5), m(1, 0, 0, 0.5), m(1, 0, 0, 2)],
    petunjuk: 'Hanya tingginya yang jadi setengah, lebarnya tetap. Jadi d = 0,5.',
  },
  {
    judul: 'Pulangkan Rumahnya',
    awal: m(2, 1, 0, 1),
    target: m(0.5, -0.5, 0, 1),
    pilihan: [m(1, -1, 0, 2), m(0.5, -0.5, 0, 1), m(-2, -1, 0, -1), m(0.5, 0, -0.5, 1)],
    petunjuk:
      'Invers 2×2: tukar a dan d, balik tanda b dan c, lalu bagi dengan det(M) = 2. Hasilnya M⁻¹ = (0,5, −0,5; 0, 1), dan M⁻¹ · M = I.',
  },
]

export function MiniChallenge({ onKembali }: { onKembali: () => void }) {
  const [indeks, setIndeks] = useState(0)
  const [pilihan, setPilihan] = useState<number | null>(null)
  const [dikunci, setDikunci] = useState(false)
  const [skor, setSkor] = useState(0)
  const selesai = indeks >= LEVEL.length

  const ulang = () => {
    setIndeks(0)
    setPilihan(null)
    setDikunci(false)
    setSkor(0)
  }

  if (selesai) {
    return (
      <div className="flex min-h-dvh flex-col">
        <HeaderTantangan onKembali={onKembali} />
        <main className="bg-grid-animated flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
          <Trophy className="size-16 text-eigen" aria-hidden="true" />
          <h2 className="text-balance text-4xl font-bold text-foreground">Tantangan Selesai!</h2>
          <p className="font-mono text-2xl text-primary">
            Skor: {skor} / {LEVEL.length}
          </p>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            {skor === LEVEL.length
              ? 'Sempurna! Kamu sudah bisa membaca matriks hanya dari bentuknya.'
              : 'Lumayan! Ingat triknya: kolom pertama = posisi baru i, kolom kedua = posisi baru j.'}
          </p>
          <button
            type="button"
            onClick={ulang}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eigen"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Main Lagi
          </button>
        </main>
      </div>
    )
  }

  const level = LEVEL[indeks]
  const modeInvers = level.awal !== undefined
  const matriksDipilih = pilihan === null ? MATRIKS_IDENTITAS : level.pilihan[pilihan]
  const matriksPilihan = level.awal
    ? pilihan === null
      ? level.awal
      : kaliMatriks(matriksDipilih, level.awal)
    : matriksDipilih
  const targetKanvas = modeInvers ? MATRIKS_IDENTITAS : level.target
  const benar = pilihan !== null && matriksSama(level.pilihan[pilihan], level.target)

  const kunciJawaban = () => {
    if (pilihan === null) return
    setDikunci(true)
    if (benar) setSkor((s) => s + 1)
  }

  const lanjut = () => {
    setIndeks((i) => i + 1)
    setPilihan(null)
    setDikunci(false)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <HeaderTantangan onKembali={onKembali} />
      <main className="grid flex-1 grid-cols-1 lg:grid-cols-[1fr_420px]">
        <section className="flex flex-col items-center gap-3 p-4 sm:p-6" aria-label="Kanvas tantangan">
          <div className="w-full max-w-[600px] overflow-hidden rounded-2xl border border-border">
            <CoordinateCanvas
              matriks={matriksPilihan}
              target={targetKanvas}
              tampilkanBayangan={!modeInvers}
              labelAria={
                modeInvers
                  ? 'Kanvas tantangan invers: outline kuning adalah rumah asli, bangun biru adalah rumah yang sudah diubah oleh M lalu oleh matriks pilihanmu'
                  : 'Kanvas tantangan: outline kuning adalah bentuk target, bangun biru adalah hasil matriks pilihanmu'
              }
            />
          </div>
          <p className="text-pretty text-center text-sm text-muted-foreground">
            {modeInvers ? (
              <>
                <span className="font-semibold text-eigen">Outline kuning</span> = rumah asli.{' '}
                <span className="font-semibold text-primary">Bangun biru</span> = rumah setelah M, lalu matriks
                pilihanmu.
              </>
            ) : (
              <>
                <span className="font-semibold text-eigen">Outline kuning</span> = target.{' '}
                <span className="font-semibold text-primary">Bangun biru</span> = hasil matriks pilihanmu.
              </>
            )}
          </p>
        </section>

        <aside className="flex flex-col gap-5 border-t border-border p-4 sm:p-6 lg:border-l lg:border-t-0">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span>
              Level {indeks + 1} / {LEVEL.length}
            </span>
            <span className="text-primary">Skor {skor}</span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={LEVEL.length}
            aria-valuenow={indeks}
            aria-label="Progres tantangan"
          >
            <div className="h-full bg-primary transition-all" style={{ width: `${(indeks / LEVEL.length) * 100}%` }} />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold text-foreground">{level.judul}</h2>
            {level.awal ? (
              <>
                <p className="leading-relaxed text-muted-foreground">
                  Rumah sudah diubah oleh matriks M di bawah. Pilih transformasi balik (invers{' '}
                  <span className="font-mono text-foreground">M⁻¹</span>) supaya rumah kembali ke posisi asal.
                </p>
                <div className="mt-2 flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
                  <span className="font-mono text-lg font-bold text-foreground">M =</span>
                  <MatriksMini M={level.awal} />
                  <span className="ml-auto font-mono text-xs text-muted-foreground">det = {formatAngka(determinan(level.awal))}</span>
                </div>
              </>
            ) : (
              <p className="leading-relaxed text-muted-foreground">
                Matriks mana yang mengubah rumah supaya pas dengan outline kuning?
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Pilihan matriks">
            {level.pilihan.map((p, idx) => {
              const dipilih = pilihan === idx
              const kunciBenar = dikunci && matriksSama(p, level.target)
              const kunciSalah = dikunci && dipilih && !kunciBenar
              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={dipilih}
                  disabled={dikunci}
                  onClick={() => setPilihan(idx)}
                  className={`flex items-center justify-center rounded-xl border-2 bg-card p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default ${
                    kunciBenar
                      ? 'border-basis-j'
                      : kunciSalah
                        ? 'border-destructive'
                        : dipilih
                          ? 'border-primary'
                          : 'border-border hover:border-primary/50'
                  }`}
                >
                  <MatriksMini M={p} />
                </button>
              )
            })}
          </div>

          {dikunci ? (
            <div
              className={`flex flex-col gap-3 rounded-xl border p-4 ${benar ? 'border-basis-j/50 bg-basis-j/10' : 'border-destructive/50 bg-destructive/10'}`}
              aria-live="polite"
            >
              <p className="flex items-center gap-2 font-bold text-foreground">
                {benar ? (
                  <CheckCircle2 className="size-5 text-basis-j" aria-hidden="true" />
                ) : (
                  <XCircle className="size-5 text-destructive" aria-hidden="true" />
                )}
                {benar ? 'Tepat sekali!' : 'Belum tepat.'}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">{level.petunjuk}</p>
              {level.awal && <InverseSteps M={level.awal} />}
              <button
                type="button"
                onClick={lanjut}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-bold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-eigen"
              >
                {indeks + 1 < LEVEL.length ? 'Level Berikutnya' : 'Lihat Hasil'}
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={kunciJawaban}
              disabled={pilihan === null}
              className="rounded-lg bg-eigen px-4 py-3 font-bold text-primary-foreground transition-opacity disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-eigen"
            >
              Kunci Jawaban
            </button>
          )}
        </aside>
      </main>
    </div>
  )
}

function HeaderTantangan({ onKembali }: { onKembali: () => void }) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
      <BackButton onClick={onKembali} />
      <h1 className="font-mono text-sm font-semibold tracking-widest text-muted-foreground">TANTANGAN MINI</h1>
    </header>
  )
}

function MatriksMini({ M }: { M: Matriks2x2 }) {
  return (
    <span className="relative grid grid-cols-2 gap-x-4 gap-y-1 px-3 py-1 font-mono text-base text-foreground">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 border-y-2 border-l-2 border-foreground/60" />
      <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1.5 border-y-2 border-r-2 border-foreground/60" />
      {[M.a, M.b, M.c, M.d].map((n, i) => (
        <span key={i} className="w-8 text-center">
          {formatAngka(n)}
        </span>
      ))}
    </span>
  )
}
