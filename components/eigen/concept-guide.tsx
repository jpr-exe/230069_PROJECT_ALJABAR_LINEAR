import { Code2, Cog, Play, Ruler, Shield } from 'lucide-react'
import { BackButton } from './back-button'

const LOKASI_KODE = [
  { fungsi: 'kaliMatriksVektor(M, v)', isi: 'Perkalian matriks × vektor: (a·x + b·y, c·x + d·y).' },
  { fungsi: 'interpolasiMatriks(M, t)', isi: 'Animasi transformasi: M(t) = (1 − t)·I + t·M.' },
  { fungsi: 'determinan(M)', isi: 'Rumus det(M) = a·d − b·c.' },
  { fungsi: 'penjelasanDeterminan(det)', isi: 'Mengubah angka determinan jadi kalimat (luas membesar, terbalik, dst).' },
  { fungsi: 'hitungNilaiEigen(M)', isi: 'Persamaan karakteristik λ² − trace·λ + det = 0 dengan rumus ABC.' },
  { fungsi: 'hitungVektorEigen(M, λ)', isi: 'Menyelesaikan (M − λI)·v = 0 lalu menormalkan v.' },
  { fungsi: 'analisisEigen(M)', isi: 'Menggabungkan semuanya + kasus khusus (kompleks, kembar, skalar).' },
]

export function ConceptGuide({ onKembali, onMulai }: { onKembali: () => void; onMulai: () => void }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
        <BackButton onClick={onKembali} />
        <h1 className="font-mono text-sm font-semibold tracking-widest text-muted-foreground">PANDUAN KONSEP</h1>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-3">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Aljabar Linier versi <span className="text-primary">ngobrol santai</span>
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Lupakan dulu rumus yang bikin pusing. Bayangkan bidang Kartesius sebagai lembaran karet yang bisa
            ditarik, diputar, dan digeser. Matriks adalah tangan yang melakukan semua itu.
          </p>
        </div>

        <BagianKonsep
          ikon={<Cog className="size-5" aria-hidden="true" />}
          judul="Transformasi Linier"
          subjudul="Mesin pengubah koordinat"
        >
          <p>
            Anggap matriks M sebagai sebuah mesin. Kamu masukkan titik (x, y), mesin mengolahnya, lalu keluar titik
            baru. Cara kerjanya cuma perkalian matriks:
          </p>
          <Rumus>{'| a  b | | x |   | a·x + b·y |\n| c  d | | y | = | c·x + d·y |'}</Rumus>
          <p>
            Triknya: lihat ke mana vektor <strong className="text-basis-i">i = (1, 0)</strong> dan{' '}
            <strong className="text-basis-j">j = (0, 1)</strong> pergi. Kolom pertama matriks (a, c) adalah posisi
            baru i, kolom kedua (b, d) adalah posisi baru j. Semua titik lain tinggal ikut.
          </p>
          <p>
            Determinan <code className="font-mono text-foreground">det(M) = a·d − b·c</code> memberi tahu seberapa
            besar luas bangun berubah. Kalau negatif, bangunnya terbalik seperti di cermin.
          </p>
        </BagianKonsep>

        <BagianKonsep
          ikon={<Shield className="size-5" aria-hidden="true" />}
          judul="Vektor Eigen"
          subjudul="Sumbu rahasia yang keras kepala"
          sorot
        >
          <p>
            Saat matriks bekerja, hampir semua vektor ikut berputar atau miring. Tapi ada beberapa arah yang{' '}
            <em>keras kepala</em>: arahnya tidak bergeser sama sekali. Paling-paling vektor itu cuma memanjang,
            memendek, atau berbalik.
          </p>
          <Rumus>{'M · v = λ · v'}</Rumus>
          <p>
            Di Ruang Simulasi, arah ini digambar sebagai <strong className="text-eigen">garis kuning</strong>. Coba
            putar animasinya: rumah boleh miring ke mana-mana, tapi garis kuning tetap diam di tempat.
          </p>
          <p>
            Kalau matriksnya adalah rotasi murni (misalnya putar 45°), semua arah ikut berputar, jadi tidak ada vektor
            eigen riil sama sekali.
          </p>
        </BagianKonsep>

        <BagianKonsep
          ikon={<Ruler className="size-5" aria-hidden="true" />}
          judul="Nilai Eigen (λ)"
          subjudul="Faktor pengali panjang"
        >
          <p>Nilai eigen memberi tahu seberapa jauh vektor eigen ditarik di garisnya sendiri:</p>
          <ul className="flex flex-col gap-2">
            <ContohLambda nilai="λ = 2">Vektor memanjang 2 kali lipat.</ContohLambda>
            <ContohLambda nilai="λ = 1">Vektor tidak berubah sama sekali.</ContohLambda>
            <ContohLambda nilai="λ = 0,5">Vektor memendek jadi setengahnya.</ContohLambda>
            <ContohLambda nilai="λ = −1">Vektor berbalik arah, panjangnya tetap.</ContohLambda>
          </ul>
          <p>Cara mencarinya: selesaikan persamaan karakteristik</p>
          <Rumus>{'det(M − λI) = 0\nλ² − (a + d)·λ + (a·d − b·c) = 0'}</Rumus>
          <p>
            Kalau diskriminannya negatif, akarnya jadi bilangan kompleks. Artinya tidak ada arah yang tetap, semuanya
            berputar.
          </p>
        </BagianKonsep>

        <section className="flex flex-col gap-4 rounded-2xl border border-primary/40 bg-card p-6">
          <h3 className="flex items-center gap-2 text-lg font-bold text-foreground">
            <Code2 className="size-5 text-primary" aria-hidden="true" />
            Lokasi Kode Aljabar Linier
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Semua rumus ditulis manual (tanpa library) di file{' '}
            <code className="rounded bg-background px-1.5 py-0.5 font-mono text-primary">utils/aljabarLinier.ts</code>.
            Buka file itu saat presentasi atau ujian lisan:
          </p>
          <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border">
            {LOKASI_KODE.map((k) => (
              <li key={k.fungsi} className="flex flex-col gap-1 bg-background px-4 py-3 sm:flex-row sm:gap-4">
                <code className="shrink-0 font-mono text-sm font-semibold text-eigen sm:w-56">{k.fungsi}</code>
                <span className="text-sm leading-relaxed text-muted-foreground">{k.isi}</span>
              </li>
            ))}
          </ul>
        </section>

        <button
          type="button"
          onClick={onMulai}
          className="inline-flex items-center justify-center gap-2 self-center rounded-xl bg-primary px-6 py-4 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eigen"
        >
          <Play className="size-5 fill-current" aria-hidden="true" />
          Sudah paham? Coba di Ruang Simulasi
        </button>
      </main>
    </div>
  )
}

function BagianKonsep({
  ikon,
  judul,
  subjudul,
  sorot = false,
  children,
}: {
  ikon: React.ReactNode
  judul: string
  subjudul: string
  sorot?: boolean
  children: React.ReactNode
}) {
  return (
    <section
      className={`flex flex-col gap-4 rounded-2xl border bg-card p-6 ${sorot ? 'border-eigen/50' : 'border-border'}`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex size-10 items-center justify-center rounded-lg ${sorot ? 'bg-eigen/15 text-eigen' : 'bg-primary/15 text-primary'}`}
        >
          {ikon}
        </span>
        <div>
          <h3 className="text-lg font-bold text-foreground">{judul}</h3>
          <p className="text-sm text-muted-foreground">{`"${subjudul}"`}</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  )
}

function Rumus({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg border border-border bg-background px-4 py-3 font-mono text-sm leading-relaxed text-foreground">
      {children}
    </pre>
  )
}

function ContohLambda({ nilai, children }: { nilai: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3">
      <span className="w-20 shrink-0 rounded-md bg-eigen/15 px-2 py-1 text-center font-mono text-sm font-semibold text-eigen">
        {nilai}
      </span>
      <span>{children}</span>
    </li>
  )
}
