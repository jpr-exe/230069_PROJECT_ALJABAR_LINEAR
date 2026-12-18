export type NilaiInput = { a: string; b: string; c: string; d: string }

const SEL: { kunci: keyof NilaiInput; label: string }[] = [
  { kunci: 'a', label: 'a' },
  { kunci: 'b', label: 'b' },
  { kunci: 'c', label: 'c' },
  { kunci: 'd', label: 'd' },
]

export function MatrixInput({
  nilai,
  onUbah,
}: {
  nilai: NilaiInput
  onUbah: (kunci: keyof NilaiInput, v: string) => void
}) {
  return (
    <fieldset className="flex items-center gap-4">
      <legend className="sr-only">Matriks transformasi M berukuran 2 kali 2</legend>
      <span className="font-mono text-2xl font-bold text-foreground" aria-hidden="true">
        M =
      </span>
      <div className="relative grid grid-cols-2 gap-2 px-4 py-2">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-2.5 rounded-l-sm border-y-2 border-l-2 border-foreground/70"
        />
        <span
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-2.5 rounded-r-sm border-y-2 border-r-2 border-foreground/70"
        />
        {SEL.map(({ kunci, label }) => (
          <label key={kunci} className="relative flex flex-col">
            <span className="sr-only">Nilai {label}</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-2 top-1 font-mono text-[10px] text-muted-foreground"
            >
              {label}
            </span>
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              value={nilai[kunci]}
              onChange={(e) => onUbah(kunci, e.target.value)}
              className="h-14 w-24 rounded-lg border border-input bg-background px-2 pt-3 text-center font-mono text-lg text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
