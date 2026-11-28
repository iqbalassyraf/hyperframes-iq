# Studio Production Workflow

This repository (`hyperframes-iq`) is the workspace for **HyperFrames video editing** and **CTR-optimized YouTube thumbnail design**.

## Google Drive Folders

| Purpose | Drive Folder | Folder ID |
| --- | --- | --- |
| Brand Logos (`Archtificial`, `Discro`, `GridWork`, `Redhand`) | [Archtificial](https://drive.google.com/drive/folders/10IWGe-BG08mJcpXM-BN3d6pKngqMht9N) | `10IWGe-BG08mJcpXM-BN3d6pKngqMht9N` |
| Active Edits & Draft Renders | [Editing](https://drive.google.com/drive/folders/16h-htwOIHXiucFmhxGPVuDfjyFBkmswD) | `16h-htwOIHXiucFmhxGPVuDfjyFBkmswD` |
| Approved / Finished Videos | [Recorded](https://drive.google.com/drive/folders/1IVzXOuYk7N9tuI1ZwTd42t0DV693ALJd) | `1IVzXOuYk7N9tuI1ZwTd42t0DV693ALJd` |

## Video Editing Loop (HyperFrames + Recordly)

1. **Recordly Layout Reference:** Soft blue/teal gradient backdrop, rounded vertical webcam PiP on the left (`~20%` width), rounded screen-recording window on the right (`~78%` width) with highlighted cursor, and clean bottom captions.
2. **Drafting:** Pull raw recordings from Drive `Editing`, edit/enhance in HyperFrames (cuts, motion graphics, overlays, captions, audio mix), render MP4, and upload versioned drafts (`v1.mp4`, `v2.mp4`, ...) back to `Editing`.
3. **Finalizing:** Once approved, move the finished video from `Editing` to `Recorded`.

## YouTube Thumbnail Design System

- **Brand Logos:** Synced locally under `brand/logos/` (`archtificial/`, `discro/`, `gridwork/`, `redhand/`).
- **Portraits:** Place transparent cutout PNGs in `brand/portraits/` for Face variants.
- **Skill:** `.agents/skills/thumbnail-designer/SKILL.md`
- **Renderer:**

```bash
node thumbnails/render.mjs thumbnails/<video-slug>
```

Outputs `output/variant-*.png` (`1280x720`, `< 2MB`) and `output/mobile-feed-preview.png` (`320px` width in simulated YouTube `#0F0F0F` dark-mode feed).
