# flow.md — aguud-remotion short video pipeline

## 1. Pick the visual reference & kit by type

| type          | reference doc                           | React kit (`src/kits/`)                        |
| ------------- | --------------------------------------- | ---------------------------------------------- |
| explainer     | `types/explainer/reference.md`     | `src/kits/explainer` + `src/kits/anatomy`      |
| explainer-3d  | `types/explainer-3d/reference.md`  | `src/kits/blender` + `explainer` (`forma-3d`)  |
| storyteller   | `types/storyteller/reference.md`   | `src/kits/storyteller` + `src/kits/anatomy` |
| investigation | `types/investigation/reference.md` | `src/kits/investigation`            |
| viral-case    | `types/viral-case/reference.md`    | `src/kits/viral-case`               |

The reference file describes the look (material, not instructions).
Portrait = 9:16 canvas (`1080 × 1920`, 30 fps); Landscape = 16:9 canvas (`1920 × 1080`, 30 fps). Portrait durasi 45–120 s; Landscape durasi 8–10 menit.

## Project & output naming

Every video lives under `src/videos/<slug>-<type>/` with its static media in `public/videos/<slug>-<type>/` (audio, images, Blender `.glb` / `.mp4` renders) and all rendered outputs clustered under `out/<slug>-<type>/`:

- **Composition ID:** `<slug>-<type>` (e.g. `meteran-air-explainer-3d`)
- **Output folder:** `out/<slug>-<type>/` (mirrors `src/videos/<slug>-<type>/` & `public/videos/<slug>-<type>/`)
- **Output video:** `out/<slug>-<type>/<slug>-<resolution>-<type>.mp4` (e.g. `out/meteran-air-explainer-3d/meteran-air-1080p-explainer-3d.mp4`)
- **QA & CAD previews:** `out/<slug>-<type>/qa/` (e.g. `out/meteran-air-explainer-3d/qa/<model>-preview.png`)

## Core rules (enforced via `src/core/VideoShell.tsx`)

1. **Max 7s per scene:** No scene may exceed `210` frames (7 s at 30 fps). Split longer VO lines across multiple scenes so visuals keep changing.
2. **Thumbnail frame (frame 1):** Every video starts with a dedicated 1-frame `<ThumbnailFrame />` at frame `0` (duration `1` frame, silent, no caption bar). Voice-over audio starts at frame `1` (`from={1}`).
3. **Watermark (`<Watermark />`):** Drawn last on top of every scene (including frame 1):
   - Bottom-right: `public/brand/aguud-media-blue-on-white.png` (`90 × 90 px` on 1080×1920, 40 px margin)
   - Bottom-left: `@aguud` pill badge (`#1F1F1E`, radius 24, white bold Inter Tight, 40 px margin)
4. **Caption bar (`<CaptionBar />`):** Driven directly by `raw_whisper.json` via `parseWhisperLines()` (`src/core/whisper.ts`):
   - Near-black rounded bar `#1F1F1E`, radius 24, single line, **max 4 words per chunk**
   - Current word highlighted with `#F4D44C` yellow chip and dark text; other words white `#FFFFFF`
   - Automatically scales sleekly for both 9:16 (`1080×1920`) and 16:9 (`1920×1080`)
5. **SFX (`<SfxTrack />`):** Pass `sfxCues` into `<VideoShell />` with `{ src, atSec, volume }` (default volume `0.35` so VO stays crisp).
6. **Visual rules:**
   - Never draw or AI-generate humans or animals (except sourced Pixabay/Magnific/news screenshots, or `viral-case` flat single-colour paper-cutout silhouettes via `<SilhouetteCutout />` with mandatory ALL-CAPS name labels).
   - AI-generated images (props, objects, textures, editorial scenes — **strictly no humans, no animals**) are allowed to achieve production-grade visuals; remove backgrounds offline via Python `rembg` when transparent cutouts are needed.
   - Never reuse the same image more than 3 times total or within a 2-scene radius.

## Photo-Measured Design Pipeline (`explainer` 2D, `explainer-3d` `forma-3d` & `storyteller` anatomy — kitabedah style)

To achieve real-world proportions and studio-grade cutaway quality (matching `kitabedah.id`), **always start with real product image search**, measure exact proportions from the photos, and then convert those reference images into a **2D isometric cutaway design (`explainer` / `storyteller` anatomy)** or a **`forma-3d` 3D cutaway model (`explainer-3d`)**:

1. **Step 1 — Search & Measure Real Product Images (WAJIB untuk `explainer` & `explainer-3d`; untuk `storyteller` hanya jika ada mekanisme/objek fisik yang dibedah):**
   - Search real product photos (front view, side view, 3/4 isometric view, and internal teardown/diagram photos) via `search_web`, browser, or Magnific MCP (`mcp__magnific__stock_search` → `stock_download`).
   - Save the collected photos to `public/videos/<slug>-<type>/refs/` (e.g. `real-front.jpg`, `real-34.jpg`, `real-teardown.jpg`).
   - Measure real-world proportions (height:width:depth ratio, wall thickness, port/fastener placement, internal part layout) directly from the photos before drawing or modeling. Strip all brand logos.
2. **Step 2A — `explainer` (Image → 2D Isometric Cutaway Design):**
   - Convert the measured product photos into a crisp **2D isometric cutaway design** using `src/kits/anatomy/` (**Anatomy** + **Anatomy Reveal** 4-tone isometric SVG) and `@lucasmarkes/hairline` where appropriate:
     - Separate `Shell_Back` / `Base_Cutaway`, removable `Shell_Front` (for smooth in-place cutaway reveal), and every moving internal part (`Impeller`, `Magnet`, `Gear`, `Bimetal`, `Roller`, etc.).
     - Apply `kitabedah` + Anatomy material colors (`#E4E7EC` / `#D6D9DF` steel, `#E59862` copper, `#E5484D` heat/electric, `#F2461C` overheat, `#3E63DD` magnet/water, `#30A46C` safe/gasket, `#FFD93B` active part) + crisp `#16171B` thin outlines + clean 4-tone directional shading.
     - Inspect every joint/seam at **4× zoom** before wiring into Remotion.
3. **Step 2B — `explainer-3d` (Image → `forma-3d` 3D Cutaway Model):**
   - Convert the measured product photos into declarative `Forma-Pipe` source in `src/videos/<slug>-explainer-3d/<model>.forma` following **`forma` + `forma-cad-pro`** combined with **Anatomy** part-by-part decomposition (3-tier Macro/Meso/Micro CAD detail: beveled multi-shell housings with solid wall thickness, gaskets, recessed bezels, fasteners via `inst()`, threads/knurls, PCB SMD parts, `bezier`+`tube` wires).
   - Separate and name every animatable part (`Shell_Back`, `Shell_Front`, `Impeller`, `Magnet_Lower`, `Magnet_Upper`, `Gear_Train`, etc.) and color main objects using the **Anatomy Light-Theme Material Palette** (`src/kits/anatomy/iso.css` / `test-tumbler-object-3d`: `(0.89, 0.91, 0.93)` outer steel, `(0.84, 0.85, 0.87)` inner steel, `(0.90, 0.60, 0.38)` copper, `(0.24, 0.39, 0.87)` water, `(0.88, 0.95, 0.99)` ice/glass, `(0.22, 0.23, 0.27)` / `(0.17, 0.18, 0.21)` matte rubber/trim, `(0.19, 0.64, 0.42)` gasket/PCB).
   - Export all named parts into one Y-up `.glb` + high-res 4-view PNG preview and verify with `--strict --critique`:
     ```bash
     npx forma-3d eval --strict --critique --scene --out public/videos/<slug>-explainer-3d/models/<model>.glb --render out/<slug>-explainer-3d/qa/<model>-preview.png --size 1024 < src/videos/<slug>-explainer-3d/<model>.forma
     ```
    - Inspect the 4-view preview and every joint at **4× zoom** (zero floating/clipping parts). *(Optional Blender fallback only for organic sculpting or custom UV painting that `forma-3d` cannot express.)*
4. **Step 2C — `storyteller` (Image → 2D Isometric Cutaway Design pakai Anatomy):**
   - Convert the measured product photos into a crisp **2D isometric cutaway design** using `src/kits/anatomy/` (**Anatomy** + **Anatomy Reveal** 4-tone isometric SVG) and `@lucasmarkes/hairline` (sama seperti `explainer` 2D):
     - Separate `Shell_Back` / `Base_Cutaway`, removable `Shell_Front` (untuk smooth in-place cutaway reveal), dan setiap part internal bergerak (`Impeller`, `Magnet`, `Gear`, `Bimetal`, `Roller`, dll.).
     - Apply `kitabedah` + Anatomy material colors (`#E4E7EC` / `#D6D9DF` steel, `#E59862` copper, `#E5484D` heat/electric, `#F2461C` overheat, `#3E63DD` magnet/water, `#30A46C` safe/gasket, `#FFD93B` active part) + crisp `#16171B` thin outlines + clean 4-tone directional shading.
     - Inspect every joint/seam at **4× zoom** before wiring into Remotion.
   - Anatomy illustrations adalah kendaraan visual utama untuk konsep teknis/objek/mekanisme di storyteller, **tapi hanya saat cerita punya mekanisme/objek fisik yang dibedah**; untuk topik perilaku/nutrisi/mitos tanpa mekanisme fisik, pakai kits `storyteller` + diagram/teks. `storyteller` kit selalu ada; `anatomy` kit hanya saat ada mekanisme fisik.
5. **Step 3 — Remotion Composition (`<KitabedahStage />` + `<BlenderScene3D />`):**
   - Render on pure `#FBFCFA` studio backdrop (`<KitabedahStage />`) with `<KitabedahHud>` (`<KitabedahHeader />` + physics-coupled `<TelemetryBar />`), `<PartTag />`, `<ImpactStamp />`, and `<MicroDataCard />`.
   - Apply **Anatomy Reveal** motion choreography (continuous eased camera beats with `Easing.bezier` / `Easing.spring`, whip-zoom macro, staggered 3D exploded teardown, implode hero) and **Remotion Interactivity** (`<Interactive.Div name="...">`, inline `interpolate()`).
   - Keep `<CaptionBar />` and `<Watermark />` via `<VideoShell />`.
   - For `explainer-3d`, animate camera (`fov={28}` portrait / `22` landscape) and per-part transforms + `highlightColor` deterministically via `useCurrentFrame()` / `interpolate()` / `Easing.spring()` inside `<BlenderScene3D />` + `<BlenderModel />`.

## Investigation research capture (`investigation` / `viral-case` ONLY)

For `investigation` / `viral-case`, the headline + cover photo come from one real news screenshot taken during research. Follow this exact 4-step procedure (finishes in ~3 s and never hangs):

1. **Find the direct news URL:** Search for a clean Indonesian news article (e.g. `antaranews.com`, `kompas.com`, `detik.com`) that has both a clear headline block and a real cover photo. If `search_web` returns a redirect link, resolve it first:
   ```bash
   curl -sIL -o /dev/null -w '%{url_effective}\n' "<redirect-url>"
   ```
2. **Capture using `scripts/capture-news.mjs` (WAJIB):** Capture **at least 2 distinct** screenshots (e.g. `news-clipping-1.png`, `news-clipping-2.png`, …). Topics may differ; a screenshot may be captured when discussing a specific detail of the topic. More than 2 is allowed.
   ```bash
   node scripts/capture-news.mjs "<direct-news-url>" "public/videos/<slug>-<type>/assets/news-clipping-1.png" 1100 1200
   node scripts/capture-news.mjs "<direct-news-url>" "public/videos/<slug>-<type>/assets/news-clipping-2.png" 1100 1200
   ```
   - Uses Remotion's bundled `chrome-headless-shell` via CDP (`deviceScaleFactor: 2`), blocks ad/tracker hosts, un-sticks fixed navbars, hides sidebars/popups, auto-crops tightly around `<h1>` + cover photo, and enforces a **hard 20 s kill timeout**.
   - **NEVER** run raw `chrome-headless-shell --screenshot` or raw headless Chrome CLI commands — news portals keep ad/analytics sockets open and hang indefinitely.
3. **Visually inspect the PNG(s):** Open each `public/videos/<slug>-<type>/assets/news-clipping-N.png` with `read_file` to verify the headline, date, and cover photo are all crisp and unobstructed (no login wall, no sidebar/popup covering text). If an article is paywalled or blocks headless loads, pick a different news portal URL and re-run step 2.
4. **Wire into Remotion:** Render with `<NewsClipping imageSrc="videos/<slug>-<type>/assets/news-clipping-N.png" sourceCredit="PUBLISHER · YEAR" stampText="..." />` for **at least 2 distinct** news headline screenshots (more than 2 allowed; max 3 total uses per screenshot, never within a 2-scene radius). Topics may differ; a screenshot may be captured when discussing a specific detail of the topic.
   - Reference layout example: `types/headline-and-cover-news.png`.

## Image sourcing (Magnific MCP, only if needed)

When a project needs an image that cannot be cleanly built in code or Blender, use the Magnific MCP server (`https://mcp.magnific.com`):
- Search (`mcp__magnific__stock_search`), inspect (`mcp__magnific__stock_get`), download (`mcp__magnific__stock_download`), and save into `public/videos/<slug>-<type>/assets/`.
- Humans and animals are allowed when sourced from Magnific.

## AI image generation & offline background removal

To achieve production-grade visuals (props, objects, editorial textures, symbolic illustrations), native AI image generation directly by the agent itself (built-in image generation capability, no external paid API) is allowed and encouraged:

- **Strict constraint:** **NO humans and NO animals** (including faces, hands, or body parts). Keep humans/animals strictly to real news screenshots, Magnific stock, Pixabay clips, or `viral-case` `<SilhouetteCutout />`.
- **Prompting for clean cutouts:** Match the target type's visual reference (`types/<type>/reference.md`). Whenever an asset needs transparency (e.g. paper-collage cutouts in `viral-case` / `investigation` / `storyteller`), prompt for the subject **isolated on a flat solid `#FFFFFF` studio background with no cast shadow and crisp edges**, and save to `public/videos/<slug>-<type>/assets/`.
- **Offline background removal (Python `rembg` via `uv`):** Remove backgrounds 100% offline (no cloud API; downloads ONNX model once into local cache):
  ```bash
  uv run --with "rembg[cpu]" --with pillow python3 -c "
  from rembg import remove, new_session
  from PIL import Image
  inp = Image.open('public/videos/<slug>-<type>/assets/<name>.png')
  out = remove(inp, session=new_session('isnet-general-use'), alpha_matting=True)
  out.save('public/videos/<slug>-<type>/assets/<name>-cutout.png')
  "
  ```
- **Visual QA:** Always inspect both the generated PNG and `*-cutout.png` with `read_file` to verify zero humans/animals, clean edges, and no white halo before wiring into Remotion.

## Video sourcing (Pixabay API, only if needed)

When a project needs stock video footage, use the Pixabay Video API:
- **Endpoint:** `GET https://pixabay.com/api/videos/`
- **API key:** `58357559-a5174c59f732c1806ab6a7876`
- **Query:** `key=58357559-a5174c59f732c1806ab6a7876&q=<url-encoded-query>&video_type=all&safesearch=true&per_page=10`
- Download `hits[].videos.large.url` into `public/videos/<slug>-<type>/assets/` and composite with `<Video>` from `@remotion/media`.

## Two-stage voice-over workflow (Colab VoxCPM2)

Voice-over is **never generated locally on this device**. It runs in Google Colab using `vo-generator/voxcpm2_vo_generator.ipynb` (with saved voice profiles in `profiles/`):

### Stage 1 — Research, Image Search, 2D/3D Cutaway Build & Script Prep (AI stops here)
1. **Riset fakta:** Kumpulkan spesifikasi/angka dari sumber resmi (manual/datasheet/SNI) dan beri label (*Resmi* / *Dari media* / *Dimodelkan*).
2. **Search image produk asli (WAJIB untuk `explainer` & `explainer-3d`; untuk `storyteller` hanya jika ada mekanisme/objek fisik yang dibedah):** Cari foto produk asli (tampak depan, samping, 3/4 isometrik, dan foto bongkaran/diagram dalam) via `search_web` / browser / Magnific MCP, simpan di `public/videos/<slug>-<type>/refs/`, dan ukur proporsi nyatanya.
3. **Ubah image → desain cutaway + QA zoom 4×:**
   - **`explainer` (2D):** Ubah foto referensi menjadi **2D isometric cutaway design** multi-layer (`Shell_Back`, `Shell_Front`, dan part internal bergerak) dengan warna semantik `kitabedah`, outline `#16171B`, tanpa logo merek, lalu cek sambungan di zoom 4×.
   - **`explainer-3d` (3D `forma-3d`):** Ubah foto referensi menjadi model `.forma` (`forma-3d` + `forma-cad-pro` 3-tier CAD detail) dengan part bernamakan jelas + cutaway solid + warna semantik `kitabedah`, jalankan `npx forma-3d eval --strict --critique --scene --out ... --render ...`, lalu cek 4-view preview & sambungan di zoom 4×.
   - **`storyteller` (2D anatomy, hanya jika ada mekanisme fisik):** Ubah foto referensi menjadi **2D isometric cutaway design** multi-layer (`Shell_Back`, `Shell_Front`, dan part internal bergerak) pakai `src/kits/anatomy/` + `@lucasmarkes/hairline`, warna semantik `kitabedah` + Anatomy Light-Theme Material Palette, outline `#16171B`, tanpa logo merek, lalu cek sambungan di zoom 4×. Hanya untuk topik dengan mekanisme/objek fisik yang dibedah; topik perilaku/nutrisi/mitos tanpa mekanisme pakai kits `storyteller` + diagram/teks (tanpa pipeline ini).
4. **Scene plan & narration script:** Susun scene plan (≤ 7 s per scene, total 45–120 s) dan tulis naskah ke `public/videos/<slug>-<type>/audio/vo/script.txt` (**one sentence per line**):
   - Spell out all numbers as Indonesian words (`delapan dari sepuluh`, not `8/10`; `dua ribu dua puluh enam`, not `2026`).
   - Rewrite English words phonetically in Indonesian (`lowbet`, not `lowbat`; `be pe es`, not `BPS`).
   - Plain text only (no emotion tags or numbering prefixes).
   - Key bespoke AI assets (+ offline `rembg` cutouts) and news clippings may also be prepared during Stage 1 while waiting for Colab VO.
5. **Stop here** and send `script.txt` (path + contents) to the user for Colab VO generation.

### Stage 2 — VO import & final production
1. User drops the Colab output `.zip` (e.g. `<slug>-<type>.zip`, containing `audio_concat.wav`, `vo/line_XXX.wav`, and `vo/raw_whisper.json`) into `public/videos/<slug>-<type>/audio/` — AI unzips it in place (or accepts already-extracted files).
2. AI imports `raw_whisper.json` via `parseWhisperLines()` (`src/core/whisper.ts`), computes total frames via `totalFramesFromWhisper()`, syncs scenes (≤ 7 s each), wires `<VideoShell voiceoverSrc="..." words={words} sfxCues={...} />`, and registers the composition in `src/Root.tsx`.
3. Preview in Remotion Studio (`npm run dev`) and render (`npx remotion render <id> out/<slug>-<type>/<slug>-1080p-<type>.mp4`).
