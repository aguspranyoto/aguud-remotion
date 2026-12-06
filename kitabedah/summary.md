# Summary & Visual Spec — kitabedah.id (`https://kitabedah.id/panduan`)

Dokumen ini merangkum **100% informasi penting, sistem visual, aset gambar, dan video** yang diambil langsung dari `https://kitabedah.id/panduan` (termasuk 6 film contoh asli + 1 video kelas Bagian 0 + seluruh ilustrasi potongan + CSS token).

> **Tujuan migrasi di repo ini:**
> - **COPY 100%** visual style `kitabedah.id` untuk tipe `explainer` (2D/isometric cutaway) dan `explainer-3d` (3D isometric cutaway).
> - **BUANG SEMUA** komponen, palette, layout, dan aturan visual lama dari `explainer` dan `explainer-3d`.
> - **PERTAHANKAN HANYA:** `<CaptionBar />` (`src/core/CaptionBar.tsx`) dan `<Watermark />` (`src/core/Watermark.tsx`).

---

## 1. Inventaris Aset yang Sudah Diunduh ke `kitabedah/`

### A. Video Film Asli (`kitabedah/videos/`)
Semua 6 film contoh dari `/panduan` + 1 video kelas gratis sudah diunduh utuh:

| File | Topik | Resolusi & FPS | Durasi | Views (per 20 Okt 2026) |
| --- | --- | --- | --- | --- |
| [meteran-air-v6.mp4](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/videos/meteran-air-v6.mp4) | Kok PDAM tahu kita pakai berapa kubik? | 540×960 · 30 fps (9:16) | 38.9 s | 1,77 jt IG · 426 rb TT |
| [matic-v3.mp4](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/videos/matic-v3.mp4) | Kok motor matic nggak pernah oper gigi? | 540×960 · 30 fps (9:16) | 42.2 s | 2,05 jt IG · 888 rb TT |
| [magic-com-v6.mp4](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/videos/magic-com-v6.mp4) | Kok magic com tahu nasinya sudah matang? | 540×960 · 30 fps (9:16) | 34.9 s | 299 rb IG · 283 rb TT |
| [mcb-jeglek-v5.mp4](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/videos/mcb-jeglek-v5.mp4) | Kenapa listrik jeglek kalau banyak alat nyala? | 540×960 · 30 fps (9:16) | 39.3 s | 297 rb IG · 129 rb TT |
| [presto-v3.mp4](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/videos/presto-v3.mp4) | Kenapa duri bandeng presto bisa lunak? | 540×960 · 30 fps (9:16) | 42.9 s | 792 rb TT · 362 rb IG |
| [token-v3.mp4](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/videos/token-v3.mp4) | Kok meteran tahu kamu udah beli token? | 540×960 · 30 fps (9:16) | 44.1 s | 429 rb IG · 145 rb TT |
| [bagian-0.mp4](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/videos/bagian-0.mp4) | Kelas Bagian 0: Lihat hasilnya dulu (Gratis) | 1280×720 · 30 fps (16:9) | 7:29 | — |

*(Catatan: di produksi kita tetap render output final di `1080×1920` 30 fps untuk 9:16 dan `1920×1080` 30 fps untuk 16:9.)*

### B. Contact Sheets & Frame Referensi (`kitabedah/frames/`)
Diekstrak langsung dari 6 film di atas untuk bedah pixel-per-pixel:
- Contact sheets:
  - [meteran-air-v6-sheet.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/frames/meteran-air-v6-sheet.png)
  - [matic-v3-sheet.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/frames/matic-v3-sheet.png)
  - [magic-com-v6-sheet.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/frames/magic-com-v6-sheet.png)
  - [mcb-jeglek-v5-sheet.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/frames/mcb-jeglek-v5-sheet.png)
  - [presto-v3-sheet.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/frames/presto-v3-sheet.png)
  - [token-v3-sheet.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/kitabedah/frames/token-v3-sheet.png)
- Stills detail: `meteran-air-t01.png`, `meteran-air-t12.png`, `meteran-air-t25.png`, `meteran-air-t35.png`, `matic-t01.png`, `matic-t15.png`, `matic-t28.png`.

### C. Gambar Ilustrasi & Referensi Web (`kitabedah/images/`)
- **`images/fig/` (18 ilustrasi potongan benda):** `fan.webp`, `galon-open.webp`, `jam.webp`, `kettle-open.webp`, `magic-com.webp`, `matic.webp`, `mcb.webp`, `presto.webp`, `pump-open.webp`, `remote.webp`, `slider-token.webp`, `slider-token-open.webp`, `stove-open.webp`, `tabung.webp`, `teflon.webp`, `token-open.webp`, `wc.webp`, `zipper.webp`.
- **`images/hero/` (3 layer cutaway meteran air):** `meter-base-2000.webp`, `meter-front-body-1520.webp`, `meter-front-top-1520.webp`.
- **`images/film/` (7 poster & filmstrip):** `magic-com.webp`, `matic-v3.webp`, `matic-v3-strip.webp`, `mcb-jeglek.webp`, `meteran-air.webp`, `presto.webp`, `token.webp`.
- **`images/kelas/` (4 thumbnail kelas):** `bagian-0.jpg` s/d `bagian-3.jpg`.
- **`images/brand/`:** `mark.svg`, `lockup-malam.svg`, `og.jpg`.
- **`raw/`:** `panduan.html`, `home.html`, `site.css`, `panduan-text.txt`.

---

## 2. Spesifikasi Visual 100% Gaya `kitabedah.id`

Hasil analisis gabungan dari `site.css`, teks panduan `/panduan`, dan inspeksi frame langsung dari 6 film MP4.

### A. Canvas & Background
| Properti | Nilai Eksak `kitabedah` | Catatan |
| --- | --- | --- |
| **Video Canvas Background** | `#FBFCFA` | Putih studio sangat bersih (*warm off-white*). **TANPA** warna krem/kuning, **TANPA** grain kertas, **TANPA** vignette. |
| **Surface / Floating Card** | `#FFFFFF` | Shadow lembut, border halus `#E8E8E3` / `#DCDCD6`. |
| **Top Fade Blend** | Linear gradient `#FBFCFA` → transparent | Bagian atas area ilustrasi/3D memudar halus ke latar `#FBFCFA` supaya menyatu mulus dengan Header & Telemetry HUD tanpa garis kotak pembatas. |

### B. Palette & Kode Warna Semantik (Wajib Konsisten di Semua Film)
Di `kitabedah`, warna **bukan hiasan** — warna adalah **kode fungsional**. Objek dasar dibuat netral (putih, abu-abu metalik, kuningan/baja kalem) sehingga bagian yang sedang dibahas langsung menonjol:

| Peran / Makna | Hex | Dipakai Untuk |
| --- | --- | --- |
| **Canvas / Studio** | `#FBFCFA` | Latar utama video (off-white bersih) |
| **Primary Ink** | `#16171B` | Headline, angka telemetry normal, outline tipis objek |
| **Secondary Ink** | `#2C2E36` / `#3A3C43` | Teks isi kartu, sub-label |
| **Muted / Unit / Axis** | `#6C6E76` / `#8A8A8F` | Satuan (`m³`, `rpm`, `°C`, `A`, `kWh`), label garis batas sparkline |
| **Merah (Panas / Listrik / Bahaya)** | `#E5484D` | Frasa penting di headline, arus listrik, panas, angka telemetry melewati batas, badge status merah (`BEBAN LEBIH`, `BERTEKANAN`, `GAS POL`, `MASAK`, `AIR HABIS`, `KORSLETING`, `PADAM`), stamp merah (`TANPA INTERNET`, `LEWAT BATAS!`, `SUDAH DIPAKAI!`) |
| **Oranye Nyala (Overheat)** | `#F2461C` | Lebih panas dari seharusnya / titik panas ekstrem |
| **Biru (Magnet / Air / Dingin)** | `#3E63DD` | Magnet (`MAGNET →`), aliran air, pendingin, stamp biru (`+ DISPENSER`, `PSSST!`) |
| **Hijau (Aman / Hangat / Aktif)** | `#30A46C` | Badge status aman/aktif (`KERAN DIBUKA`, `STASIONER`, `HANGAT`, `AMAN`, `MENDIDIH`, `MENYALA`), centang checklist |
| **Kuning (Bagian Ini, Sekarang)** | `#FFD93B` / `#FFE259` | Highlight komponen yang sedang disebut narator (roller, kampas, bimetal, pemberat, kopling), stamp komik kuning (`NGEEENG!`, `GIGIT!`, `JEGLEK!`), pill rasio/hitungan (`1,16 : 1`, `2 PUTARAN`) |
| **Amber (Gerak Lambat)** | `#E59A19` | Badge `GERAK LAMBAT` (slow-motion indicator) |
| **Dark Callout Chip** | `#2B2B30` | Label penunjuk komponen (`BALING-BALING →`, `KAMPAS GANDA →`, `MANGKOK →`, `BIMETAL →`, `KUMPARAN →`, `← PENGHITUNG`, `PULI DEPAN →`) |
| **Neutral Status Pill** | `#8A8A8F` | Badge netral (`GERAK LAMBAT 8×`, `+1 BULAN`, `SIAP`, `PADAM`) |

### C. Tipografi
Hanya menggunakan **2 keluarga font** (open-source SIL OFL, sama persis dengan `site.css`):
1. **`Inter`** (weight 500, 700, 800) — Headline, judul kartu, callout label, stamp.
   - Headline: **sentence case**, rata kiri, maks 2 baris, ukuran ~54–62 px (pada lebar 1080 px), weight 800, tracking rapat (`-0.025em`), line-height `1.12`. Kata kunci diwarnai `#E5484D`.
   - **TIDAK ADA** eyebrow uppercase di atas/bawah headline.
   - Opsional boleh pakai nomor langkah simpel seperti `1 · Sensor di tengah pelat` atau langsung pertanyaan/fakta singkat seperti `Kopling magnet tembus dinding`.
2. **`JetBrains Mono`** (weight 500, 700, 800, `font-variant-numeric: tabular-nums`) — **Ciri khas utama kitabedah**:
   - Angka telemetry besar di kiri (misal `01234,4124 m³`, `6.510 rpm`, `102.8 °C`, `5,7 A`, `120,4 °C`, `32,60 kWh`).
   - Label angka threshold di sparkline (`103`, `100`, `1.700`, `4 A`, `120`).
   - Teks di dalam Status Pill Badge (uppercase, bold, tracking `+0.08em`).
   - Sub-readout di bawah badge (`20 km/h`, `MENIT 33`, `1250 W`, `1,0 kg/cm²`, `+2:22 menit`, `+3 HARI`).

---

## 3. Anatomi Layout Frame (9:16 — `1080 × 1920 px`)

Setiap film `kitabedah` punya struktur 4 zona vertikal yang **konsisten dari detik 0 sampai selesai**:

```
┌─────────────────────────────────────────┐  y = 0
│  [Safe Margin Top ~110px]               │
│  Headline (1–2 baris, Inter 800)        │  y ≈ 110–250
│  Kata kunci berwarna merah #E5484D      │
│                                         │
│  ┌───────────┐ ┌──────────┐ ┌────────┐  │  y ≈ 270–370
│  │ 6.510 rpm │ │ /‾‾ spark│ │ STATUS │  │  ← LIVE TELEMETRY STRIP
│  │ (Mono 800)│ │ threshold│ │ 32km/h │  │    (sinkron ke fisika!)
│  └───────────┘ └──────────┘ └────────┘  │
├ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┤  ← Soft gradient fade #FBFCFA → transparent
│                                         │
│                                         │
│      FULL-BLEED ISOMETRIC CUTAWAY       │  y ≈ 360–1920
│      (2D isometric / 3D CAD cutaway)    │
│                                         │
│   [Dark Pill Callout →]  [STAMP!]       │  ← Callout & Comic Stamp
│   [Floating Micro-Card (opsional)]      │     muncul tepat di kata VO
│                                         │
│          ┌───────────────────┐          │  y ≈ 1595–1685
│          │   <CaptionBar />  │          │  ← KEEP punyamu sendiri!
│          └───────────────────┘          │
│  [@aguud]                      [Logo]   │  ← KEEP <Watermark />!
└─────────────────────────────────────────┘  y = 1920
```

*(Untuk 16:9 `1920×1080`, zona kiri-atas memegang Headline + Telemetry Strip, dan stage cutaway memenuhi area kanan/tengah full-bleed.)*

---

## 4. Komponen UI Khas `kitabedah` yang Wajib Dibuat Ulang

1. **`KitabedahStage` (menggantikan `PaperStage`):**
   - Canvas `#FBFCFA` bersih tanpa grain dan tanpa vignette.
   - Layer atas dengan soft fade gradient (`#FBFCFA` ke transparan) di belakang HUD agar teks dan telemetry selalu 100% terbaca meski kamera zoom-in penuh ke objek.
2. **`KitabedahHeader` (menggantikan `ExplainerHeader`):**
   - Headline kiri-atas (1–2 baris, Inter 800, sentence case) dengan segmen kata kunci merah `#E5484D`.
   - Tanpa eyebrow uppercase, tanpa badge `ILUSTRASI` oranye.
3. **`TelemetryBar` (komponen baru — ciri khas paling ikonik `kitabedah`):**
   - **Left:** Live tabular counter (`JetBrains Mono` Bold, ukuran besar ~64–74 px) + unit muted (`m³`, `rpm`, `°C`, `A`, `kWh`). Otomatis ganti warna ke `#E5484D` jika `alert={true}` / melewati threshold.
   - **Center (opsional):** `TelemetrySparkline` — grafik garis tipis real-time dengan 1–2 garis batas putus-putus horizontal + label mono kecil (`103` / `100`, `nahan` / `1.700`, `4 A`, `120`) + titik aktif di ujung kurva.
   - **Right:** `StatusPill` — kapsul warna semantik (`green`, `red`, `amber`, `grey`, `blue`) + optional sub-readout mono di bawahnya (`20 km/h`, `1250 W`, `MENIT 33`, `1,0 kg/cm²`, atau pill kuning `1,16 : 1`).
4. **`PartTag` (menggantikan `CalloutLabel` kuning bergaris panjang):**
   - Pill kompak gelap `#2B2B30` (teks putih bold uppercase + panah `→` / `←`), varian biru `#3E63DD` (untuk magnet/air), dan varian kuning `#FFD93B` (teks gelap, untuk highlight angka/jumlah seperti `2 PUTARAN`).
   - Ditempatkan langsung dekat komponen yang ditunjuk — bersih, tanpa garis leader panjang yang berantakan.
5. **`ImpactStamp` (komponen baru — stempel onomatopoeia / emphasis):**
   - Teks display tebal miring (`-6°` s/d `-10°`) dengan stroke tebal, pop-in cepat tepat di kata VO + opsi micro camera shake:
     - Varian kuning (`NGEEENG!`, `GIGIT!`, `JEGLEK!`): fill `#FFD93B`, stroke `#16171B`
     - Varian merah (`TANPA INTERNET`, `LEWAT BATAS!`, `SUDAH DIPAKAI!`): fill `#FFFFFF`, stroke `#E5484D`
     - Varian biru (`+ DISPENSER`, `PSSST!`): fill `#FFFFFF`, stroke `#3E63DD`
     - Varian abu (`TEK!`): fill `#FFFFFF`, stroke `#8A8A8F`
6. **`MicroDataCard` (menggantikan `InfoCard`, `GaugeCard`, `BarComparisonCard`, `ChecklistCard`, `QuoteCard`, `SpeechBubble`):**
   - Kartu mengambang super bersih hanya untuk data abstrak yang tidak bisa digambar di benda:
     - **White Data Card** (`#FFFFFF`, radius 20, shadow halus) — misal visual konversi `1 m³ = 1.000 liter` (grid 53 galon) atau dekripsi `DI DALAM OTAK METERAN` (kotak kode gelap + status terkunci/terbuka + banner `DITOLAK`).
     - **Dark Compact Checklist** (`#1F2024`, teks putih, ikon centang hijau `#30A46C`) — misal `CEK SEBELUM BELI` di film presto.

---

## 5. Gaya Ilustrasi (`explainer`) & 3D (`explainer-3d`)

Dari section `#skill` dan 6 film asli:
- **Benda asli, dicari foto produknya, diukur proporsinya, lalu diubah jadi desain 2D (`explainer`) atau model 3D `forma-3d` (`explainer-3d`) dan dibelah (cutaway):**
  - **Pipeline Photo-Measured Design (wajib untuk `explainer` & `explainer-3d`):**
    1. **Search foto produk asli:** Cari foto produk asli (tampak depan, samping, 3/4 isometrik, dan foto bongkaran/diagram dalam) via `search_web` / browser / Magnific MCP, simpan di `public/videos/<slug>-<type>/refs/`, lalu ukur proporsi aslinya tanpa menebak.
    2. **Untuk `explainer` (Image → 2D Isometric Cutaway Design):** Bangun desain cutaway isometrik 2D multi-layer (`Shell_Back`, `Shell_Front`, part internal bergerak) yang diukur dari foto asli, warna semantik `kitabedah`, outline `#16171B`, tanpa logo merek, lalu cek sambungan di zoom **4×**.
    3. **Untuk `explainer-3d` (Image → `forma-3d` 3D Cutaway Model):** Bangun model `.forma` (`forma-3d` + `forma-cad-pro` 3-tier CAD detail) yang diukur dari foto asli dengan part bernamakan jelas + cutaway solid + warna semantik `kitabedah`, validasi `--strict --critique`, cek 4-view preview di zoom **4×**, lalu ekspor `.glb` (`+Y Up`) untuk Remotion.
  - Perspektif **isometrik / orthographic 3/4** (paralel rapi, tanpa distorsi lensa wide-angle yang norak).
  - Puluhan part solid yang rapi dan saling tersambung dengan presisi mekanis.
  - **Shading:** Clean technical / cel-shaded lighting (terang, rata, bayangan lembut terarah, **tanpa** kilap plastik berlebihan, **tanpa** tekstur AI yang aneh, **tanpa** logo merek produk asli).
  - **Outline:** Garis tepi tipis tajam `#16171B` / `#2C2E36` di setiap komponen (untuk `explainer-3d`: edge crease lines yang crisp di atas permukaan solid matte/semi-matte).
  - **Gerakan & Angka Tersinkronisasi Fisika:** Angka di `TelemetryBar` dihitung dari variabel model/state yang sama dengan animasi part (misal sudut putaran baling-baling = kenaikan angka `m³`; RPM = gaya sentrifugal roller = posisi V-belt = kecepatan `km/h`).
  - **Kamera tenang & nempel ke kata:**
    - Tidak ada jeda mati; setiap kata kunci narator memicu perubahan kamera/highlight/tag/stamp/SFX.
    - Transisi kamera halus: mulai dari benda utuh → potong/belah di tempat (in-place cutaway) → dorong masuk ke part detail → geser ke part berikutnya → tarik mundur ke keseluruhan.
    - Durasi film ideal `kitabedah`: **35–45 detik** (95–130 kata), 10 beat rapat, padat tanpa basa-basi.

---

## 6. Alur Kerja & Prinsip Konten dari `/panduan`

1. **Riset fakta berjenjang sebelum gambar:** Setiap angka diberi status *Resmi* (manual/datasheet/SNI), *Dari media*, atau *Dimodelkan* (hanya untuk animasi, tidak diklaim sebagai fakta).
2. **Naskah padat sehari-hari (95–130 kata):** Setiap istilah teknis langsung dijelaskan dalam satu napas. Ejaan ucapan narator (TTS) dipisah dari tulisan layar (`mejikom` → `magic com`, `taimer` → `timer`, `seratus tiga derajat` → `103 °C`).
3. **Gambar mengikuti kata:** Kamera, `PartTag`, `ImpactStamp`, `TelemetryBar`, dan SFX dipasang tepat di timestamp kata yang diucapkan.
4. **Cek kualitas zoom 4×:** Sambungan antar part dicek sebelum render; tidak ada part melayang atau tembus sembarangan.

---

## 7. Rencana Eksekusi: Apa yang DIBUANG vs DIPERTAHANKAN di Repo Ini

*(Belum dieksekusi — menunggu review & revisi dari kamu atas summary ini.)*

### DIPERTAHANKAN (100% Tidak Diubah)
- `src/core/CaptionBar.tsx` — tetap pakai caption bar kamu.
- `src/core/Watermark.tsx` — tetap pakai `@aguud` + logo kamu.
- `src/core/VideoShell.tsx`, `src/core/SfxTrack.tsx`, `src/core/whisper.ts`, `src/core/ThumbnailFrame.tsx`.
- Kit lain di luar explainer (`storyteller`, `investigation`, `viral-case`) tidak disentuh.

### DIBUANG TOTAL & DIGANTI 100% DENGAN STYLE `kitabedah`
1. **`src/kits/explainer/`** — hapus seluruh desain lama (`PaperStage.tsx` krem + grain, `ExplainerHeader.tsx` eyebrow + badge `ILUSTRASI`, `InfoCard.tsx`, `ExplainerCards.tsx`, `ExplainerCallouts.tsx`, `palette.ts` krem/coklat) → ganti 100% dengan komponen `kitabedah`:
   - `palette.ts` (exact `#FBFCFA`, `#16171B`, `#E5484D`, `#F2461C`, `#30A46C`, `#3E63DD`, `#FFD93B`, `#E59A19`, `#2B2B30`, `#8A8A8F`)
   - `KitabedahStage.tsx` (studio off-white `#FBFCFA` + top soft fade)
   - `KitabedahHeader.tsx` (1–2 baris Inter Bold/ExtraBold + highlight merah, tanpa eyebrow)
   - `TelemetryBar.tsx` (JetBrains Mono counter + live sparkline + semantic status pill + sub-readout)
   - `PartTag.tsx` (compact dark/blue/yellow pill + arrow)
   - `ImpactStamp.tsx` (comic outline stamp + shake)
   - `MicroDataCard.tsx` (white clean data card & dark compact checklist)
2. **`src/core/fonts.ts`** — pastikan memuat **`Inter`** dan **`JetBrains Mono`** (sesuai `kitabedah`).
3. **`src/kits/blender/BlenderScene3D.tsx`** — buang lighting krem/beige hangat (`#FFFBF5` / `#CFC2B2`) dan ganti dengan lighting studio netral bersih `#FBFCFA` + opsi kamera **orthographic / low-FOV isometric** + crisp `#16171B` edge outlines agar `explainer-3d` 100% menyatu dengan gaya cutaway `kitabedah`.
4. **`references/explainer/reference.md`** dan **`references/explainer-3d/reference.md`** — hapus total isi lama (AC cream paper editorial) dan tulis ulang 100% menggunakan spesifikasi `kitabedah` ini (tetap merujuk ke `flow.md` untuk Caption & Watermark).
5. **`flow.md`** — perbarui bagian referensi/tabel `explainer` & `explainer-3d` jika ada deskripsi visual lama yang bertentangan.
6. **Video-video lama `explainer` / `explainer-3d` di `src/videos/`** — konfirmasi dulu apakah mau dihapus / di-refactor juga ke style `kitabedah`, atau biarkan/ganti dengan demo baru bergaya `kitabedah`.
