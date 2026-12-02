---
version: 1.0
name: Archtificial Warm Editorial Playground — Frame Spec
description: >
  Video-first HyperFrames specification for Archtificial videos (1920x1080 @ 30fps).
  Warm alabaster paper (#FAF8F3), editorial ink (#141418), Instrument Serif + Inter +
  JetBrains Mono, tactile offset-shadow index cards, animated highlighter sweeps, and
  warm sand (#EFECE4) studio-desk framing for live screen demos.
unit: 1920x1080 @ 30fps (native 1.0x — never speed-warp rendered footage)
---

# Archtificial Frame Specification (`brand/FRAME.md`)

## 1. Two Visual Layers

### A. Full-Screen Editorial Motion Cutaways
- **Ground:** `#FAF8F3` with `radial-gradient(rgba(20, 20, 24, 0.085) 1.3px, transparent 1.3px)` at `32px 32px`.
- **Top Chrome (`chrome-top`):** Left `archtificial-logo-transparent-dark-text.png` (`height: 36px`); right `JetBrains Mono` kicker (`16px`, `0.16em` tracking, `#C83E20` `✱` prefix) over a `1.5px solid rgba(20,20,24,0.14)` hairline rule.
- **Tactile Index Cards:** `#FFFFFF` or soft pastel tint (`#ECFDF5`, `#EFF6FF`, `#F5F3FF`, `#FFF1F2`), `2.5px solid #141418` border, `16px–28px` radius, hard offset shadow (`6px–12px 0 #141418`), subtle `±0.6°–2.2°` tilt.
- **Motion Signature:**
  - Highlighter-marker sweep (`#FDE047` or `#A7F3D0`) animating `scaleX: 0 -> 1` behind italic serif punch words.
  - Ink SVG bezier connectors (`#141418` or `#2563EB`, `4px–8px`) drawing via `strokeDashoffset`.
  - Two-stage color-block exit wipe (`#FDE047` then `#141418`, `0.28s` `power3.inOut`) when cutting back to live product UI.

### B. Desk-Framed Live Screen Recording
- **Never** leave black pillarboxes around `16:10` (`2880×1800`) screen recordings.
- Frame live footage inside the warm studio desk (`#EFECE4`) with a crisp `3px solid #141418` border:
  ```text
  scale=1626:1016:flags=lanczos,pad=1632:1022:3:3:color=#141418,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=#EFECE4,fps=30
  ```

## 2. HyperFrames Technical Guardrails (Non-Negotiable)
1. **Static-Dedup Friendly:** Never put continuous background drift tweens (e.g., drifting `.bg-grid`) in long cutaways so HyperFrames reuses ~85–90% of hold frames.
2. **Zero CSS `transform` Conflicts:** Never declare `transform: scaleX(0)` or `transform: translateX(...)` in CSS on any element animated by GSAP — initialize with `gsap.set(...)` inside `<script>` instead.
3. **Native `1.0×` 30 fps Only:** Fix pacing by trimming pauses (`> 0.48s` → `0.16s` breath), never by `1.12×` speed-up, so animations never drop frames or micro-stutter.
4. **Sharp Encoding:** Lanczos scaling, `-crf 14` intermediate segments, `-preset fast -crf 16` final MP4 (`-movflags +faststart`).
