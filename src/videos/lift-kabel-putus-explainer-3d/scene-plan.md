# Scene Plan — `lift-kabel-putus-explainer-3d` (Portrait 9:16, 1080×1920, 30 fps)

- **Composition ID:** `lift-kabel-putus-explainer-3d`
- **Output (Stage 2):** `out/lift-kabel-putus-1080p-explainer-3d.mp4`
- **3D Models (exported via `forma-3d`):**
  - `public/videos/lift-kabel-putus-explainer-3d/models/elevator-shaft.glb` — Full cutaway elevator shaft assembly with animatable parts: `Shaft_Walls`, `Shaft_Front_Wall`, `Guide_Rails`, `Elevator_Car`, `Car_Doors_L`, `Car_Doors_R`, `Hoist_Cables`, `Counterweight`, `Traction_Motor`, `Traction_Sheave`, `EM_Brake_L`, `EM_Brake_R`, `Governor_Wheel`, `Governor_Rope`, `Pit_Buffers`.
  - `public/videos/lift-kabel-putus-explainer-3d/models/safety-gear.glb` — High-detail mechanical close-up of the under-car Otis wedge safety clamp & centrifugal governor assembly with animatable parts: `T_Guide_Rail`, `Clamp_Housing`, `Wedge_Left`, `Wedge_Right`, `Pull_Linkage`, `Spring_Block`, `Governor_Housing`, `Governor_Sheave`, `Flyweight_A`, `Flyweight_B`, `Ratchet_Ring`.

## Beat-by-beat Scene Breakdown (all scenes ≤ 5 s / 150 frames)

| Scene | Lines | 3D Model & Camera Action | 2D HUD Overlays |
| --- | --- | --- | --- |
| Frame 0 | — | `<ThumbnailFrame />` with 3D `elevator-shaft.glb` hero cutaway & glowing red safety wedges | `EXPLAINER 3D` badge, title `"Lift nggak jatuh meski kabel putus?"` |
| 01 Hook | L1 | `elevator-shaft.glb` closed shaft exterior (`Shaft_Front_Wall` opaque), camera tilts down as car drops inside | Headline `Di film:` + `langsung jatuh?`, eyebrow `MITOS FILM` |
| 02 Reality | L2 | `elevator-shaft.glb` slow orbit around shaft exterior | Headline `Di dunia nyata:` + `hampir mustahil`, SpeechBubbles `"Cuma 1 kabel?"`, `"Mati lampu jatuh?"` |
| 03 Transition | L3–L4 | `elevator-shaft.glb` **in-place cutaway**: `Shaft_Front_Wall` slides forward & fades out revealing full shaft | Headline `Semua kabel` + `putus sekaligus?`, eyebrow `KITA BONGKAR` |
| 04 Layer 1: Multi-Cables | L5 | `elevator-shaft.glb` dolly-in toward upper car roof & `Hoist_Cables` | Headline `Lapis 1:` + `bukan 1 kabel`, badge `REDUNDANSI` |
| 05 4–8 Steel Ropes | L6 | `elevator-shaft.glb` pan between `Hoist_Cables`, `Traction_Sheave`, and `Counterweight` moving in opposite directions | Callouts `6 KABEL BAJA`, `BANDUL PENYEIMBANG`, InfoCard `4–8 KABEL BAJA PILIN` |
| 06 Safety Factor | L7 | `elevator-shaft.glb` orbit around `Hoist_Cables` + `Elevator_Car` | BarComparisonCard `1 KABEL` vs `BEBAN PENUH` |
| 07 Layer 2: EM Brake | L8 | `elevator-shaft.glb` dolly-in on top machine room: `Traction_Motor`, `Traction_Sheave`, `EM_Brake_L`, `EM_Brake_R` | Headline `Lapis 2:` + `rem terbalik`, Callouts `RODA MESIN`, `REM ELEKTROMAGNETIK` |
| 08 Fail-Safe Power Cut | L9 | `elevator-shaft.glb` `Traction_Sheave` spins to a halt as `EM_Brake_L` & `EM_Brake_R` clamp inward onto drum | GaugeCard `ARUS LISTRIK: MATI → REM MENGUNCI`, badge `FAIL-SAFE` |
| 09 Worst Case | L10 | `elevator-shaft.glb` `Hoist_Cables` recoil upward & fade; `Elevator_Car` starts accelerating downward | Headline `Gimana kalau` + `semua putus?`, big sound word `KLAK!` |
| 10 Layer 3: Governor | L11 | `safety-gear.glb` dolly-in on `Governor_Sheave` inside `Governor_Housing` spinning smoothly | Headline `Lapis 3:` + `governor`, Callout `RODA GOVERNOR` |
| 11 Separate Rope | L12 | `elevator-shaft.glb` camera tracks down `Governor_Rope` alongside `Elevator_Car` | Callouts `KABEL GOVERNOR`, `TERPISAH` |
| 12 Overspeed Trigger | L13 | `safety-gear.glb` `Governor_Sheave` speeds up; `Flyweight_A` & `Flyweight_B` swing outward radially | GaugeCard `KECEPATAN KABIN: +25% OVERSPEED`, Callout `BANDUL SENTRIFUGAL` |
| 13 Governor Lock | L14 | `safety-gear.glb` flyweights engage `Ratchet_Ring`, wheel locks abruptly | Badge `TERKUNCI!`, Callout `PENGUNCI RODA` |
| 14 Linkage Pull | L15 | `safety-gear.glb` camera tilts down to `Pull_Linkage` lifting upward | Callouts `TUAS PENGUNGKIT`, `REM JEPIT BAJI` |
| 15 Wedge Clamps Bite | L16 | `safety-gear.glb` close-up on `T_Guide_Rail` as `Wedge_Left` & `Wedge_Right` slide up & clamp tight against rail web | Headline `Baji baja` + `gigit rel!`, Callouts `REL PEMANDU`, `BAJI PENJEPIT` |
| 16 Self-Tightening | L17 | `safety-gear.glb` slow orbit around locked `Clamp_Housing` + glowing red `Wedge_Left`/`Wedge_Right` biting `T_Guide_Rail` | InfoCard `MAKIN BERAT → MAKIN KENCANG` |
| 17 Pure Mechanical | L18 | `safety-gear.glb` clean hero 3/4 orbit showcasing pure mechanical linkage | InfoCard `ELISHA OTIS · 1852`, badge `TANPA LISTRIK` |
| 18 Pit Buffer | L19 | `elevator-shaft.glb` camera pans down to shaft pit: `Pit_Buffers` hydraulic pistons | Headline `Lapis terakhir:` + `peredam dasar`, Callout `PEREDAM HIDROLIK` |
| 19 Finale | L20 | `elevator-shaft.glb` wide pull-back, `Shaft_Front_Wall` smoothly re-closes partway, car parked safely | Headline `Selamat!` + `kamu sudah tahu`, ChecklistCard 4 lapis pengaman |
