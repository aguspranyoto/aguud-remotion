# flow.md — aguud-remotion short video pipeline

## 1. Pick the visual reference & kit by type

| type          | reference doc                           | React kit (`src/kits/`)    |
| ------------- | --------------------------------------- | -------------------------- |
| explainer     | `references/explainer/reference.md`     | `src/kits/explainer`       |
| explainer-3d  | `references/explainer-3d/reference.md`  | `src/kits/blender` + `explainer` |
| storyteller   | `references/storyteller/reference.md`   | `src/kits/storyteller`     |
| investigation | `references/investigation/reference.md` | `src/kits/investigation`   |
| viral-case    | `references/viral-case/reference.md`    | `src/kits/viral-case`      |

The reference file describes the look (material, not instructions).
Portrait = 9:16 canvas (`1080 × 1920`, 30 fps); Landscape = 16:9 canvas (`1920 × 1080`, 30 fps).

## Project & output naming

Every video lives under `src/videos/<slug>-<type>/` with its static media in `public/videos/<slug>-<type>/` (audio, images, Blender `.glb` / `.mp4` renders):

- **Composition ID:** `<slug>-<type>` (e.g. `ban-tubeless-paku-explainer`)
- **Output video:** `out/<slug>-<resolution>-<type>.mp4` (e.g. `out/ban-tubeless-paku-1080p-explainer.mp4`)

## Core rules (enforced via `src/core/VideoShell.tsx`)

1. **Max 5s per scene:** No scene may exceed `150` frames (5 s at 30 fps). Split longer VO lines across multiple scenes so visuals keep changing.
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
   - Never draw humans or animals in code (except sourced Pixabay/Magnific/news screenshots, or `viral-case` flat single-colour paper-cutout silhouettes via `<SilhouetteCutout />` with mandatory ALL-CAPS name labels).
   - Never reuse the same image more than 3 times total or within a 2-scene radius.

## 3D Model Pipeline (`forma-3d` + optional Blender → `src/kits/blender/`)

- **Primary `explainer-3d` workflow — `forma-3d` (pure-Rust WASM, zero Blender needed) → `.glb` → `<BlenderScene3D />` + `<BlenderModel />`:**
  - Follow the `forma` + `forma-cad-pro` skills (3-tier Macro/Meso/Micro CAD detail: beveled multi-shell housings, gaskets, recessed bezels, fasteners via `inst()`, PCB SMD parts, `bezier`+`tube` wires, and `--critique` QA).
  - Write declarative `Forma-Pipe` source in `src/videos/<slug>-explainer-3d/<model>.forma` with named parts (`Back_Housing`, `Front_Cover`, `Fan_Rotor`, `Copper_Coil`).
  - Export all named parts into one Y-up `.glb` + high-res 4-view PNG preview in ~25–80 ms:
    ```bash
    npx forma-3d eval --strict --critique --scene --out public/videos/<slug>-explainer-3d/models/<model>.glb --render out/<model>-preview.png --size 1024 < src/videos/<slug>-explainer-3d/<model>.forma
    ```
  - Animate camera (`cameraPosition` / `cameraLookAt`) and named parts (`parts`) frame-by-frame in Remotion via `<BlenderModel />`.
- **Optional Blender (GUI / MCP) fallback:** For organic sculpting, UV painting, or heavy Cycles/Eevee renders, export `.glb` into `models/` or `.mp4`/`.webm` into `blender/` and composite with `<BlenderModel />` or `<BlenderClip />`.

## Investigation research capture (`investigation` / `viral-case` ONLY)

For `investigation` / `viral-case`, the headline + cover photo come from one real news screenshot taken during research:

- Open the viral news URL in a desktop browser (`devicePixelRatio 2`), screenshot one frame holding both the headline block (publisher masthead + headline + author + date/time) and the cover photo.
- Save the PNG (≥1600 px wide) into `public/videos/<slug>-<type>/assets/` and render it with `<NewsClipping imageSrc="..." sourceCredit="PUBLISHER · YEAR" stampText="..." />`.
- Reference layout example: `references/headline-and-cover-news.png`.

## Image sourcing (Magnific MCP, only if needed)

When a project needs an image that cannot be cleanly built in code or Blender, use the Magnific MCP server (`https://mcp.magnific.com`):
- Search (`mcp__magnific__stock_search`), inspect (`mcp__magnific__stock_get`), download (`mcp__magnific__stock_download`), and save into `public/videos/<slug>-<type>/assets/`.
- Humans and animals are allowed when sourced from Magnific.

## Video sourcing (Pixabay API, only if needed)

When a project needs stock video footage, use the Pixabay Video API:
- **Endpoint:** `GET https://pixabay.com/api/videos/`
- **API key:** `58357559-a5174c59f732c1806ab6a7876`
- **Query:** `key=58357559-a5174c59f732c1806ab6a7876&q=<url-encoded-query>&video_type=all&safesearch=true&per_page=10`
- Download `hits[].videos.large.url` into `public/videos/<slug>-<type>/assets/` and composite with `<Video>` from `@remotion/media`.

## Two-stage voice-over workflow (Colab VoxCPM2)

Voice-over is **never generated locally on this device**. It runs in Google Colab using `vo-generator/voxcpm2_vo_generator.ipynb` (with saved voice profiles in `profiles/`):

### Stage 1 — Script prep (AI stops here)
1. Research the topic, plan scenes (≤ 5 s per scene), and prepare visual assets / Blender renders.
2. Write the narration script to `public/videos/<slug>-<type>/audio/vo/script.txt` with **one sentence per line**:
   - Spell out all numbers as Indonesian words (`delapan dari sepuluh`, not `8/10`; `dua ribu dua puluh enam`, not `2026`).
   - Rewrite English words phonetically in Indonesian (`lowbet`, not `lowbat`; `be pe es`, not `BPS`).
   - Plain text only (no emotion tags or numbering prefixes).
3. **Stop here** and send `script.txt` (path + contents) to the user for Colab VO generation.

### Stage 2 — VO import & final production
1. User drops the Colab output `.zip` (e.g. `<slug>-<type>.zip`, containing `audio_concat.wav`, `vo/line_XXX.wav`, and `vo/raw_whisper.json`) into `public/videos/<slug>-<type>/audio/` — AI unzips it in place (or accepts already-extracted files).
2. AI imports `raw_whisper.json` via `parseWhisperLines()` (`src/core/whisper.ts`), computes total frames via `totalFramesFromWhisper()`, syncs scenes (≤ 5 s each), wires `<VideoShell voiceoverSrc="..." words={words} sfxCues={...} />`, and registers the composition in `src/Root.tsx`.
3. Preview in Remotion Studio (`npm run dev`) and render (`npx remotion render <id> out/<slug>-1080p-<type>.mp4`).
