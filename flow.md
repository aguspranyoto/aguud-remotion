# flow.md — aguud-remotion short video pipeline

## 1. Pick the visual reference by type

| type          | read this                               |
| ------------- | --------------------------------------- |
| explainer     | `references/explainer/reference.md`     |
| explainer-3d  | `references/explainer-3d/reference.md`  |
| storyteller   | `references/storyteller/reference.md`   |
| investigation | `references/investigation/reference.md` |
| viral-case    | `references/viral-case/reference.md`    |

The reference file describes the look (material, not instructions).
Portrait = 9:16 canvas (`1080 × 1920`, 30 fps); Landscape = 16:9 canvas (`1920 × 1080`, 30 fps).

## Project & output naming

Every video lives under `src/videos/<slug>-<type>/` with its static media in `public/videos/<slug>-<type>/` (audio, images, Blender `.glb` / `.mp4` renders):

- **Composition ID:** `<slug>-<type>` (e.g. `ban-tubeless-paku-explainer`)
- **Output video:** `out/<slug>-<resolution>-<type>.mp4` (e.g. `out/ban-tubeless-paku-1080p-explainer.mp4`)

## Core rules (enforced via `src/core/`)

1. **Max 5s per scene:** No scene may exceed `150` frames (5 s at 30 fps). Split longer VO lines across multiple scenes so visuals keep changing.
2. **Thumbnail frame (frame 1):** Every video starts with a dedicated 1-frame `<ThumbnailFrame />` at frame `0` (duration `1` frame, no caption bar). Voice-over audio starts at frame `1` (`from={1}`).
3. **Watermark (`<Watermark />`):** Drawn last on top of every scene (including frame 1):
   - Bottom-right: `public/brand/aguud-media-blue-on-white.png` (`90 × 90 px` on 1080×1920, 40 px margin)
   - Bottom-left: `@aguud` pill badge (`#1F1F1E`, radius 24, white bold Inter Tight, 40 px margin)
4. **Caption bar (`<CaptionBar />`):** Driven directly by `raw_whisper.json` / `words.json`:
   - Near-black rounded bar `#1F1F1E`, radius 24, single line, **max 4 words per chunk**
   - Current word highlighted with `#F4D44C` yellow chip and dark text; other words white `#FFFFFF`
   - 9:16 position: `y ≈ 1595 → 1685` (keeping ~235 px clear at bottom)
   - 16:9 position: `y ≈ 890 → 1050` (scaled proportionally)
5. **Visual rules:**
   - Never draw humans or animals in code (except sourced Pixabay/Magnific/news screenshots, or `viral-case` flat single-colour paper-cutout silhouettes with ALL-CAPS name labels).
   - Never reuse the same image more than 3 times total or within a 2-scene radius.

## Blender Integration

Two supported workflows inside `src/kits/blender/`:

1. **Pre-rendered Blender clips (`<BlenderClip />`):** Export MP4 / ProRes / transparent WebM from Blender into `public/videos/<slug>-<type>/blender/`, then composite behind 2D HUD overlays (`Headline`, `InfoCard`, `CaptionBar`, `Watermark`).
2. **Real-time `.glb` models (`<BlenderScene3D />` + `<BlenderModel />`):** Export `.glb` from Blender into `public/videos/<slug>-<type>/models/`, render inside `@remotion/three` `<ThreeCanvas>` with frame-accurate camera & part animations.

## Two-stage voice-over workflow (Colab VoxCPM2)

Voice-over is generated in Google Colab using `vo-generator/voxcpm2-vo-generator.ipynb`:

1. **Stage 1 — Script prep:** Write `public/videos/<slug>-<type>/audio/vo/script.txt` (1 sentence per line, numbers spelled out in Indonesian, phonetic English spelling, plain text). Stop and send `script.txt` to the user.
2. **Stage 2 — VO import & render:** User drops `audio_concat.wav`, `vo/line_XXX.wav`, and `vo/raw_whisper.json` into `public/videos/<slug>-<type>/audio/`. Sync scenes (≤ 5 s each), wire `<CaptionBar />` and SFX, preview in Remotion Studio (`npm run dev`), and render (`npx remotion render <id> out/<name>.mp4`).
