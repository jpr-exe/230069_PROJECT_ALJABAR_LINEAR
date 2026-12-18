import { Compass, Scaling, Sigma } from 'lucide-react'
import {
  type AnalisisEigen,
  formatAngka,
  penjelasanDeterminan,
  penjelasanLambda,
} from '@/utils/aljabarLinier'

export function ResultsPanel({ det, eigen }: { det: number; eigen: AnalisisEigen }) {
  const { nilai } = eigen

  return (
    <div className="flex flex-col gap-3" aria-live="polite">
      <KartuHasil ikon={<Scaling className="size-4" aria-hidden="true" />} judul="Determinan Matriks">
        <p className="font-mono text-2xl font-bold text-foreground">det(M) = {formatAngka(det)}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{penjelasanDeterminan(det)}</p>
      </KartuHasil>

      <KartuHasil ikon={<Sigma className="size-4" aria-hidden="true" />} judul="Nilai Eigen (λ)">
        {nilai.jenis === 'kompleks' ? (
          <>
            <p className="font-mono text-base text-foreground">
              λ = {formatAngka(nilai.bagianRiil)} ± {formatAngka(nilai.bagianImajiner)}i
            </p>
            <p className="rounded-md bg-destructive/15 px-3 py-2 text-sm leading-relaxed text-foreground">
              Tidak ada Nilai Eigen Riil (Semua garis ikut berputar, tidak ada arah yang tetap)
            </p>
          </>
        ) : (
          <>
            <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xl font-bold text-eigen">
              <span>λ1 = {formatAngka(nilai.lambda1)}</span>
              <span>λ2 = {formatAngka(nilai.lambda2)}</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {nilai.kembar
                ? 'Akar kembar: kedua nilai eigen sama besar.'
                : 'Dua nilai eigen riil berbeda: ada dua arah yang tidak ikut berputar.'}
            </p>
          </>
        )}
      </KartuHasil>

      <KartuHasil ikon={<Compass className="size-4" aria-hidden="true" />} judul="Vektor Eigen (v)">
        {eigen.vektorEigen.length === 0 ? (
          <p className="text-sm leading-relaxed text-muted-foreground">
            Tidak ada vektor eigen riil, jadi tidak ada garis kuning di kanvas.
          </p>
        ) : (
          <>
            <ul className="flex flex-col gap-2">
              {eigen.vektorEigen.map(({ lambda, vektor }, idx) => (
                <li key={idx} className="flex flex-col gap-0.5">
                  <span className="font-mono text-base font-semibold text-eigen">
                    v{idx + 1} = ({formatAngka(vektor.x)}, {formatAngka(vektor.y)})
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{penjelasanLambda(lambda)}</span>
                </li>
              ))}
            </ul>
            {eigen.semuaArahEigen && (
              <p className="rounded-md bg-eigen/10 px-3 py-2 text-sm leading-relaxed text-foreground">
                Matriks ini cuma mengalikan semua vektor dengan angka yang sama, jadi SEMUA arah adalah arah
                eigen. Sumbu X dan Y hanya contoh.
              </p>
            )}
            {eigen.cacat && (
              <p className="rounded-md bg-eigen/10 px-3 py-2 text-sm leading-relaxed text-foreground">
                Nilai eigen kembar, tapi hanya ada satu arah yang tetap. Arah lainnya ikut miring.
              </p>
            )}
          </>
        )}
      </KartuHasil>
    </div>
  )
}

function KartuHasil({
  ikon,
  judul,
  children,
}: {
  ikon: React.ReactNode
  judul: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
      <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
        {ikon}
        {judul}
      </h3>
      {children}
    </section>
  )
}
