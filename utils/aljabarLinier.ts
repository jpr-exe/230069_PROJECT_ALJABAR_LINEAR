/**
 * ============================================================
 *  aljabarLinier.ts — "Mesin Hitung" EigenQuest 2D
 * ============================================================
 *  Semua perhitungan Aljabar Linier di aplikasi ini ada di file ini.
 *  Tidak ada library matematika eksternal: semuanya ditulis manual
 *  supaya mudah dijelaskan saat presentasi / ujian lisan.
 *
 *  Notasi matriks 2x2 yang dipakai:
 *
 *        M = | a  b |
 *            | c  d |
 * ============================================================
 */

/** Matriks 2x2: M = [[a, b], [c, d]] */
export type Matriks2x2 = {
  a: number
  b: number
  c: number
  d: number
}

/** Vektor 2 dimensi (titik / arah di bidang Kartesius) */
export type Vektor2 = {
  x: number
  y: number
}

/** Toleransi kecil untuk membandingkan bilangan desimal (menghindari error pembulatan) */
export const EPSILON = 1e-9

/** Matriks identitas I = [[1, 0], [0, 1]] — "tidak mengubah apa-apa" */
export const MATRIKS_IDENTITAS: Matriks2x2 = { a: 1, b: 0, c: 0, d: 1 }

/* ------------------------------------------------------------------
 * 1. TRANSFORMASI LINIER: perkalian matriks dengan vektor
 * ------------------------------------------------------------------ */

/**
 * Mengalikan matriks M dengan vektor v.
 *
 *   M · v = | a  b | | x |   =   | a·x + b·y |
 *           | c  d | | y |       | c·x + d·y |
 *
 * Inilah inti "mesin pengubah koordinat": setiap titik (x, y)
 * dimasukkan ke rumus di atas dan keluar sebagai titik baru.
 */
export function kaliMatriksVektor(M: Matriks2x2, v: Vektor2): Vektor2 {
  return {
    x: M.a * v.x + M.b * v.y,
    y: M.c * v.x + M.d * v.y,
  }
}

/**
 * Perkalian matriks A · B: artinya "jalankan B dulu, lalu A".
 * Dipakai untuk mengecek invers: M⁻¹ · M harus kembali ke identitas.
 */
export function kaliMatriks(A: Matriks2x2, B: Matriks2x2): Matriks2x2 {
  return {
    a: A.a * B.a + A.b * B.c,
    b: A.a * B.b + A.b * B.d,
    c: A.c * B.a + A.d * B.c,
    d: A.c * B.b + A.d * B.d,
  }
}

/** Mentransformasi banyak titik sekaligus (misalnya semua sudut gambar rumah). */
export function transformasiTitik(M: Matriks2x2, titik: Vektor2[]): Vektor2[] {
  return titik.map((p) => kaliMatriksVektor(M, p))
}

/**
 * Interpolasi dari matriks identitas menuju M, dipakai untuk animasi.
 *
 *   M(t) = (1 - t) · I + t · M,   dengan 0 ≤ t ≤ 1
 *
 * t = 0 → belum berubah (identitas), t = 1 → transformasi penuh.
 * Fakta menarik: jika M·v = λ·v, maka M(t)·v = ((1 - t) + t·λ)·v.
 * Artinya vektor eigen M tetap menjadi vektor eigen di SETIAP frame
 * animasi — itulah mengapa garis kuning tidak pernah ikut berputar.
 */
export function interpolasiMatriks(M: Matriks2x2, t: number): Matriks2x2 {
  const s = 1 - t
  return {
    a: s * 1 + t * M.a,
    b: s * 0 + t * M.b,
    c: s * 0 + t * M.c,
    d: s * 1 + t * M.d,
  }
}

/* ------------------------------------------------------------------
 * 2. DETERMINAN
 * ------------------------------------------------------------------ */

/**
 * Determinan matriks 2x2:
 *
 *   det(M) = a·d − b·c
 *
 * Makna geometris: faktor pengali LUAS bangun.
 *   det > 0 → orientasi tetap, det < 0 → bangun terbalik (seperti cermin),
 *   det = 0 → ruang "gepeng" jadi garis atau titik.
 */
export function determinan(M: Matriks2x2): number {
  return M.a * M.d - M.b * M.c
}

/** Trace (jejak) matriks = jumlah diagonal utama = a + d */
export function trace(M: Matriks2x2): number {
  return M.a + M.d
}

/** Menghasilkan penjelasan determinan dalam bahasa sehari-hari. */
export function penjelasanDeterminan(det: number): string {
  const besar = Math.abs(det)

  if (besar < 1e-6) {
    return 'Ruang jadi gepeng (luas = 0). Bangun ditekan sampai jadi garis atau titik, dan matriks ini tidak punya invers.'
  }

  const bagianLuas =
    // Toleransi 0,001 karena preset rotasi memakai cos 45° yang sudah dibulatkan
    Math.abs(besar - 1) < 1e-3
      ? 'luasnya tetap sama seperti semula'
      : besar > 1
        ? `luas bangun membesar ${formatAngka(besar)} kali lipat`
        : `luas bangun mengecil jadi ${formatAngka(besar)} kali semula`

  if (det < 0) {
    return `Bangun terbalik seperti bayangan di cermin, dan ${bagianLuas}.`
  }

  return bagianLuas.charAt(0).toUpperCase() + bagianLuas.slice(1) + '.'
}

/* ------------------------------------------------------------------
 * 3. NILAI EIGEN (λ)
 * ------------------------------------------------------------------ */

export type HasilNilaiEigen =
  | {
      jenis: 'riil'
      /** λ1 ≥ λ2 */
      lambda1: number
      lambda2: number
      /** true jika λ1 = λ2 (akar kembar) */
      kembar: boolean
    }
  | {
      jenis: 'kompleks'
      /** λ = bagianRiil ± bagianImajiner · i */
      bagianRiil: number
      bagianImajiner: number
    }

/**
 * Mencari nilai eigen dari persamaan karakteristik:
 *
 *   det(M − λI) = 0
 *   (a − λ)(d − λ) − b·c = 0
 *   λ² − (a + d)·λ + (a·d − b·c) = 0
 *   λ² − trace·λ + det = 0
 *
 * Diselesaikan dengan rumus ABC:
 *
 *   λ = ( trace ± √(trace² − 4·det) ) / 2
 *
 * Diskriminan D = trace² − 4·det:
 *   D > 0 → dua nilai eigen riil berbeda
 *   D = 0 → satu nilai eigen kembar
 *   D < 0 → nilai eigen kompleks (tidak ada arah yang tetap, semuanya berputar)
 */
export function hitungNilaiEigen(M: Matriks2x2): HasilNilaiEigen {
  const tr = trace(M)
  const det = determinan(M)
  const diskriminan = tr * tr - 4 * det

  if (diskriminan < -1e-9) {
    return {
      jenis: 'kompleks',
      bagianRiil: tr / 2,
      bagianImajiner: Math.sqrt(-diskriminan) / 2,
    }
  }

  const akar = Math.sqrt(Math.max(diskriminan, 0))
  const lambda1 = (tr + akar) / 2
  const lambda2 = (tr - akar) / 2

  return {
    jenis: 'riil',
    lambda1,
    lambda2,
    kembar: akar < 1e-6,
  }
}

/* ------------------------------------------------------------------
 * 4. VEKTOR EIGEN (v)
 * ------------------------------------------------------------------ */

/** Panjang (norma) vektor: |v| = √(x² + y²) */
export function panjangVektor(v: Vektor2): number {
  return Math.sqrt(v.x * v.x + v.y * v.y)
}

/** Menormalkan vektor supaya panjangnya 1 (hanya arahnya yang penting). */
export function normalisasi(v: Vektor2): Vektor2 {
  const p = panjangVektor(v)
  if (p < EPSILON) return { x: 0, y: 0 }
  return { x: v.x / p, y: v.y / p }
}

/**
 * Mencari vektor eigen untuk nilai eigen λ, yaitu solusi dari:
 *
 *   (M − λI) · v = 0
 *
 *   | a − λ    b   | | x |   | 0 |
 *   |   c    d − λ | | y | = | 0 |
 *
 * Dari baris pertama: (a − λ)·x + b·y = 0  →  v = (b, λ − a)
 * Dari baris kedua :  c·x + (d − λ)·y = 0  →  v = (λ − d, c)
 * Kita pilih baris yang tidak nol semua supaya hasilnya bukan vektor nol.
 * Hasil dinormalkan (panjang 1) dan diarahkan ke kuadran "positif" agar rapi.
 */
export function hitungVektorEigen(M: Matriks2x2, lambda: number): Vektor2 {
  let v: Vektor2

  if (Math.abs(M.b) > 1e-9 || Math.abs(M.a - lambda) > 1e-9) {
    v = { x: M.b, y: lambda - M.a }
    // Jika baris pertama ternyata nol semua, pakai baris kedua
    if (panjangVektor(v) < 1e-9) v = { x: lambda - M.d, y: M.c }
  } else {
    v = { x: lambda - M.d, y: M.c }
  }

  // Kasus khusus: kedua baris nol → semua vektor adalah vektor eigen, pilih sumbu X
  if (panjangVektor(v) < 1e-9) v = { x: 1, y: 0 }

  const u = normalisasi(v)
  // Rapikan arah: buat komponen x positif (atau y positif jika x = 0)
  if (u.x < -1e-9 || (Math.abs(u.x) < 1e-9 && u.y < 0)) {
    return { x: -u.x, y: -u.y }
  }
  return u
}

export type InfoVektorEigen = {
  lambda: number
  vektor: Vektor2
}

export type AnalisisEigen = {
  nilai: HasilNilaiEigen
  /** Daftar pasangan (λ, v) yang riil. Kosong jika nilai eigen kompleks. */
  vektorEigen: InfoVektorEigen[]
  /** true jika M = k·I (semua arah adalah arah eigen, contoh: identitas, perbesaran seragam) */
  semuaArahEigen: boolean
  /** true jika λ kembar tetapi hanya punya satu arah eigen (contoh: shear) */
  cacat: boolean
}

/**
 * Analisis eigen lengkap: nilai eigen + vektor eigen + kasus khusus.
 * Fungsi inilah yang dipanggil oleh tampilan simulasi.
 */
export function analisisEigen(M: Matriks2x2): AnalisisEigen {
  const nilai = hitungNilaiEigen(M)

  if (nilai.jenis === 'kompleks') {
    return { nilai, vektorEigen: [], semuaArahEigen: false, cacat: false }
  }

  // M = k·I → setiap vektor dikali k, sehingga SEMUA arah adalah arah eigen
  const skalar =
    Math.abs(M.b) < 1e-9 && Math.abs(M.c) < 1e-9 && Math.abs(M.a - M.d) < 1e-9

  if (skalar) {
    return {
      nilai,
      vektorEigen: [
        { lambda: nilai.lambda1, vektor: { x: 1, y: 0 } },
        { lambda: nilai.lambda2, vektor: { x: 0, y: 1 } },
      ],
      semuaArahEigen: true,
      cacat: false,
    }
  }

  if (nilai.kembar) {
    // λ kembar tapi bukan matriks skalar → hanya ada SATU arah eigen
    return {
      nilai,
      vektorEigen: [{ lambda: nilai.lambda1, vektor: hitungVektorEigen(M, nilai.lambda1) }],
      semuaArahEigen: false,
      cacat: true,
    }
  }

  return {
    nilai,
    vektorEigen: [
      { lambda: nilai.lambda1, vektor: hitungVektorEigen(M, nilai.lambda1) },
      { lambda: nilai.lambda2, vektor: hitungVektorEigen(M, nilai.lambda2) },
    ],
    semuaArahEigen: false,
    cacat: false,
  }
}

/** Penjelasan singkat arti sebuah nilai eigen λ. */
export function penjelasanLambda(lambda: number): string {
  if (Math.abs(lambda) < 1e-6) return 'Arah ini dipadatkan sampai jadi titik nol (panjang × 0).'
  if (Math.abs(lambda - 1) < 1e-6) return 'Arah ini tidak berubah sama sekali (panjang × 1).'
  if (Math.abs(lambda + 1) < 1e-6) return 'Arah ini dibalik 180°, panjangnya tetap (× −1).'
  if (lambda > 1) return `Vektor memanjang ${formatAngka(lambda)} kali lipat di garis yang sama.`
  if (lambda > 0) return `Vektor memendek jadi ${formatAngka(lambda)} kali semula di garis yang sama.`
  return `Vektor berbalik arah lalu ${Math.abs(lambda) > 1 ? 'memanjang' : 'memendek'} ${formatAngka(Math.abs(lambda))} kali.`
}

/* ------------------------------------------------------------------
 * 5. UTILITAS TAMPILAN
 * ------------------------------------------------------------------ */

/** Membulatkan angka maksimal 3 desimal dan menghilangkan "-0". */
export function formatAngka(n: number, desimal = 3): string {
  if (!Number.isFinite(n)) return '—'
  const dibulatkan = Number(n.toFixed(desimal))
  if (Object.is(dibulatkan, -0) || Math.abs(dibulatkan) < 10 ** -desimal) return '0'
  return dibulatkan.toString().replace('.', ',')
}

/** Membandingkan dua matriks (dipakai di mode Tantangan Mini). */
export function matriksSama(A: Matriks2x2, B: Matriks2x2, toleransi = 1e-6): boolean {
  return (
    Math.abs(A.a - B.a) < toleransi &&
    Math.abs(A.b - B.b) < toleransi &&
    Math.abs(A.c - B.c) < toleransi &&
    Math.abs(A.d - B.d) < toleransi
  )
}

/* ------------------------------------------------------------------
 * 6. DATA BANGUN & PRESET
 * ------------------------------------------------------------------ */

/** Titik-titik sudut "rumah" sederhana (dinding + atap), searah jarum jam dibalik. */
export const BENTUK_RUMAH: Vektor2[] = [
  { x: 0, y: 0 },
  { x: 2, y: 0 },
  { x: 2, y: 1.5 },
  { x: 1, y: 2.5 },
  { x: 0, y: 1.5 },
]

/** Pintu rumah (supaya terlihat jelas saat bangun dicerminkan). */
export const BENTUK_PINTU: Vektor2[] = [
  { x: 1.2, y: 0 },
  { x: 1.7, y: 0 },
  { x: 1.7, y: 0.9 },
  { x: 1.2, y: 0.9 },
]

const AKAR2_PER_2 = Math.SQRT1_2 // cos 45° = sin 45° ≈ 0,7071

export type PresetMatriks = {
  id: string
  label: string
  matriks: Matriks2x2
}

export const PRESET_MATRIKS: PresetMatriks[] = [
  { id: 'identitas', label: 'Normal (Identitas)', matriks: { a: 1, b: 0, c: 0, d: 1 } },
  { id: 'skala', label: 'Perbesar 2x (Scaling)', matriks: { a: 2, b: 0, c: 0, d: 2 } },
  { id: 'shear', label: 'Geser Miring (Shear)', matriks: { a: 1, b: 1, c: 0, d: 1 } },
  {
    id: 'rotasi',
    label: 'Putar 45° (Rotasi)',
    // Rotasi θ: [[cos θ, −sin θ], [sin θ, cos θ]]
    matriks: { a: AKAR2_PER_2, b: -AKAR2_PER_2, c: AKAR2_PER_2, d: AKAR2_PER_2 },
  },
  { id: 'refleksi', label: 'Cermin Sumbu X (Refleksi)', matriks: { a: 1, b: 0, c: 0, d: -1 } },
  { id: 'regangan', label: 'Bonus: Regangan Eigen', matriks: { a: 2, b: 1, c: 1, d: 2 } },
]
