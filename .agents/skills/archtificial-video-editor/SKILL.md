---
name: archtificial-video-editor
description: Edit, polish, and render Archtificial explainer and demo videos in the Warm Editorial Playground house style with non-destructive commuter-grade audio mastering and Google Drive Editing -> Recorded workflow. Auto-load whenever the user asks to edit a video or apply the house style.
---

# Archtificial Video Editor

Standardized production workflow for all Archtificial / Discro / GridWork / RedHand videos.

## Mandatory Pre-Read

Before designing any scene or touching audio:
1. Read `brand/brand-guidelines.md` (colors, typography, logo rules).
2. Read `brand/FRAME.md` (Warm Editorial Playground frame layout, Hybrid Motion Decision Matrix, and HyperFrames guardrails).
3. Check `brand/audio/` for any available background music tracks.

## Standard Production Loop

### 1. Ingest, Screen-Audit & Transcribe
- Download raw footage from Google Drive **Editing** (`16h-htwOIHXiucFmhxGPVuDfjyFBkmswD`) into `videos/<slug>/raw/`.
- Extract audio and transcribe with `faster-whisper` (`word_timestamps=True`, `vad_filter=True`) to `videos/<slug>/work/transcript.json`.
- **Screen Activity Audit:** Extract a 12-frame contact sheet across the raw recording so you classify **Static / Loading / Conceptual** sections (~25–35%) vs. **Active Live UI Demo** sections (~65–75%). Never hide active product scrolling/clicking behind full-screen graphics!

### 2. Safe, Non-Destructive Audio Mastering
- Run `python3 scripts/audio_master.py --probe <raw-video>` first.
- **Never double-denoise:** `scripts/audio_master.py` automatically skips `afftdn` if raw noise floor is already clean (`< -62 dB`), and applies only gentle high-pass (`80 Hz`), light compression (`2:1`), and `-14 LUFS` normalization (`≤ -1.5 dBTP`).
- If a music bed is requested from `brand/audio/`, mix it at `-27 dB` under speech with automatic sidechain ducking.

### 3. Clear-Tempo Pacing (Native 1.0× Source FPS)
- Trim long silences (`>= 0.72s`) down to a comfortable `0.30s` natural breath (`KEEP_PAD = 0.15`) with `12ms` audio edge fades so pacing feels clean and effortless for non-native & commuter listeners — never speed-warp (`1.12×`) or create frantic jump cuts.
- Preserve native `1.0×` source frame rate (`60 fps` when source is `60 fps`, or `30 fps`).
- Keep `16:9` (`1920×1080`) live screen recordings **1:1 full-bleed** so small UI text stays razor-sharp; use the warm `#EFECE4` studio desk frame (`1626×1016`, `3px` `#141418` border) only for non-16:9 captures (such as `16:10` `2880×1800`).

### 4. Two-Mode Warm Editorial Motion
- **Mode A — Full-Screen Editorial Cutaways (Static/Loading/Outro Only):** Full-screen `#FAF8F3` HyperFrames scenes with `Instrument Serif` + `Inter` + `JetBrains Mono`, dark-text logos (`brand/logos/`), tilted cards, highlighter sweeps, ink SVG connectors, and two-stage yellow + ink wipes.
- **Mode B — Transparent Flying Callouts (`2.5–3.5s` over Active Live UI):** Render compact Warm Editorial keyword/logo pills with true RGBA transparency (`omitBackground: true`) positioned `48px` inside top-left or top-right safe zones so key spoken terms (`Gemini`, `Zero-LLM AST Parser`, `Horizon 1/2/3`, `Nygard ADRs`) pop on screen without obscuring the live product demo or bottom-right webcam.

### 5. Assemble, Verify, Deliver
- Composite in a **single FFmpeg pass** directly from raw video + `master_audio.wav` (never double-compress live UI through a lossy H.264 intermediate) at native source FPS (`-c:v libx264 -preset medium -crf 12 -profile:v high -level:v 4.2 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart`).
- Extract a 6-frame contact sheet (`verify-sheet.png`) plus a 1:1 `960×540` UI crop check, and inspect visually with `view_file`.
- Upload draft to Google Drive **Editing** and bookmark the Drive URL (`UserFacing: true`).
- When approved, move final video to Google Drive **Recorded** (`1IVzXOuYk7N9tuI1ZwTd42t0DV693ALJd`).

## Dated Lessons Learned

- **2026-11-29 (Audio):** Never compress raw audio before measuring/gating hiss — compressing hot mic input (`-52 dB` floor) pumps hiss between words. Conversely, never apply `afftdn` when raw noise floor is already `< -62 dB`.
- **2026-11-29 (Motion Smoothness):** Never apply `1.12×` speed-up to 30 fps HyperFrames animations or screen recordings — it drops 1 in ~8 frames and causes visible micro-stutter. Fix pace via clean pause trims at native `1.0×` source frame rate.
- **2026-11-30 (Static-Dedup & StaticGuard):** Avoid continuous `bg-grid` drift so HyperFrames static-dedup saves ~85–90% render time, and initialize off-screen/zero-scale states with `gsap.set()` instead of CSS `transform`.
- **2026-12-02 (Demo Visibility & Listening Tempo):** Keep active UI demos visible (~65–75% of runtime) using `2.5–3.5s` transparent flying keyword/logo badges instead of covering live scrolling/clicking with full-screen cutaways; use full-screen cutaways only during static explanations, loading waits, and outros, and leave comfortable `0.30s` breaths (`>= 0.72s` silence threshold) for clear listening.
- **2026-12-02 (True 1080p HD Sharpness):** Never shrink native `1920×1080` UI captures to `1760×990` (fractional `0.9167×` resampling blurs small UI text), never drop `60 fps` captures to `30 fps`, and never double-encode UI screens at `-crf 16` (`~1.5 Mbps`). Keep `16:9` demos 1:1 full-bleed at native FPS and encode in one pass at `-crf 12`.
