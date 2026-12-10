# Category: `how-to` — DIY Build / "Cara Bikin X Sendiri" (2D)

Extends `types/explainer/reference.md`. All core palette, typography, HUD, `<CaptionBar />`, and `<Watermark />` rules apply unchanged. Stage geometry defaults to the **outdoor full-bleed yard/site** style (see `categories/outdoor.md`) unless the build is genuinely indoor, in which case use `categories/indoor.md`.

---

## 1. When to Use
- **Scope:** DIY / "cara bikin X sendiri" topics where the viewer builds a working system from household materials and sees it operate. Step-by-step construction that ends in a functioning result.
- **Examples:** Cara bikin biogas sendiri di halaman rumah, cara bikin komposter, cara bikin sumur bor sederhana, cara bikin kolam ikan mini, cara bikin lampu tenaga surya sederhana.
- **Visual anchor:** The hero is a **cutaway of the thing being built** (e.g. biogas digester tank) plus its inputs/outputs, set in its real usage site (yard, kitchen, roof).

## 1b. Subject Exclusion (WAJIB)
- **NO humans and NO animals** in the scene — the reference video (`examples/explainer-how-to/`) contains human figures for scale/context, but they must never be rendered. The hero is the **build** and its inputs/outputs; surrounding context is limited to houses, fences, roads, poles, and trees.
- Humans/animals are never drawn, AI-generated, or modeled. If a real person must appear, source it only from a real photo/video/stock per the global rule in `flow.md` (Pixabay/Magnific/news screenshot).
- Human silhouettes may be used **only** as an invisible scale reference for sizing (never rendered as visible figures).

## 2. Stage Geometry (Full-Bleed Site, Build Cutaway)
- **NO Floating Miniature Slab:** Ground, yard, and surrounding context extend continuously to the frame edges (full bleed) — camera stands on site at eye level, same as `outdoor`.
- **1:1 Real-Life Scale:** Houses, fences, roads, poles, trees at true human-eye proportions relative to the hero build.
- **In-Ground / In-Site Cutaway:** Show excavations, tanks, pipes, and connections naturally recessed into or sitting on the continuous ground/yard; reveal construction layers beat-by-beat.
- **Cutaway of the Built Object:** The hero object (tank, digester, composter) is shown as a clean cutaway with labeled internal parts (`Shell`, `Pipa Masuk`, `Pipa Keluar`, `Vent`, etc.) and flow arrows (input waste → processing → output gas/fertilizer).

## 3. Construction / Layer Phasing (Beat-by-Beat Build)
Split the hero build into clean sequential layers revealed beat-by-beat, synced to narration and `<TelemetryBar />`:
- Example phasing for a biogas digester: `Yard_Cover` → `Excavation` → `Tank_Placement` → `Inlet_Pipe` → `Seal_Lid` → `Outlet_Pipe` → `Gas_Line` → `Stove_Flame` + flow arrows (`#3E63DD` water/flow, `#E5484D` heat/gas).

## 4. Camera Rhythm & Overlays
- **Rhythm:** Establishing wide shot of the site → push-in to the build cutaway → macro on the key named mechanism → pull-back verdict showing the system working.
- **Overlays:** Place `<PartTag />`, `<InspectorCard />`, `<MicroDataCard />`, `<CompactChecklistCard />`, and `<ImpactStamp />` in open whitespace; use `<ImpactStamp />` for the "aha" moments (e.g. `NYALA BIRU!`, `GAS TERKUNCI!`).

## 5. Script / Narrative Template (WAJIB — ikuti pola ini)
Naskah `how-to` selalu mengikuti pola **aksi → hasil → masalah → solusi → nama konsep → masalah baru → solusi baru → ... → verdict → penutup**, dengan gaya kasual Indonesia ("kamu", "udah", "enggak", "kayak"). Satu kalimat per baris, satu baris per beat. Referensi: `examples/explainer-how-to/vo_ind.json` (transkrip biogas).

Pola kalimat (ganti isi sesuai topik, pertahankan urutan fungsi):

1. **Aksi awal (setup):** "Kalau kamu [aksi awal dengan bahan sederhana], kamu udah punya [hasil awal]."  
   _Contoh:_ "Kalau kamu gali lubang di halaman, terus buang sisa dapur kayak kulit buah, sayuran layu, sama potongan rumput, kamu udah punya lubang kompos."
2. **Masalah:** "Tapi [kondisi buruk yang terjadi]."  
   _Contoh:_ "Tapi pas musim hujan, lubangnya kebanjiran, becek, bau busuk, dan lalatnya di mana-mana."
3. **Solusi (langkah 1):** "Jadi kamu [langkah konstruksi 1]."  
   _Contoh:_ "Jadi kamu tanam tangki tertutup di lubang itu, lalu timbun tanah. Udara dan hujan enggak bisa masuk."
4. **Mekanisme (proses):** "[Penjelasan proses yang terjadi di dalam]."  
   _Contoh:_ "Di dalam yang gelap tanpa udara, bakteri kecil makan sisa-sisa tadi dan ngeluarin gas."
5. **Nama konsep (kunci):** "Namanya [nama konsep/produk]. [Penjelasan singkat]."  
   _Contoh:_ "Namanya gas metana. Gas yang bisa nyala biru kayak api kompor."
6. **Masalah baru:** "Tapi [masalah baru yang muncul]."  
   _Contoh:_ "Tapi tiap kamu buka tutupnya buat nambah sampah, gasnya kabur."
7. **Solusi (langkah 2):** "Makanya kamu [langkah konstruksi 2]." / "Jadi kamu [langkah konstruksi 2]."  
   _Contoh:_ "Makanya kamu pasang pipa masuk yang ujungnya tercelup di bawah cairan. Sampah meluncur ke dalam, gasnya tetap terkunci."
8. **Eskalasi:** "Tapi [masalah eskalasi]." → "Jadi kamu [langkah konstruksi 3]."  
   _Contoh:_ "Tapi gasnya makin banyak sampai neken tutup tangki. Jadi kamu sambung pipa dari atas tangki lewat bawah tanah ke kompor di dapur."
9. **Hasil/aksi akhir:** "[Aksi penggunaan akhir]."  
   _Contoh:_ "Putar kerannya, nyalain korek, dan apinya nyala biru. Sampah dapur tadi sekarang bisa buat masak."
10. **Peringatan (opsional):** "Tapi ingat, [peringatan keselamatan]."  
    _Contoh:_ "Tapi ingat, jangan pernah ada api di dekat tangki."
11. **Penyelesaian limbah/byproduct:** "Tapi [masalah sisa]." → "Jadi kamu [solusi byproduct]."  
    _Contoh:_ "Tapi tangkinya terus penuh, jadi kamu bikin saluran keluar. Ampasnya meluap ke kolam kecil, jadi pupuk cair buat kebun."
12. **Verdict (hasil nyata):** "[Hasil nyata yang bisa dilihat]."  
    _Contoh:_ "Sekarang sisa makanan hari ini masak makan malam kamu dan nyuburin tomat minggu depan."
13. **Penutup:** "Selamat! Kamu udah punya [hasil akhir]." / "Habis ini mau kita bikin apa lagi?"  
    _Contoh:_ "Selamat! Kamu udah punya instalasi biogas sendiri. Habis ini mau kita bikin apa lagi?"

**Aturan naskah:**
- Satu kalimat = satu baris di `script.txt` (1 baris per 1 kalimat).
- Gaya kasual Indonesia, 1-breath per kalimat, tanpa filler.
- Setiap kalimat ≤ ~7 s / 210 frames (per `flow.md`).
- Total durasi target 45–120 s (~10–18 kalimat).
- Selalu akhiri dengan "Selamat! Kamu udah punya …" dan opsional "Habis ini mau kita bikin apa lagi?"