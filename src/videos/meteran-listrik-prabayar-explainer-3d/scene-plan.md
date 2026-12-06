# Scene Plan — `meteran-listrik-prabayar-explainer-3d` (Portrait 9:16, 1080×1920, 30 fps)

- **Composition ID:** `meteran-listrik-prabayar-explainer-3d`
- **Output (Stage 2):** `out/meteran-listrik-prabayar-1080p-explainer-3d.mp4`
- **3D Models (already exported via `forma-3d`):**
  - `public/videos/meteran-listrik-prabayar-explainer-3d/models/prepaid-meter.glb` (14 named parts: `Back_Housing`, `Front_Cover`, `LCD_Screen`, `Keypad_Buttons`, `Keypad_Enter`, `Keypad_Back`, `Status_LED`, `PCB_Board`, `Crypto_Chip`, `Chip_Core`, `Relay_Switch`, `Copper_Shunt`, `Buzzer_Unit`, `Terminal_Block`)
  - `public/videos/meteran-listrik-prabayar-explainer-3d/models/crypto-vault.glb` (6 named parts: `Chip_Base`, `Decoder_IC`, `IC_Pins`, `Secret_Key`, `Token_Shell`, `CRC_Seal`)

## Beat-by-beat Scene Breakdown (all scenes ≤ 5 s / 150 frames)

| Scene | Lines | Visual / 3D Action | 2D HUD Overlays |
| --- | --- | --- | --- |
| Frame 0 | — | `<ThumbnailFrame />` with 3D meter visual & title `"Meteran listrik tahu token tanpa internet?"` | `EXPLAINER 3D` badge |
| 01 Hook | L1 | `prepaid-meter.glb` closed, slow orbit, `Status_LED` pulsing red | Headline `Bunyi tit tit` + `tengah malam`, InfoCard `SALDO: 4,2 kWh` |
| 02 Offline Mystery | L2 | `prepaid-meter.glb` slow dolly-in on front/side | Headline `Nggak ada` + `internetnya?`, SpeechBubbles `"Ada Wi-Fi?"`, `"Pakai SIM card?"` |
| 03 Transition | L3–L4 | `prepaid-meter.glb` rotates to 3/4 angle, `Front_Cover` starts loosening | Headline `Gimana bisa` + `tahu valid?`, eyebrow `KITA BONGKAR` |
| 04 3D Cutaway | L5 | `prepaid-meter.glb` **in-place cutaway**: `Front_Cover`, `LCD_Screen`, `Keypad_*` slide forward & fade revealing `PCB_Board` + `Crypto_Chip` | Callout `CHIP KRIPTOGRAFI` + `PCB UTAMA` |
| 05 Secret Key | L6 | `crypto-vault.glb` hero: `Secret_Key` rotates into place above `Decoder_IC` | Headline `Kunci rahasia` + `sejak pabrik`, InfoCard `DECODER KEY · 64-BIT` |
| 06 Shared Key | L7 | `crypto-vault.glb` slow pan, key glowing | Two side-by-side cards: `① METERAN RUMAH` ↔ `② SERVER PLN` |
| 07 STS Standard | L8 | `crypto-vault.glb` dolly-in on `Token_Shell` | Headline `Standar global` + `STS`, InfoCard `IEC 62055-41 · OFFLINE` |
| 08 66-bit Packet | L9 | `crypto-vault.glb` `Token_Shell` hovering & turning | Headline `20 digit =` + `66-bit data`, InfoCard `20 ANGKA DESIMAL` |
| 09 Packet Contents | L10 | `crypto-vault.glb` `Token_Shell` + `CRC_Seal` highlighted | ChecklistCard: `JUMLAH kWh`, `WAKTU (TID)`, `KODE CRC` |
| 10 Encryption | L11 | `crypto-vault.glb` `Secret_Key` turns to lock `Token_Shell` | Headline `Diacak pakai` + `kunci unik`, Callout `ENKRIPSI STS` |
| 11 Offline Decrypt | L12 | `crypto-vault.glb` `Token_Shell` drops onto `Decoder_IC`, `Secret_Key` unlocks | Headline `Dibuka langsung` + `di chip`, badge `OFFLINE` |
| 12 Check 1: CRC | L13 | `crypto-vault.glb` `CRC_Seal` pulses red / shakes on mismatch | Headline `Cek 1: salah` + `1 angka?`, Callout `CRC 16-BIT` |
| 13 Reject LCD | L14 | `prepaid-meter.glb` close-up on `LCD_Screen` + red `Status_LED` | InfoCard `STATUS: GAGAL / PERIKSA` (accentRed) |
| 14 Check 2: TID | L15 | `crypto-vault.glb` dolly on `Decoder_IC` | Headline `Cek 2: cek` + `riwayat waktu`, InfoCard `MEMORI ~50 TOKEN` |
| 15 Anti-Replay | L16 | `prepaid-meter.glb` front-3/4 | SpeechBubble `"Token lama dipakai lagi?"` + red badge `DITOLAK` |
| 16 Relay & Power | L17 | `prepaid-meter.glb` cutaway focused on `Relay_Switch`, `Copper_Shunt`, `Buzzer_Unit` | Callouts `SAKLAR RELAY` + `BUZZER DIAM`, InfoCard `SALDO MASUK ✓` |
| 17 Myth Bust | L18 | `crypto-vault.glb` wide orbit | BarComparisonCard / InfoCard `PELUANG TEBAK: 1 : 65.536+` |
| 18 Finale | L19 | `prepaid-meter.glb` reassembles (`Front_Cover` slides back shut cleanly) | Headline `Selamat!` + `kamu sudah tahu` |
