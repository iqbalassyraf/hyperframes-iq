---
name: archtificial-video-editor
description: Edit, polish, and render Archtificial explainer and demo videos in the Warm Editorial Playground house style with non-destructive commuter-grade audio mastering and Google Drive Editing -> Recorded workflow. Auto-load whenever the user asks to edit a video or apply the house style.
---

# Archtificial Video Editor

Standardized production workflow for all Archtificial / Discro / GridWork / RedHand videos.

## Mandatory Pre-Read

Before designing any scene or touching audio:
1. Read `brand/brand-guidelines.md` (colors, typography, logo rules).
2. Read `brand/FRAME.md` (Warm Editorial Playground frame layout, desk framing, and HyperFrames guardrails).
3. Check `brand/audio/` for any available background music tracks.

## Standard Production Loop

### 1. Ingest & Transcribe
- Download raw footage from Google Drive **Editing** (`16h-htwOIHXiucFmhxGPVuDfjyFBkmswD`) into `videos/<slug>/raw/`.
- Extract audio and transcribe with `faster-whisper` (`word_timestamps=True`, `vad_filter=True`) to `videos/<slug>/work/transcript.json`.

### 2. Safe, Non-Destructive Audio Mastering
- Run `python3 scripts/audio_master.py --probe <raw-video>` first.
- **Never double-denoise:** `scripts/audio_master.py` automatically skips `afftdn` if raw noise floor is already clean (`< -65 dB`), and applies only gentle high-pass (`80 Hz`), light compression (`2:1`), and `-14 LUFS` normalization (`≤ -1.0 dBTP`).
- If a music bed is requested from `brand/audio/`, mix it at `-27 dB` under speech with automatic sidechain ducking.

### 3. Tight Pacing (Native 1.0× 30 fps)
- Trim silences `> 0.48s` down to `0.16s` (`KEEP_PAD = 0.08`) with `12ms` audio edge fades so pacing stays crisp without speed-warping or dropped frames.
- Frame `16:10` live screen recordings on the warm `#EFECE4` studio desk (`1626×1016` + `3px` `#141418` border).

### 4. HyperFrames Warm Editorial Cutaways
- Map 5–8 high-impact spoken moments to full-screen `#FAF8F3` HyperFrames cutaways (`videos/<slug>/graphics_editorial/`), using:
  - `Instrument Serif` + `Inter` + `JetBrains Mono`
  - Dark-text transparent logos from `brand/logos/`
  - Animated highlighter sweeps, tilted offset-shadow cards, ink SVG connectors, rubber stamps, and two-stage yellow + ink wipes.
- Run `hyperframes snapshot` on key timestamps and visually inspect PNGs before rendering full MP4s.
- Keep static-dedup intact (no continuous background drift; initialize transforms via `gsap.set()`).

### 5. Assemble, Verify, Deliver
- Composite at native `1.0×` 30 fps (`-preset fast -crf 16`, `-movflags +faststart`).
- Extract a 6-frame contact sheet (`editorial-verify-sheet.png`) and inspect visually with `view_file`.
- Upload draft to Google Drive **Editing** and bookmark the Drive URL (`UserFacing: true`).
- When approved, move final video to Google Drive **Recorded** (`1IVzXOuYk7N9tuI1ZwTd42t0DV693ALJd`).

## Dated Lessons Learned

- **2026-11-29 (Audio):** Never compress raw audio before measuring/gating hiss — compressing hot mic input (`-52 dB` floor) pumps hiss between words. Conversely, never apply `afftdn` when raw noise floor is already `< -65 dB`.
- **2026-11-29 (Motion Smoothness):** Never apply `1.12×` speed-up to 30 fps HyperFrames animations or screen recordings — it drops 1 in ~8 frames and causes visible micro-stutter. Fix pace via tight `> 0.48s` pause trims at native `1.0×` 30 fps.
- **2026-11-30 (Static-Dedup & StaticGuard):** Avoid continuous `bg-grid` drift so HyperFrames static-dedup saves ~85–90% render time, and initialize off-screen/zero-scale states with `gsap.set()` instead of CSS `transform`.
