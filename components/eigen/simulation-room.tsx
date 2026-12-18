'use client'

import { Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  analisisEigen,
  determinan,
  interpolasiMatriks,
  type Matriks2x2,
  matriksSama,
  PRESET_MATRIKS,
} from '@/utils/aljabarLinier'
import { BackButton } from './back-button'
import { CoordinateCanvas } from './coordinate-canvas'
import { MatrixInput, type NilaiInput } from './matrix-input'
import { ResultsPanel } from './results-panel'

const DURASI_ANIMASI = 2000

const keInput = (M: Matriks2x2): NilaiInput => ({
  a: String(Number(M.a.toFixed(3))),
  b: String(Number(M.b.toFixed(3))),
  c: String(Number(M.c.toFixed(3))),
  d: String(Number(M.d.toFixed(3))),
})

const keAngka = (s: string) => {
  const n = Number.parseFloat(s)
  return Number.isFinite(n) ? n : 0
}

export function SimulationRoom({ onKembali }: { onKembali: () => void }) {
  const [input, setInput] = useState<NilaiInput>(() => keInput(PRESET_MATRIKS[5].matriks))
  const [progres, setProgres] = useState(1)
  const [berjalan, setBerjalan] = useState(false)
  const rafRef = useRef<number | null>(null)

  const M = useMemo<Matriks2x2>(
    () => ({ a: keAngka(input.a), b: keAngka(input.b), c: keAngka(input.c), d: keAngka(input.d) }),
    [input],
  )
  const det = determinan(M)
  const eigen = useMemo(() => analisisEigen(M), [M])
  const matriksSaatIni = useMemo(() => interpolasiMatriks(M, progres), [M, progres])

  useEffect(() => {
    if (!berjalan) return
    const mulai = performance.now()
    const langkah = (sekarang: number) => {
      const t = Math.min((sekarang - mulai) / DURASI_ANIMASI, 1)
      const halus = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
      setProgres(halus)
      if (t < 1) rafRef.current = requestAnimationFrame(langkah)
      else setBerjalan(false)
    }
    rafRef.current = requestAnimationFrame(langkah)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [berjalan])

  const putarAnimasi = () => {
    if (berjalan) {
      setBerjalan(false)
      return
    }
    setProgres(0)
    setBerjalan(true)
  }

  const terapkanPreset = (matriks: Matriks2x2) => {
    setBerjalan(false)
    setInput(keInput(matriks))
    setProgres(0)
    requestAnimationFrame(() => setBerjalan(true))
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
        <BackButton onClick={onKembali} />
        <h1 className="font-mono text-sm font-semibold tracking-widest text-muted-foreground">
          RUANG SIMULASI
        </h1>
      </header>

      <main className="grid flex-1 grid-cols-1 lg:grid-cols-[420px_1fr]">
        <aside className="flex flex-col gap-6 border-b border-border p-4 sm:p-6 lg:border-b-0 lg:border-r">
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Matriks Transformasi
            </h2>
            <MatrixInput nilai={input} onUbah={(k, v) => setInput((prev) => ({ ...prev, [k]: v }))} />
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Preset Cepat</h2>
            <div className="flex flex-wrap gap-2">
              {PRESET_MATRIKS.map((p) => {
                const aktif = matriksSama(p.matriks, M, 1e-3)
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => terapkanPreset(p.matriks)}
                    aria-pressed={aktif}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      aktif
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-foreground hover:border-primary/60'
                    }`}
                  >
                    {p.label}
                  </button>
                )
              })}
            </div>
          </section>

          <ResultsPanel det={det} eigen={eigen} />
        </aside>

        <section className="flex flex-col items-center gap-4 p-4 sm:p-6" aria-label="Kanvas koordinat">
          <div className="w-full max-w-[640px] overflow-hidden rounded-2xl border border-border">
            <CoordinateCanvas
              matriks={matriksSaatIni}
              vektorEigen={eigen.vektorEigen}
              labelAria={`Kanvas koordinat: rumah ditransformasi oleh matriks M dengan progres ${Math.round(progres * 100)} persen`}
            />
          </div>

          <div className="flex w-full max-w-[640px] flex-col gap-4 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={putarAnimasi}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-eigen px-4 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-eigen"
              >
                {berjalan ? (
                  <Pause className="size-4 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="size-4 fill-current" aria-hidden="true" />
                )}
                {berjalan ? 'Jeda' : 'Putar Animasi'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setBerjalan(false)
                  setProgres(0)
                }}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                <span className="sr-only">Ulang ke awal</span>
              </button>
              <label className="flex flex-1 flex-col gap-1.5">
                <span className="flex justify-between text-xs font-medium text-muted-foreground">
                  <span>Proses Transformasi</span>
                  <span className="font-mono text-foreground">{Math.round(progres * 100)}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(progres * 100)}
                  onChange={(e) => {
                    setBerjalan(false)
                    setProgres(Number(e.target.value) / 100)
                  }}
                  className="w-full accent-eigen"
                />
              </label>
            </div>
            <Legenda />
          </div>
        </section>
      </main>
    </div>
  )
}

function Legenda() {
  const item = [
    { warna: 'bg-basis-i', teks: 'Basis i (merah)' },
    { warna: 'bg-basis-j', teks: 'Basis j (hijau)' },
    { warna: 'bg-eigen', teks: 'Garis vektor eigen' },
    { warna: 'bg-primary', teks: 'Bangun hasil' },
  ]
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
      {item.map((i) => (
        <li key={i.teks} className="flex items-center gap-2">
          <span className={`h-1 w-4 rounded-full ${i.warna}`} aria-hidden="true" />
          {i.teks}
        </li>
      ))}
      <li className="flex items-center gap-2">
        <span className="h-0 w-4 border-t-2 border-dashed border-muted-foreground" aria-hidden="true" />
        Bangun awal
      </li>
    </ul>
  )
}
