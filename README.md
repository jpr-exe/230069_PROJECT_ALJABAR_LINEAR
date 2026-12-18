# EigenQuest 2D: Lab Transformasi & Vektor Eigen

Aplikasi web edukasi interaktif untuk mata kuliah **Aljabar Linier (Teknik Informatika)** yang memvisualisasikan transformasi linier matriks `2×2`, determinan, nilai eigen ($\lambda$), vektor eigen ($\mathbf{v}$), dan invers matriks secara *real-time* di bidang Kartesius 2D.

---

## Latar Belakang & Tujuan

Konsep Aljabar Linier sering terasa abstrak apabila hanya dipelajari melalui deretan angka dan rumus aljabar. **EigenQuest 2D** hadir sebagai laboratorium visual interaktif agar pengguna dapat langsung melihat bagaimana sebuah matriks `2×2` mengubah ruang dan bentuk bangun 2D (berbentuk rumah beserta pintunya) pada bidang Kartesius.

Tujuan utama aplikasi ini:
1. Menunjukkan hubungan langsung antara entri matriks `M` dengan pergeseran vektor basis $\mathbf{i} = (1, 0)$ dan $\mathbf{j} = (0, 1)$.
2. Memvisualisasikan makna geometris **determinan** (perubahan luas, pembalikan orientasi, atau ruang yang gepeng menjadi garis/titik).
3. Membuktikan secara visual bahwa **vektor eigen** tetap berada pada garis lintasannya selama animasi transformasi berlangsung.
4. Menyediakan latihan interaktif beserta pembuktian **invers matriks** langkah demi langkah.

---

## Fitur Aplikasi

1. **Menu Utama (`components/eigen/main-menu.tsx`)**
   Gerbang navigasi utama menuju tiga mode: **Mulai Simulasi**, **Panduan Konsep**, dan **Tantangan Mini**.
2. **Ruang Simulasi (`components/eigen/simulation-room.tsx`)**
   - **Input Matriks 2×2 (`matrix-input.tsx`):** Mengubah nilai elemen $a, b, c, d$ secara bebas.
   - **6 Preset Cepat:** *Normal (Identitas)*, *Perbesar 2x (Scaling)*, *Geser Miring (Shear)*, *Putar 45° (Rotasi)*, *Cermin Sumbu X (Refleksi)*, dan *Regangan Eigen*.
   - **Kanvas Koordinat SVG (`coordinate-canvas.tsx`):** Menampilkan grid tertransformasi, bayangan posisi rumah awal (garis putus-putus), rumah hasil transformasi (biru), vektor basis $\mathbf{i}$ dan $\mathbf{j}$, serta garis *span* dan panah vektor eigen berwarna kuning. Dilengkapi tombol **Putar/Jeda Animasi**, **Reset**, dan slider **Proses Transformasi (0%–100%)**.
   - **Panel Analisis Real-Time (`results-panel.tsx`):** Menghitung dan menjelaskan determinan, nilai eigen ($\lambda_1, \lambda_2$ termasuk akar kembar & kompleks), dan vektor eigen ($\mathbf{v}_1, \mathbf{v}_2$ termasuk kasus matriks skalar & matriks *shear*/cacat).
3. **Panduan Konsep (`components/eigen/concept-guide.tsx`)**
   Ringkasan materi Transformasi Linier, Vektor Eigen, Nilai Eigen, serta daftar lokasi fungsi perhitungan di dalam kode.
4. **Tantangan Mini & Bukti Invers (`components/eigen/mini-challenge.tsx`, `inverse-steps.tsx`)**
   Kuis visual 6 level (*Rumah Raksasa*, *Bayangan di Danau*, *Rumah Tidur Siang*, *Rumah Kena Angin*, *Rumah Gepeng*, dan *Pulangkan Rumahnya*). Pada Level 6 (*Pulangkan Rumahnya*), aplikasi menampilkan pembuktian langkah demi langkah bahwa $M^{-1} \cdot M = I$.

---

## Teknologi yang Digunakan

- **Framework:** Next.js 16 (App Router) & React 19
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS v4 & Lucide Icons
- **Grafik:** Kanvas SVG kustom (`CoordinateCanvas`)
- **Mesin Hitung:** Ditulis manual di `utils/aljabarLinier.ts` tanpa library matematika eksternal

---

## Cara Menjalankan Aplikasi

### 1. Menjalankan Secara Lokal

**Prasyarat:**
- [Node.js](https://nodejs.org/) (disarankan versi LTS terbaru)
- `pnpm` (atau `npm` bawaan Node.js)

**Langkah-langkah:**

1. **Clone repositori ini** (jika mengunduh dari GitHub):
   ```bash
   git clone https://github.com/jpr-exe/230069_PROJECT_ALJABAR_LINEAR.git
   cd 230069_PROJECT_ALJABAR_LINEAR
   ```

2. **Instal seluruh dependensi:**
   ```bash
   pnpm install
   ```
   *(Jika tidak memakai pnpm, Anda bisa menjalankan `npm install`.)*

3. **Jalankan server pengembangan (*development*):**
   ```bash
   pnpm dev
   ```
   *(Atau `npm run dev`.)*

4. **Buka aplikasi di browser:**
   Akses alamat berikut:
   ```text
   http://localhost:3000
   ```

5. **Menjalankan mode produksi (opsional):**
   ```bash
   pnpm build
   pnpm start
   ```

### 2. Menjalankan Secara Online (Deploy ke Vercel)

Proyek ini dibangun dengan Next.js dan sudah terintegrasi dengan `@vercel/analytics` pada `app/layout.tsx`, sehingga siap langsung di-deploy secara online:
1. Push repositori ini ke GitHub.
2. Buka [Vercel](https://vercel.com/), login menggunakan akun GitHub, lalu klik **Add New Project**.
3. Pilih repositori proyek ini, biarkan pengaturan build default Next.js, lalu klik **Deploy**.
4. Setelah proses selesai, aplikasi dapat diakses langsung melalui URL publik dari Vercel.

---

## Arsitektur & Struktur Folder

```text
├── app/
│   ├── globals.css                 # Styling global & variabel warna tema gelap
│   ├── layout.tsx                  # Root layout, font, metadata, & Vercel Analytics
│   └── page.tsx                    # Entry point halaman utama (/)
├── components/
│   ├── eigen/
│   │   ├── eigen-quest-game.tsx    # Pengelola navigasi 4 layar (menu, simulasi, panduan, tantangan)
│   │   ├── main-menu.tsx           # Halaman depan / menu utama
│   │   ├── simulation-room.tsx     # Ruang simulasi & kontrol animasi
│   │   ├── matrix-input.tsx        # Input matriks 2×2 (a, b, c, d)
│   │   ├── coordinate-canvas.tsx   # Kanvas SVG bidang Kartesius & transformasi bangun
│   │   ├── results-panel.tsx       # Panel hasil determinan, nilai eigen, & vektor eigen
│   │   ├── concept-guide.tsx       # Halaman panduan konsep & daftar lokasi kode
│   │   ├── mini-challenge.tsx      # Mode kuis Tantangan Mini 6 level
│   │   ├── inverse-steps.tsx       # Pembuktian invers matriks M⁻¹ · M = I
│   │   └── back-button.tsx         # Tombol kembali ke menu utama
│   └── ui/
│       └── button.tsx              # Komponen tombol dasar UI
└── utils/
    └── aljabarLinier.ts            # Seluruh rumus & fungsi perhitungan Aljabar Linier
```

---

## Pemetaan Konsep Aljabar Linier dalam Kode

Seluruh logika matematika dipusatkan di `utils/aljabarLinier.ts` (kecuali tampilan langkah invers di `components/eigen/inverse-steps.tsx`):

| Konsep Aljabar Linier | Rumus / Prinsip | Implementasi di Kode |
| :--- | :--- | :--- |
| **Transformasi Linier** | $M \cdot \mathbf{v} = (ax + by,\; cx + dy)$ | `kaliMatriksVektor(M, v)`, `transformasiTitik(M, titik)` |
| **Komposisi Matriks** | $A \cdot B$ | `kaliMatriks(A, B)` |
| **Interpolasi Animasi** | $M(t) = (1 - t)I + tM$ | `interpolasiMatriks(M, t)` |
| **Determinan & Trace** | $\det(M) = ad - bc$, $\text{tr}(M) = a + d$ | `determinan(M)`, `trace(M)`, `penjelasanDeterminan(det)` |
| **Nilai Eigen ($\lambda$)** | $\det(M - \lambda I) = 0 \Rightarrow \lambda^2 - \text{tr}\cdot\lambda + \det = 0$ | `hitungNilaiEigen(M)` |
| **Vektor Eigen ($\mathbf{v}$)** | $(M - \lambda I)\mathbf{v} = \mathbf{0}$ + normalisasi | `hitungVektorEigen(M, lambda)`, `panjangVektor(v)`, `normalisasi(v)`, `analisisEigen(M)` |
| **Invers Matriks `2×2`** | $M^{-1} = \frac{1}{\det(M)}\text{adj}(M)$, verifikasi $M^{-1}\cdot M = I$ | `InverseSteps` di `components/eigen/inverse-steps.tsx` |
# 230069_PROJECT_ALJABAR_LINEAR
