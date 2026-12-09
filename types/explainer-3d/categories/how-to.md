# Category: `how-to` — DIY Build / "Cara Bikin X Sendiri" (3D / `forma-3d`)

Extends `types/explainer-3d/reference.md`. All core `forma-3d` → `.glb` pipeline rules, `<BlenderScene3D />` lighting, `kitabedahLook={true}`, HUD, `<CaptionBar />`, and `<Watermark />` rules apply unchanged. Stage geometry defaults to the **outdoor full-bleed yard/site** style (see `categories/outdoor.md`) unless the build is genuinely indoor, in which case use `categories/indoor.md`.

---

## 1. When to Use
- **Scope:** DIY / "cara bikin X sendiri" topics where the viewer builds a working system from household materials and sees it operate. Step-by-step construction that ends in a functioning result.
- **Examples:** Cara bikin biogas sendiri di halaman rumah, cara bikin komposter, cara bikin sumur bor sederhana, cara bikin kolam ikan mini, cara bikin lampu tenaga surya sederhana.
- **Visual anchor:** The hero is a **cutaway of the thing being built** (e.g. biogas digester tank) plus its inputs/outputs, set in its real usage site (yard, kitchen, roof), rendered as a `.glb` cutaway.

## 1b. Subject Exclusion (WAJIB)
- **NO humans and NO animals** in the scene — the reference video (`examples/explainer-how-to/`) contains human figures for scale/context, but they must never be rendered. The hero is the **build** and its inputs/outputs; surrounding context is limited to houses, fences, roads, poles, and trees.
- Humans/animals are never drawn, AI-generated, or modeled. If a real person must appear, source it only from a real photo/video/stock per the global rule in `flow.md` (Pixabay/Magnific/news screenshot).
- Human silhouettes may be used **only** as an invisible scale reference for sizing (never rendered as visible figures).

## 2. `.forma` Full-Bleed Site & Build Cutaway Structure
- **Continuous Terrain (NO Floating Miniature Slab):** Build `Terrain_Ground` (≥ 40 m × 40 m) extending past screen edges so the shot is 100% full bleed from a real-life eye-level camera standing on site. Carve any pit/excavation directly into the ground.
- **True 1:1 Architectural Scale:** Neighboring houses (`4.2–5.5 m`), perimeter fence (`1.6 m`), road (`5.5 m`), utility poles (`7.5 m`), trees (`4.0–5.5 m`) at true human-eye proportions relative to the hero build.
- **Cutaway of the Built Object:** Model the hero as a clean cutaway with named animatable parts (`Shell_Front`, `Shell_Back`, `Inlet_Pipe`, `Outlet_Pipe`, `Gas_Line`, `Stove`) plus `<FlowPath3D />` for input/output flows (`#3E63DD` water/flow, `#E5484D` heat/gas).
- **Construction Layer Phasing:** Model each construction stage as its own named part (`Yard_Cover`, `Excavation`, `Tank_Placement`, `Inlet_Pipe`, `Seal_Lid`, `Outlet_Pipe`, `Gas_Line`, `Stove_Flame`) and animate sequentially via `parts.<Name>.opacity`, `positionOffset`, and `scale` + `<FlowPath3D />` driven by `useCurrentFrame()`.

## 3. Real-Life Eye-Level Camera (`fov={48}`–`52`)
- Place `<BlenderScene3D fov={50}>` at human eye-level standing on site (`y ≈ 1.7–2.4 m`), looking across the yard/neighborhood and tilting down into the build/excavation.
- Ensure `<KitabedahStage>`'s top fade keeps `<KitabedahHeader />` + `<TelemetryBar />` crisp over the upper sky/horizon (`#FBFCFA`).

## 4. 3D Maquette Material Palette
- **Ground / Yard:** Muted lawn/earth `(0.85, 0.86, 0.82)`; **Subsoil / Pit Walls:** `(0.77, 0.75, 0.71)` (`#C4BEB4`).
- **Desaturated Surrounding Context:** Houses `(0.90, 0.91, 0.89)` (`#E6E7E3`), road `(0.72, 0.73, 0.71)` (`#B8BAB6`), muted sage foliage `(0.82, 0.85, 0.82)` (`#D2D9D1`, never saturated bright green), utility poles `(0.62, 0.64, 0.62)` (`#9FA29E`).
- **Hero Build (Full Semantic Color):** Hero casing `#D6D8D6` / `#C8C9C6`, water/flow `#3E63DD`, heat/gas `#E5484D`, active part `#FFD93B`, safe/active `#30A46C`.

## 5. Camera Rhythm & Overlays
- **Rhythm:** Establishing wide shot of the site → push-in to the build cutaway → whip-zoom macro on the key named mechanism → pull-back verdict showing the system working.
- **Overlays:** Place `<PartTag />`, `<InspectorCard />`, `<MicroDataCard />`, `<CompactChecklistCard />`, and `<ImpactStamp />` in open whitespace; use `<ImpactStamp />` for the "aha" moments (e.g. `NYALA BIRU!`, `GAS TERKUNCI!`).

## 6. Script / Narrative Template (WAJIB — ikuti pola ini)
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
- Setiap kalimat ≤ ~5 s / 150 frames (per `flow.md`).
- Total durasi target 45–120 s (~10–18 kalimat).
- Selalu akhiri dengan "Selamat! Kamu udah punya …" dan opsional "Habis ini mau kita bikin apa lagi?"

## 7. QA
- Verify `npx forma-3d eval --strict --critique --scene ...` passes with zero clipping/z-fighting and inspect full-bleed camera stills at eye-level.