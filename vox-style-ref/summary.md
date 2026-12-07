# Summary & Visual Spec — Archival Stop-Motion Dossier (`vox-style-ref/ref.mp4`)

Dokumen ini merangkum **100% sistem visual, palette, tipografi, komponen fisik, koreografi stop-motion, dan frame referensi** yang diekstrak langsung dari `vox-style-ref/ref.mp4` (3840×2160 · 30 fps · 44.0 s · 10 tableau) sebagai acuan resmi untuk tipe **`investigation`** dan **`viral-case`**.

> **Aturan migrasi di repo ini:**
> - **COPY 100%** bahasa visual `vox-style-ref/ref.mp4` untuk tipe `investigation` (daylight archival desk) dan `viral-case` (dark-desk evidence board).
> - **BUANG SEMUA** gaya lama (background warna polos pop-art, sunburst rays, confetti segitiga/lingkaran, neon cyan/orange, banner poster 130 px).
> - **PERTAHANKAN HANYA:** `<CaptionBar />` (`src/core/CaptionBar.tsx`), `<Watermark />` (`src/core/Watermark.tsx`), alur VO 2-tahap Colab VoxCPM2 (`flow.md`), dan alur riset + screenshot berita (`scripts/capture-news.mjs`).

---

## 1. Inventaris Aset Referensi (`vox-style-ref/` & `public/assets/archival-desk/`)

### A. Video Referensi Utama
| File | Resolusi & FPS | Durasi | Jumlah Shot |
| --- | --- | --- | --- |
| [ref.mp4](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/ref.mp4) | 3840×2160 · 30 fps (16:9) | 44.0 s | 10 tableau (~4.3–4.4 s/shot) |

### B. Contact Sheets & Frame Detail (`vox-style-ref/frames/`)
- **Contact sheets (1 fps):**
  - [ref-sheet-1.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-sheet-1.png) (`00:00 → 00:23`)
  - [ref-sheet-2.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-sheet-2.png) (`00:24 → 00:44`)
- **10 key stills resolusi tinggi (1 per tableau):**
  - [ref-t03.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t03.png) — Open manila folder + B&W cutouts (white & thin crimson rim) + taped typewriter date + mini map w/ red string & star
  - [ref-t08.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t08.png) — Kraft folder + B&W archival photo + 35mm film strip + shipping tag w/ red eyelet & brass pin + boxed `ARCHIVE` stamp
  - [ref-t11.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t11.png) — Vintage map ripped vertically exposing crimson chasm `#C0412D` + brass pushpin + red string
  - [ref-t16.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t16.png) — Stacked torn-paper/manila-tab step chart (`1964 → 1968`) + red pushpin dot & string-tied peak tag
  - [ref-t21.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t21.png) — Desaturated archival environment plate + pinned photo + folded map + typewriter strips
  - [ref-t25.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t25.png) — Creased map with radial hub-and-spoke red cotton string network + taped `JAN 1968` stamped milestone card
  - [ref-t29.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t29.png) — Vintage CRT TV cutout over graph paper + flipping wall calendar + red string & brass pins
  - [ref-t34.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t34.png) — Closed kraft dossier folder (`PARIS PEACE ACCORDS`) + folded crimson paper arrow + B&W cutouts on enamel tray
  - [ref-t38.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t38.png) — Torn B&W cityscape + wide notched crimson paper arrow + triangulated brass pins & red string + purple-slate `ARCHIVAL RECORD` stamp
  - [ref-t43.png](file:///Users/aguud/Documents/agus/projects/aguud-remotion/vox-style-ref/frames/ref-t43.png) — Cold archival newsprint + torn parchment map with black zigzag hand-stitching + typewriter strip underlined by red yarn

### C. Aset Tekstur Kertas Berlapis (`public/assets/archival-desk/`)
7 foto tekstur fisik asli (bebas royalti Pixabay) yang ditumpuk berlapis di belakang setiap scene (`DossierStage` / `NoirStage`):
- `newspaper-1.jpg`, `newspaper-2.jpg` — kolom koran vintage asli & kertas koran sobek
- `manila-brown.jpg` — map/folder coklat manila halus
- `kraft-smooth.jpg`, `kraft-crumpled.jpg` — kertas kraft coklat kusut & kertas arsip putih-krem kusut
- `parchment-1.jpg`, `parchment-2.jpg` — kertas perkamen tua & kertas bernoda kopi

---

## 2. Spesifikasi Visual 100% dari `ref.mp4`

### A. Palette (Sampled Langsung dari Pixel `ref.mp4`)
~90% frame adalah kertas arsip hangat, map coklat, koran tua, dan foto B&W monokrom; ~10% adalah **Surgical Signal Red** + **Antique Brass Pushpins**:

| Peran / Material | Hex Eksak | Dipakai Untuk |
| --- | --- | --- |
| **Manila Folder Cream** | `#D9D2BE` | Bagian dalam map manila terbuka (`investigation`) |
| **Warm Kraft Manila** | `#BCA887` / `#B29266` | Sampul folder coklat, tab chart bertumpuk |
| **Aged Parchment** | `#D7CBB7` | Kartu milestone bertempel selotip, kartu bukti |
| **Archival Newsprint** | `#BBB3A7` / `#CCC6BA` | Latar koran arsip dingin, kliping berita |
| **Vintage Map Tan / Slate** | `#B29E81` / `#A49F8F` | Peta topografi daratan & laut |
| **Typewriter Strip Paper** | `#D0CBC2` / `#E2DDD2` | Potongan kertas label mesin tik |
| **Scissor-Cut Rim** | `#F0ECE1` | Pinggiran potong kertas 3–6 px pada cutout B&W |
| **Archival Charcoal Ink** | `#1C1B19` | Teks mesin tik, judul stensil, jahitan zigzag, garis peta |
| **Surgical Signal Red** | `#B62E22` / `#C0412D` / `#A53A29` / `#AD2014` | Benang merah antar pin, sobekan peta merah, panah kertas lipat, garis bawah benang merah, outline cutout utama |
| **Translucent Masking Tape** | `rgba(197, 173, 108, 0.76)` | Selotip kertas kekuningan penahan kliping & label |
| **Antique Brass Pushpin** | `#C9AD6A` → `#9A7B3E` → `#5D4623` | Paku payung kuningan dengan highlight & bayangan jatuh |
| **Boxed Archival Stamp** | `rgba(91, 82, 122, 0.78)` / `#B62E22` | Stempel kotak tipis (`ARSIP`, `TERBUKTI`, `ARSIP KASUS`) |
| **Dark Desk Base (`viral-case`)** | `#1E1C1A` / `#261E18` / `#2E1614` / `#1D2226` / `#151516` | Pencahayaan low-key desk lamp di atas tumpukan kertas/koran/map coklat |

### B. Tipografi
1. **`Courier Prime`** (monospaced typewriter, ALL-CAPS) — 80% teks di layar: strip tanggal, lokasi, tag sumber, label chart, label nama siluet. **Tidak ada teks melayang tanpa kertas.**
2. **`Oswald`** (condensed ink-stamped, 700) — khusus kartu milestone besar (`22 SEP 2016`), sampul folder (`BERKAS OTOPSI POLISI`), dan angka statistik besar (`RP 200 M`, `18 THN`).

### C. Ritme Gerak & Koreografi Background Per-Scene
- **Stepped Stop-Motion (~10–12 fps pada timeline 30 fps):** Semua gerak dikuantisasi per 3 frame (`quantizeFrame(frame, 3)`) agar terasa seperti foto stop-motion di atas meja rostrum.
- **Background Berlapis + Animasi Masuk & Keluar Per-Scene (WAJIB):**
  - Setiap scene memutar `stackVariant={0 | 1 | 2 | 3}` sehingga 2 scene bersebelahan **tidak pernah** memakai susunan kertas/koran/map yang statis atau sama.
  - **Masuk (`frame 0 → 12`):** Koran vintage meluncur dari kiri/atas, kertas kraft sobek masuk dari kanan-bawah, map coklat manila meluncur atau terbuka dari lipatan tengah (`scaleX`), lalu kliping sudut kanan-atas menempel.
  - **Keluar (9 frame terakhir scene):** Map manila menyapu keluar berlawanan arah sementara koran & kraft ditarik menjauh sehingga setiap pergantian scene terasa seperti lembaran berkas berganti di atas meja.
- **Aturan Arah Panah (`<FoldedRedArrow />`):** Panah kertas merah **wajib menunjuk fisik dari elemen sumber langsung ke target** (misal `90°` vertikal ke bawah di antara 2 kartu, atau menempel langsung di atas peta mengikuti rute nyata) — jangan pernah menunjuk ke ruang kosong.

---

## 3. Anatomi Layout Frame (9:16 — `1080 × 1920 px`)

```
┌─────────────────────────────────────────┐  y = 0
│  [Safe Margin Top ~110px]               │  ← Tepi koran tua & selotip pojok
│  [MARET 2024 · ARSIP] (TypewriterStrip) │  y ≈ 115–220 (dengan red yarn opsional)
│                                         │
│                                         │
│    LAYERED ARCHIVAL DESK STAGE          │  y ≈ 230–1520 (vertically centered)
│    (NewsClipping / VintageMap /         │  ← Di atas 4 layer kertas/koran/map coklat
│     StackedTabChart / Silhouettes /     │    yang masuk & keluar per-scene
│     TornMapFissure / DossierFolder /    │
│     RedStringNetwork + BrassPushpins /  │
│     FoldedRedArrow menuju target)       │
│                                         │
│          ┌───────────────────┐          │  y ≈ 1595–1685
│          │   <CaptionBar />  │          │  ← KEEP punyamu sendiri!
│          └───────────────────┘          │
│  [@aguud]                      [Logo]   │  ← KEEP <Watermark />!
└─────────────────────────────────────────┘  y = 1920
```

---

## 4. Pemetaan ke Komponen React (`src/kits/investigation/` & `src/kits/viral-case/`)

| Motif di `ref.mp4` | Komponen React | File |
| --- | --- | --- |
| Tumpukan koran + kraft + map coklat animasi masuk/keluar | `<DossierStage />` / `<NoirStage />` | `DossierStage.tsx`, `NoirStage.tsx` |
| Strip label mesin tik + selotip + benang merah | `<TypewriterStrip />` | `TypewriterStrip.tsx` |
| Paku payung kuningan + jaringan benang merah | `<BrassPushpin />`, `<RedStringNetwork />` | `PinAndString.tsx` |
| Panah kertas merah lipat | `<FoldedRedArrow />` | `FoldedRedArrow.tsx` |
| Sobekan peta membuka jurang merah | `<TornMapFissure />` | `TornMapFissure.tsx` |
| Grafik tangga tab kertas bertumpuk | `<StackedTabChart />` | `StackedTabChart.tsx` |
| Kliping berita asli (`scripts/capture-news.mjs`) | `<NewsClipping />` | `NewsClipping.tsx` |
| Kartu milestone, sampul folder, film strip, shipping tag | `<MilestoneCard />`, `<DossierFolderCover />`, `<FilmStrip />`, `<ShippingTag />` | `ArchivalProps.tsx` |
| Stempel arsip kotak & kartu stat | `<RubberStamp />`, `<CutoutStat />` | `RubberStamp.tsx` |
| Siluet kertas berlabel nama (`viral-case` ONLY) | `<SilhouetteCutout />` | `src/kits/viral-case/SilhouetteCutout.tsx` |
| Kuantisasi stop-motion ~10–12 fps | `quantizeFrame`, `useSteppedFrame`, `steppedProgress`, `microPaperJitter` | `stopMotion.ts` |
