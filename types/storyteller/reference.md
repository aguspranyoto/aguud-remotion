# Reference: storyteller — escalating educational storytelling short

This file describes the look and the script format to rebuild without opening the source files. It is a description of **material**, not instructions.

---

## 1. What this is

Video edukasi animasi yang dimulai dari fenomena sederhana dalam kehidupan sehari-hari, kemudian berkembang secara bertahap menuju penjelasan ilmu pengetahuan, teknologi, atau konsep yang lebih kompleks.

Prinsip utama: buat penonton penasaran, ajak mereka memahami sesuatu, lalu berikan pengetahuan baru yang tidak mereka duga.

Identitas konten:

| Elemen      | Ketentuan                              |
| ----------- | -------------------------------------- |
| Target      | Indonesia                              |
| Bahasa      | Indonesia kasual                       |
| Gaya bahasa | Aku/Kamu                               |
| Durasi      | **Portrait: 45–120 detik**. **Landscape: 8–10 menit**. |
| Platform    | YouTube Shorts, TikTok, Reels          |
| Format      | Animasi edukasi                        |
| Tone        | Ceria, lucu, energik                   |
| Penyampaian | Storytelling bertingkat                |
| Audio       | AI Text-to-Speech, satu speaker        |

---

## 2. Story formula

Video harus memiliki eskalasi informasi dari sederhana menuju kompleks.

### Hook — "Kalo kamu..."

Mulai dengan situasi sehari-hari, eksperimen sederhana, atau fenomena yang relatable.

Contoh: Kalo kamu nyalain AC, kamar kamu jadi dingin...

### Basic Explanation

Jelaskan fenomena yang terjadi dengan bahasa sederhana.

Contoh: AC ternyata memindahkan panas, bukan menciptakan udara dingin.

### Key Information — "Ini namanya..."

Perkenalkan istilah ilmiah, teknologi, atau konsep penting.

Contoh: Ini namanya refrigeran.

### Escalation

Hubungkan konsep awal dengan teknologi atau fenomena yang lebih kompleks.

Contoh: Dari refrigeran, lanjut ke sistem indoor dan outdoor AC.

### Deep Explanation

Jelaskan komponen, proses, cara kerja, atau fakta menarik secara bertahap.

### Closing

Akhiri dengan kesimpulan atau fakta menarik yang membuat penonton merasa mendapatkan ilmu baru.

### Karakteristik storytelling yang wajib dipertahankan

- "Kalo kamu..." — Hook pembuka yang relatable.
- "Nah, ini namanya..." — Memperkenalkan istilah penting.
- "Tapi tunggu dulu!" — Membangun rasa penasaran.
- "Terus, gimana caranya?" — Menjembatani penjelasan.
- Eskalasi informasi — Setiap informasi menjadi jembatan menuju pembahasan yang lebih kompleks. Jangan langsung menjelaskan topik utama. Biarkan penonton menemukan topik tersebut secara bertahap.

---

## 3. Canvas and assets

- Selalu portrait 9:16, 1080×1920, 30 fps.
- Jaga bagian penting di area aman: kira-kira 120 px dari atas, 300 px dari bawah, dan 60 px dari sisi kiri-kanan. Bagian bawah dan kanan layar biasanya tertutup caption serta tombol aplikasi.
- Gambar dari user jadi bahan utama visual. Jangan diganti stok generik atau visual yang tidak berhubungan.
- Tanpa gambar dari user, visual dibangun dari bentuk geometris, ikon vektor, diagram, angka besar, garis, dan tipografi — semuanya digambar lewat kode. Kekuatannya harus ada di komposisi dan gerak.
- Dari video referensi yang diambil adalah *alasan* video itu enak ditonton: palet warna, hierarki huruf, cara teks dan gambar bertumpuk, ritme potongan, jenis transisi, bayangan dan kedalaman, serta cara gerak mengikuti suara. Yang tidak diambil: adegan yang sama, komposisi yang sama, posisi teks yang sama, atau urutan animasi frame demi frame. Referensi dipakai sebagai inspirasi saja, bukan untuk disalin adegan per adegan. Targetnya video orisinal yang terasa serapi atau lebih rapi dari referensinya.
- Tanpa manusia atau hewan dalam bentuk apa pun — tidak ada orang, wajah, tangan, badan, siluet, maskot, atau makhluk. Ceritakan dengan objek, diagram, UI, teks, dan gerak (sesuai aturan visual di `flow.md`).
- Jauhi kesan slideshow: gambar diam di sebelah teks yang muncul pakai fade atau slide yang sama terus-menerus. Tiap adegan punya satu ide visual sendiri, tapi seluruh video tetap terasa satu keluarga.

---

## 4. Base style

Editorial modern yang bersih, minimalis, dan berani, disusun untuk layar tegak 1080×1920:

- Latar putih, abu muda, atau satu warna polos yang kontras dengan aset.
- Huruf hitam tebal dengan tingkatan ukuran yang tegas.
- Satu warna aksen terang (misalnya kuning) yang cocok dengan aset. Aksen boleh berganti antaradegan asal masih satu keluarga warna.
- Teks besar, komposisi tidak simetris, ruang kosong yang disengaja, lapisan yang saling menimpa.
- Gambar cut-out, ilustrasi, dan ikon menyatu dengan tata letak, bukan ditempel di samping teks.
- Bayangan, kedalaman, masking, motion blur, dan perubahan skala dipakai secukupnya.
- Aset user boleh dipotong, diubah ukuran, digeser, dimasking, dan ditumpuk selama detail pentingnya tetap terlihat. Jangan memotong objek utama, jangan meregangkan gambar, jangan biarkan elemen bertabrakan.

---

## 4b. Anatomy (isometric 4-tone SVG) — ilustrasi teknis

Anatomy illustrations are the primary visual vehicle for technical concepts, objects, and mechanisms inside a storyteller video, **but only when the story has a tangible mechanism/object to dissect** (e.g. body systems, devices, physical processes). For pure behavioral/nutritional/myth topics with no physical mechanism, rely on `src/kits/storyteller/` + diagrams/text. `src/kits/storyteller/` (`EditorialStage`, `KineticPhrase`, `EscalationBlock`) is always present; `src/kits/anatomy/` is present only when a physical mechanism is being illustrated (lihat AGENTS.md §Type-to-Skill Mapping item 4).

- Use `src/kits/anatomy/` (**Anatomy** + **Anatomy Reveal** isometric 4-tone SVG) + `@lucasmarkes/hairline` + **Remotion** (`remotion-markup`, `remotion-interactivity`).
- Decompose every hero object into named sub-assemblies (grip pads, base caps, gaskets, fasteners, threads, knurls, inner chambers) so every part can animate and explode cleanly.
- Follow the Anatomy Light-Theme Material Palette (lihat AGENTS.md §explainer-3d item 2) for any `.forma`/3D hero.
- Keep `<CaptionBar />` and `<Watermark />` via `<VideoShell />` unchanged (lihat `flow.md`).

## 4c. Photo-to-2D Isometric Cutaway Pipeline (WAJIB)

To match `kitabedah.id`'s solid, proportioned, non-AI-slop look, **never draw complex objects from imagination** — when the story has a tangible mechanism/object to dissect, always start from real product photos and convert them into a measured 2D isometric cutaway design using `src/kits/anatomy/`. For topics without a physical mechanism, skip this pipeline and use storyteller kits + diagrams/text:

1. **Step 1 — Search Real Product Images:**
   - Search real product photos (front view, side view, 3/4 isometric view, and internal teardown/diagram photos) via `search_web`, browser, or Magnific MCP (`mcp__magnific__stock_search` → `stock_download`).
   - Save collected photos to `public/videos/<slug>-storyteller/refs/` (`real-front.jpg`, `real-34.jpg`, `real-teardown.jpg`) and measure real proportions (aspect ratios, wall thickness, port/fastener layout, internal parts).
2. **Step 2 — Convert Image → 2D Isometric Cutaway Design:**
   - Rebuild the object in clean **isometric 3/4 perspective** as multi-layer SVG/React components or layered transparent PNG/WebP assets using `src/kits/anatomy/` (**Anatomy** + **Anatomy Reveal** 4-tone isometric SVG) and `@lucasmarkes/hairline`:
     - `Base_Cutaway` / `Shell_Back` (interior housing & cross-section with solid wall thickness)
     - `Shell_Front` (removable front casing for smooth in-place cutaway reveal)
     - Individual animatable internal parts (`Impeller`, `Magnet`, `Gear`, `Bimetal`, `Roller`, `Valve`, etc.) + animated marching-dashes flow paths (electric current `#E5484D`, water `#3E63DD`) driven by `useCurrentFrame()` and coupled 1:1 to telemetry numbers.
   - Apply `kitabedah` + Anatomy material colors (`#E4E7EC` / `#D6D9DF` steel, `#E59862` copper, `#E5484D` heat/electric, `#F2461C` overheat, `#3E63DD` magnet/water, `#30A46C` safe/gasket, `#FFD93B` active part) + crisp `#16171B` ink outlines.
3. **Step 3 — 4× Zoom Joint QA:**
   - Inspect every joint, shaft, wall edge, and overlap at **4× zoom** before rendering — zero floating parts, zero broken seams, zero logo marks.

Anatomy illustrations are the primary visual vehicle for technical concepts/objects/mechanisms in storyteller; `src/kits/storyteller/` handles typography, layout, escalation, and editorial pacing. Both kits must be present (lihat `flow.md` §Photo-Measured Design Pipeline).

## 5. Kinetic typography

Teks ikut bercerita, bukan cuma subtitle.

Teknik yang bisa dipilih sesuai isi: teks muncul tepat saat katanya diucapkan, reveal lewat mask, kata atau huruf muncul bergantian, skala dengan sedikit pantulan (overshoot), spasi huruf yang merenggang, teks keluar dari balik objek, potongan dan lapisan yang kreatif, penekanan lewat tebal, warna, atau ukuran.

Pegangan:

- Pakai font modern yang tebal dan gampang dibaca, digambar lewat kode. Jangan pakai teks hasil generate gambar karena hurufnya bisa rusak atau jadi kata palsu.
- Ejaan dan makna harus persis seperti naskah.
- Pecah jadi frasa pendek. Jangan tampilkan satu paragraf sekaligus, cukup sorot kata kuncinya.
- Bedakan dengan jelas: judul, kata kunci, teks pendukung, label kecil.
- Hindari huruf kapital acak, font yang susah dibaca, dan hiasan berlebihan.
- Ukur lebar teks dengan fungsi pengukur font sebelum menaruhnya. Kata Bahasa Indonesia sering panjang dan gampang terpotong di tepi layar.

---

## 6. Animating assets

Aset penting jangan dibiarkan diam, kecuali memang ada jeda yang disengaja.

Teknik: scale in/out, gerak terarah dan rotasi halus, parallax berlapis, reveal dengan mask, zoom kamera pelan, cropping kreatif, gerak melayang, motion blur, bayangan lembut, dan hubungan gerak antara aset dan teks.

Pakai easing (mulai pelan lalu cepat, melambat di akhir, sedikit pantulan, ancang-ancang, lalu diam dengan mantap), bukan kecepatan rata. Variasikan tekniknya per adegan.

Kalau alat penghapus latar tidak tersedia, pakai masking manual atau bingkai yang tetap menarik, dan jangan menjanjikan cut-out yang tidak bisa dibuat.

---

## 7. Transitions

Pilihan: match cut, whip, wipe searah, reveal lewat mask, bentuk yang berubah, transisi skala, transisi yang digerakkan teks, parallax berlapis, motion blur, dan elemen yang berpindah dari satu adegan ke adegan berikutnya.

Ini menu, bukan daftar wajib. Pilih yang cocok dengan isi, dan sebisa mungkin sambungkan elemen antaradegan supaya alurnya tidak terasa putus.

Hindari glitch berlebihan, putaran asal, dan kilatan tanpa alasan. Transisi juga tidak boleh menutupi penjelasan. Semua transisi harus muat di dalam durasi yang sudah dihitung, jadi transisi tidak boleh membuat video jadi lebih panjang.

---

## 8. Sync with voice

Suara adalah patokan timing. Untuk tiap frasa penting:

- tampilkan teksnya saat kata itu diucapkan,
- munculkan aset saat relevan,
- tekankan kata kunci lewat skala, warna, tebal, posisi, atau gerak,
- beri jeda visual singkat kalau penonton perlu waktu mencerna,
- samakan kecepatan animasi dengan ritme bicara.

Gerak harus terasa menjawab suara. Efek tidak boleh mengalihkan perhatian dari informasinya.

---

## 9. Caption bar

Caption lihat di `flow.md` §3.

---

## 10. Ekspresi suara

Naskah polos tanpa emotion tag. Ekspresi diatur lewat pilihan voice dan tanda baca naskah.

---

## 11. Prinsip pemilihan topik

Prioritaskan topik yang:

1. Berawal dari sesuatu yang mudah dibayangkan.
2. Memiliki penjelasan ilmiah atau logis.
3. Bisa dikembangkan menjadi pembahasan yang lebih kompleks.
4. Memiliki potensi visual animasi yang menarik.
5. Memberikan ilmu baru kepada penonton.
6. Memiliki fakta mengejutkan atau kesimpulan yang memuaskan.

Kategori topik yang bisa dikembangkan:

- Sains dan fisika.
- Teknologi sehari-hari.
- Tubuh manusia.
- Alam dan lingkungan.
- Sejarah dan peradaban.
- Transportasi dan kendaraan.
- Ekonomi dan kehidupan sosial.
- Fenomena unik di Indonesia.

---

## 12. Contoh script.txt — AC

Berikut contoh script final yang menjadi acuan untuk produksi berikutnya. Contoh standar produksi:

> Kalo kamu Nyalain AC, Panas dari Kamar kamu Pergi ke Mana?
>
> Kalo kamu nyalain AC, kamar kamu jadi dingin. Tapi... pernah nggak sih kamu mikir, panas dari kamar kamu itu sebenarnya dibuang ke mana?!
>
> Nah, ternyata AC itu nggak menciptakan udara dingin begitu aja, lho! AC justru memindahkan panas dari dalam ruangan ke luar rumah.
>
> Terus, gimana caranya?!
>
> Jadi, di dalam AC ada zat khusus yang namanya REFRIGERAN. Zat ini punya kemampuan menyerap dan melepaskan panas.
>
> Nah, di bagian indoor, ada komponen yang namanya EVAPORATOR! Di sinilah refrigeran menyerap panas dari udara kamar. Hasilnya? Udara yang tadinya panas jadi lebih dingin!
>
> Tapi tunggu dulu! Panas yang tadi diserap ternyata nggak hilang begitu aja!
>
> Panas itu dibawa menuju bagian outdoor. Di sana ada komponen yang namanya KOMPRESOR. Tugasnya menaikkan tekanan refrigeran sebelum masuk ke KONDENSOR.
>
> Nah, di kondensor inilah panas tadi dilepaskan ke udara luar! Makanya, kalau kamu berdiri di dekat AC outdoor, anginnya justru terasa panas!
>
> Terus, gimana refrigerannya bisa balik lagi?
>
> Ini tugas komponen yang namanya KATUP EKSPANSI. Komponen ini menurunkan tekanan refrigeran supaya suhunya ikut turun, lalu refrigeran kembali ke evaporator untuk menyerap panas lagi.
>
> Dan proses ini terus berulang selama AC menyala!
>
> Jadi, sekarang kamu tahu kan? AC itu sebenarnya bukan menghilangkan panas, tapi cuma memindahkan panas dari dalam kamar ke luar rumah. Keren juga ya cara kerjanya!

---

## 13. Standar output setiap kali membuat video baru

Setiap permintaan pembuatan video menggunakan standar berikut:

- [ ] Judul menarik dan memancing rasa penasaran.
- [ ] Hook dimulai dengan "Kalo kamu..." atau variasi hook yang relevan.
- [ ] Storytelling berkembang dari sederhana ke kompleks.
- [ ] Ada istilah penting yang diperkenalkan secara natural.
- [ ] Ada transisi dan eskalasi informasi.
- [ ] Informasi ilmiah sudah diperiksa akurasinya.
- [ ] Narasi menggunakan bahasa Indonesia kasual.

---

## 14. Aturan paling penting

Jangan membuat video seperti guru yang sedang mengajar di kelas.

Buat video seperti seseorang yang sedang menceritakan sesuatu yang menarik kepada temannya.

- Jangan terlalu formal.
- Jangan terlalu banyak istilah teknis sekaligus.
- Jangan memaksakan eskalasi jika tidak natural.
- Jangan mengorbankan akurasi demi sensasi.
- Jangan membuat narasi monoton.
- Pastikan penonton mendapatkan pengetahuan baru.

Tujuan akhirnya: penonton datang karena penasaran, bertahan karena storytelling, dan pulang membawa ilmu.

---

## 15. Voice-over

Voice-over lihat `flow.md` §2 — mengikuti alur dua tahap via Colab VoxCPM2 (AI berhenti di `script.txt`, user menginput hasil audio VO untuk lanjut). File ini hanya menjelaskan visual dan format naskah. Caption: lihat `flow.md` §3. SFX: lihat `flow.md` §4.
