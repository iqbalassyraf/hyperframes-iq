# Studio Production Workflow

This repository (`hyperframes-iq`) is the workspace for **HyperFrames video editing** and **CTR-optimized YouTube thumbnail design**.

## House Style & Brand Standards

- **Brand Guidelines:** [brand/brand-guidelines.md](brand/brand-guidelines.md) — Warm Editorial Playground palette, `Instrument Serif` + `Inter` + `JetBrains Mono`, logo variants, and audio targets.
- **Video Frame Spec:** [brand/FRAME.md](brand/FRAME.md) — Demo-First Hybrid Motion rule (Full-Screen cutaways only on static/loading screens; `2.5–3.5s` transparent Flying Keyword/Logo Callouts over active UI demos), `#EFECE4` studio-desk screen framing, and HyperFrames guardrails.
- **Video Editor Skill:** [.agents/skills/archtificial-video-editor/SKILL.md](.agents/skills/archtificial-video-editor/SKILL.md) — Auto-loaded production loop for every future video edit.
- **Audio Mastering:** [scripts/audio_master.py](scripts/audio_master.py) — Measures raw SNR first (never double-denoises clean mic audio), polishes voice to `-14 LUFS`, and supports sidechain-ducked background music from `brand/audio/`.

## Google Drive Folders

| Purpose | Drive Folder | Folder ID |
| --- | --- | --- |
| Brand Logos (`Archtificial`, `Discro`, `GridWork`, `Redhand`, `Gemini`) | [Archtificial](https://drive.google.com/drive/folders/10IWGe-BG08mJcpXM-BN3d6pKngqMht9N) | `10IWGe-BG08mJcpXM-BN3d6pKngqMht9N` |
| Active Edits & Draft Renders | [Editing](https://drive.google.com/drive/folders/16h-htwOIHXiucFmhxGPVuDfjyFBkmswD) | `16h-htwOIHXiucFmhxGPVuDfjyFBkmswD` |
| Approved / Finished Videos | [Recorded](https://drive.google.com/drive/folders/1IVzXOuYk7N9tuI1ZwTd42t0DV693ALJd) | `1IVzXOuYk7N9tuI1ZwTd42t0DV693ALJd` |

## Borumi Capture + Cloud Edit Loop

1. **Capture Clean in Borumi:** `1080p @ 30fps` (or `60fps`), no burned-in captions, no AI audio filters (`BOYA mini 2` at `35–45%` macOS input + macOS `Voice Isolation` ON). Upload raw to Drive `Editing`.
2. **Edit & Master Here:** Probe audio (`scripts/audio_master.py --probe`), audit screen activity, trim only long pauses (`>= 0.72s` → `0.30s` breath) at native `1.0×` source FPS (`1:1` full-bleed `1920×1080` for `16:9` demos, `-crf 12` single-pass), pair Full-Screen Editorial cutaways (static/loading/outro) with Transparent Flying Keyword/Logo Callouts (live UI), verify visually, and upload `v1.mp4` back to `Editing`.
3. **Finalize:** Once approved, move the finished video from `Editing` to `Recorded`.

## YouTube Thumbnail Design System

- **Brand Logos:** `brand/logos/` (`archtificial/`, `discro/`, `gridwork/`, `redhand/`, `gemini/`)
- **Portraits:** `brand/portraits/`
- **Skill:** `.agents/skills/thumbnail-designer/SKILL.md`
- **Renderer:**

```bash
node thumbnails/render.mjs thumbnails/<video-slug>
```

Outputs `output/variant-*.png` (`1280x720`, `< 2MB`) and `output/mobile-feed-preview.png` (`320px` width in simulated YouTube `#0F0F0F` dark-mode feed).
