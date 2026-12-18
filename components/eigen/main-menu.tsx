import { BookOpen, FlaskConical, Play, Target } from 'lucide-react'
import type { Layar } from './eigen-quest-game'

export function MainMenu({ onPilih }: { onPilih: (layar: Layar) => void }) {
  return (
    <main className="bg-grid-animated relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-16">
      <div className="flex w-full max-w-2xl flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center gap-5 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="inline-flex items-center gap-2 rounded-full border border-eigen/40 bg-eigen/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-eigen">
            <FlaskConical className="size-3.5" aria-hidden="true" />
            Project Aljabar Linier
          </span>
          <h1 className="flex flex-col gap-2 text-balance font-sans">
            <span className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl">
              EIGEN<span className="text-primary">QUEST</span> 2D
            </span>
            <span className="text-xl font-medium text-muted-foreground sm:text-2xl">
              Lab Transformasi &amp; Vektor Eigen
            </span>
          </h1>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Eksplorasi bagaimana matriks mengubah bentuk ruang secara visual
          </p>
        </div>

        <nav
          aria-label="Menu utama"
          className="flex w-full max-w-sm flex-col gap-3 animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both delay-150"
        >
          <button
            type="button"
            onClick={() => onPilih('simulasi')}
            className="group flex items-center justify-center gap-3 rounded-xl border-2 border-primary bg-primary px-6 py-5 text-lg font-bold tracking-wide text-primary-foreground shadow-[0_6px_0_0_oklch(0.55_0.1_215)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_0_0_oklch(0.55_0.1_215)] active:translate-y-1 active:shadow-[0_2px_0_0_oklch(0.55_0.1_215)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eigen"
          >
            <Play className="size-6 fill-current" aria-hidden="true" />
            MULAI SIMULASI
          </button>
          <MenuButton ikon={<BookOpen className="size-5" aria-hidden="true" />} onClick={() => onPilih('panduan')}>
            PANDUAN KONSEP
          </MenuButton>
          <MenuButton ikon={<Target className="size-5" aria-hidden="true" />} onClick={() => onPilih('tantangan')}>
            TANTANGAN MINI
          </MenuButton>
        </nav>
      </div>

      <footer className="absolute inset-x-0 bottom-0 px-6 py-5 text-center font-mono text-xs text-muted-foreground">
        Jeffrey Septian - 140810230069
      </footer>
    </main>
  )
}

function MenuButton({
  ikon,
  onClick,
  children,
}: {
  ikon: React.ReactNode
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center gap-3 rounded-xl border-2 border-border bg-card px-6 py-4 font-semibold tracking-wide text-foreground shadow-[0_5px_0_0_oklch(0.12_0.03_262)] transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary active:translate-y-1 active:shadow-[0_1px_0_0_oklch(0.12_0.03_262)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eigen"
    >
      {ikon}
      {children}
    </button>
  )
}
