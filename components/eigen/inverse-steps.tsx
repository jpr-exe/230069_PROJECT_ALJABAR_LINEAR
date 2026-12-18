import { determinan, formatAngka, kaliMatriks, type Matriks2x2 } from '@/utils/aljabarLinier'

const angka = (n: number) => (n < 0 ? `(${formatAngka(n)})` : formatAngka(n))

function Matriks({ M, label }: { M: Matriks2x2; label?: string }) {
  return (
    <span className="relative inline-grid grid-cols-2 gap-x-3 gap-y-0.5 px-2.5 py-0.5 font-mono text-sm text-foreground" aria-label={label}>
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 border-y-2 border-l-2 border-foreground/60" />
      <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1 border-y-2 border-r-2 border-foreground/60" />
      {[M.a, M.b, M.c, M.d].map((n, i) => (
        <span key={i} className="min-w-7 text-center">
          {formatAngka(n)}
        </span>
      ))}
    </span>
  )
}

function Langkah({ nomor, judul, children }: { nomor: number; judul: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden="true"
        className="flex size-6 shrink-0 items-center justify-center rounded-full border border-primary/60 font-mono text-xs font-bold text-primary"
      >
        {nomor}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-sm font-semibold text-foreground">{judul}</p>
        {children}
      </div>
    </li>
  )
}

export function InverseSteps({ M }: { M: Matriks2x2 }) {
  const det = determinan(M)
  const adjugat: Matriks2x2 = { a: M.d, b: -M.b, c: -M.c, d: M.a }
  const invers: Matriks2x2 = { a: adjugat.a / det, b: adjugat.b / det, c: adjugat.c / det, d: adjugat.d / det }
  const hasil = kaliMatriks(invers, M)

  const entri = [
    { posisi: 'Baris 1 × Kolom 1', kiri: [invers.a, invers.b], kanan: [M.a, M.c], nilai: hasil.a },
    { posisi: 'Baris 1 × Kolom 2', kiri: [invers.a, invers.b], kanan: [M.b, M.d], nilai: hasil.b },
    { posisi: 'Baris 2 × Kolom 1', kiri: [invers.c, invers.d], kanan: [M.a, M.c], nilai: hasil.c },
    { posisi: 'Baris 2 × Kolom 2', kiri: [invers.c, invers.d], kanan: [M.b, M.d], nilai: hasil.d },
  ]

  return (
    <section className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4" aria-labelledby="judul-langkah-invers">
      <h3 id="judul-langkah-invers" className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
        {'Bukti: M⁻¹ · M = I'}
      </h3>
      <ol className="flex flex-col gap-5">
        <Langkah nomor={1} judul="Hitung determinan M">
          <p className="font-mono text-sm leading-relaxed text-muted-foreground">
            det(M) = ad − bc = {angka(M.a)}·{angka(M.d)} − {angka(M.b)}·{angka(M.c)} ={' '}
            <span className="font-bold text-eigen">{formatAngka(det)}</span>
          </p>
        </Langkah>

        <Langkah nomor={2} judul="Tukar a dan d, balik tanda b dan c, lalu bagi dengan det">
          <div className="flex flex-wrap items-center gap-2 font-mono text-sm text-muted-foreground">
            <span className="text-foreground">M⁻¹ =</span>
            <span>1/{formatAngka(det)} ·</span>
            <Matriks M={adjugat} label="Matriks adjugat" />
            <span>=</span>
            <Matriks M={invers} label="Matriks invers" />
          </div>
        </Langkah>

        <Langkah nomor={3} judul="Kalikan M⁻¹ dengan M (baris × kolom)">
          <ul className="flex flex-col gap-1.5">
            {entri.map((e) => (
              <li key={e.posisi} className="flex flex-col font-mono text-xs leading-relaxed sm:text-sm">
                <span className="text-muted-foreground">{e.posisi}</span>
                <span className="text-foreground">
                  {angka(e.kiri[0])}·{angka(e.kanan[0])} + {angka(e.kiri[1])}·{angka(e.kanan[1])} ={' '}
                  <span className="font-bold text-basis-j">{formatAngka(e.nilai)}</span>
                </span>
              </li>
            ))}
          </ul>
        </Langkah>

        <Langkah nomor={4} judul="Hasilnya matriks identitas">
          <div className="flex flex-wrap items-center gap-2 font-mono text-sm text-muted-foreground">
            <span className="text-foreground">M⁻¹ · M =</span>
            <Matriks M={hasil} label="Hasil perkalian" />
            <span className="font-bold text-basis-j">= I</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Identitas tidak mengubah apa pun, jadi rumah kembali tepat ke posisi asalnya.
          </p>
        </Langkah>
      </ol>
    </section>
  )
}
