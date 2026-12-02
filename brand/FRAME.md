---
version: 1.1
name: Archtificial Warm Editorial Playground — Frame Spec
description: >
  Video-first HyperFrames specification for Archtificial videos (1920x1080 @ 30fps).
  Warm alabaster paper (#FAF8F3), editorial ink (#141418), Instrument Serif + Inter +
  JetBrains Mono, tactile offset-shadow index cards, animated highlighter sweeps,
  transparent flying keyword/logo badges over active UI demos, and warm sand (#EFECE4)
  studio-desk framing.
unit: 1920x1080 @ 30fps (native 1.0x — never speed-warp rendered footage)
---

# Archtificial Frame Specification (`brand/FRAME.md`)

## 1. Hybrid Motion Decision Matrix (Demo-First Rule)

Never hide active screen demos behind full-screen graphics. Audit frames across the raw recording first and split into two modes:

| Segment Type | Share | Visual Treatment |
| --- | --- | --- |
| **Static / Loading / Conceptual Setup / Outro** (no cursor/scroll activity) | ~25–35% | **Full-Screen Editorial Cutaway** (`#FAF8F3` paper, diagrams, tilted cards, logos, two-stage wipe out) |
| **Active Live UI Demo** (scrolling, clicking, hovering, Borumi zooms) | ~65–75% | **Keep Live Screen + Webcam Visible**, punctuated by **2.5–3.5s Transparent Flying Callouts** in top-left / top-right safe zones |

### A. Full-Screen Editorial Motion Cutaways
- **Ground:** `#FAF8F3` with `radial-gradient(rgba(20, 20, 24, 0.085) 1.3px, transparent 1.3px)` at `32px 32px`.
- **Top Chrome (`chrome-top`):** Left `archtificial-logo-transparent-dark-text.png` (`height: 36px`); right `JetBrains Mono` kicker (`16px`, `0.16em` tracking, `#C83E20` `✱` prefix) over a `1.5px solid rgba(20,20,24,0.14)` hairline rule.
- **Tactile Index Cards:** `#FFFFFF` or soft pastel tint (`#ECFDF5`, `#EFF6FF`, `#F5F3FF`, `#FFF1F2`), `2.5px solid #141418` border, `16px–28px` radius, hard offset shadow (`6px–12px 0 #141418`), subtle `±0.6°–2.2°` tilt.
- **Motion Signature:**
  - Highlighter-marker sweep (`#FDE047` or `#A7F3D0`) animating `scaleX: 0 -> 1` behind italic serif punch words.
  - Ink SVG bezier connectors (`#141418` or `#2563EB`, `4px–8px`) drawing via `strokeDashoffset`.
  - Two-stage color-block exit wipe (`#FDE047` then `#141418`, `0.28s` `power3.inOut`) when cutting back to live product UI.

### B. Transparent Flying Keyword / Logo Callouts (`2.5–3.5s`)
- **Purpose:** Visually anchor key spoken phrases (`"Gemini"`, `"Zero-LLM AST Parser"`, `"PCI-DSS"`, `"Horizon 1/2/3"`, `"Michael Nygard ADRs"`, `"1-Click SOW"`) *without* covering the live UI demo.
- **Placement:** `48px` inside top-left or top-right corners (never bottom-right webcam PiP, never center UI).
- **Styling:** Compact `#FFFFFF` or pastel-tinted Warm Editorial pill/card (`2.5px solid #141418`, `6px 6px 0 #141418` offset shadow, `JetBrains Mono` kicker + bold `Inter`/`Instrument Serif` keyword + optional `36px` logo mark).
- **Alpha Requirement:** Must render with true RGBA transparency (`omitBackground: true` → lossless RGBA `.mov` or `yuva420p`) so there is never an opaque backdrop hiding the screen.

### C. Desk-Framed Live Screen Recording
- **Never** leave black pillarboxes around screen recordings.
- Frame `16:10` (`2880×1800`) inside `#EFECE4` sand:
  ```text
  scale=1626:1016:flags=lanczos,pad=1632:1022:3:3:color=#141418,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=#EFECE4,fps=30
  ```
- Frame `16:9` (`1920×1080`) inside `#EFECE4` sand (or full-bleed when tiny text needs max width):
  ```text
  fps=30,scale=1760:990:flags=lanczos,pad=1766:996:3:3:color=#141418,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=#EFECE4
  ```

## 2. HyperFrames Technical Guardrails (Non-Negotiable)
1. **Static-Dedup Friendly:** Never put continuous background drift tweens in long cutaways so HyperFrames reuses ~85–90% of hold frames.
2. **Zero CSS `transform` Conflicts:** Never declare `transform: scaleX(0)` or `transform: translateX(...)` in CSS on any element animated by GSAP — initialize with `gsap.set(...)` inside `<script>` instead.
3. **Native `1.0×` 30 fps Only:** Fix pacing by trimming long pauses (`>= 0.72s` → `0.30s` breath for clear non-native/commuter listening), never by `1.12×` speed-up, so animations never drop frames or micro-stutter.
4. **Sharp Encoding:** Lanczos scaling, `-crf 14` intermediate segments, `-preset fast -crf 16` final MP4 (`-movflags +faststart`).
