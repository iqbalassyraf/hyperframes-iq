# Archtificial Brand Guidelines (Video & Thumbnails)

This document is the single source of truth for **Archtificial**, **Discro**, **GridWork**, and **RedHand** across HyperFrames videos and YouTube thumbnails.

## 1. Visual Identity: "Warm Editorial Playground"

Stand apart from generic dark-mode neon AI videos with a warm, tactile, design-led editorial system:

| Token | Hex | Role |
| --- | --- | --- |
| `paper` | `#FAF8F3` | Primary warm alabaster canvas (with subtle `1.3px` dot grid at `32px`) |
| `sand` | `#EFECE4` | Studio desk surface behind framed screen recordings & secondary pills |
| `ink` | `#141418` | Primary text, `2.5px` card borders, and hard offset shadows (`6px–12px`) |
| `yellow` | `#FDE047` | Animated highlighter-marker sweeps, ticker bars, wipe curtain 1 |
| `coral` | `#C83E20` | Accessible coral text/stamps (`#FF5A36` fill for stickers with white text) |
| `mint` | `#D1FAE5` / `#047857` | **Discro** cards, compliance shields (`PCI-DSS`, `HIPAA`), ADR checkmarks |
| `cobalt` | `#EFF6FF` / `#2563EB` | **GridWork** synthesis bridge, architecture connectors, Horizon 2 cards |
| `lilac` | `#F5F3FF` / `#7C3AED` | Horizon 3 / multi-agent cards |
| `blush` | `#FFF1F2` / `#BE123C` | "Before / Old Way" comparison cards |

## 2. Typography Pairing

| Role | Font Family | Style |
| --- | --- | --- |
| **Display / Hero** | `Instrument Serif` | Sentence case, weight `400`, negative tracking (`-0.02em`), expressive *italics* on punch words |
| **UI / Body / Cards** | `Inter` | Weight `500–800`, crisp high-contrast labels and descriptions |
| **Kickers / Tags / Specs** | `JetBrains Mono` | Uppercase tracked (`0.12em–0.16em`), prefixed with coral `✱` spike |

## 3. Logo Assets

- Always prefer **dark-text transparent logos** on `#FAF8F3` / `#FFFFFF` editorial surfaces:
  - `brand/logos/archtificial/archtificial-logo-transparent-dark-text.png`
  - `brand/logos/discro/discro-logo-transparent-dark-text.png`
  - `brand/logos/gridwork/gridwork-logo-transparent-dark-text.png`
  - `brand/logos/redhand/redhand-logo-transparent-dark-text.png`
- Use transparent marks (`*-mark-transparent.png`) for compact icon lockups and end-card product rows.
- Keep white-text variants (`*-transparent-white-text.png`) for dark-canvas YouTube thumbnails (`thumbnail-designer`).

## 4. Audio & Voice Standard

- **Target Loudness:** `-14.0 LUFS` integrated, true peak `≤ -1.0 dBTP` (YouTube & commuter-friendly).
- **Capture First, Master Gently:** Record clean in Borumi with zero in-app AI audio filters; let `scripts/audio_master.py` inspect SNR first and skip noise reduction whenever the mic is already clean (`NoiseFloor < -65 dB`).
- **Music Bed (Optional):** Place tracks in `brand/audio/` (`.m4a`, `.wav`, or `.mp3`). Mix at `-27 dB` under speech with automatic sidechain ducking.
