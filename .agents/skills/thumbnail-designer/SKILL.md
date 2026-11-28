---
name: thumbnail-designer
description: Design and render high-CTR YouTube video covers, thumbnails, and A/B test variants via HTML/CSS + Playwright following strict thumbnail psychology, mobile feed legibility checks, and brand alignment. Use whenever the user asks for YouTube covers, thumbnails, video covers, or A/B thumbnail variants.
---

# YouTube Thumbnail Designer

Design and export production-ready `1280x720` YouTube thumbnails using HTML/CSS and `thumbnails/render.mjs` (Playwright).

## Core Psychological Rules (Non-Negotiable)

- **Pre-Attentive Salience:** Optimize for a 300ms mobile scroll stop. Use high figure-ground contrast (e.g., pure `#000000` or deep dark backgrounds with neon/yellow/white focal elements, or monochrome subjects against saturated accent backdrops). Always align with `brand/brand-guidelines.md` if it exists.
- **Processing Fluency (3-Element Cap):** Maximum 3 focal elements per cover (e.g., Logo A + Arrow + UI Card, or Subject + Prop + Text). Reject visual clutter.
- **Information Gap (Never Repeat the Title):** Thumbnail text must NEVER duplicate words from the YouTube title. The title states the mechanism/topic; the thumbnail states the outcome, tension, loss-aversion hook, or concrete metric/price anchor.
- **Text Limit:** Maximum 4 words (ideally 1–3). Oversized, bold sans-serif typography readable at `320px` width. Highlight 1 power word in a contrasting accent color when helpful.
- **Schema Recognition:** Prefer instantly recognizable tool logos, UI mockups, or archetypal imagery over generic stock graphics.
- **Safe Zone:** Keep the bottom-right corner (`220px x 80px`) completely free of text and critical visuals so YouTube's duration badge never covers them.

## Face vs. Faceless Decision Matrix

- **Use Faceless (Default for Technical/Architecture/Tool Videos):** When the viewer cares about the system, workflow, benchmark, or outcome, skip my face so cold audiences aren't slowed down by an unfamiliar stranger. Use Visual Equations, UI Transformations, or recognizable icons/archetypes.
- **Use Face (Personal/Opinion/Story Videos):** Pull transparent cutouts from `brand/portraits/` only when credibility comes from personal experience, founder build-logs, career lessons, or emotional reactions. Require clear eye contact and a simple prop or visual anchor.

## Required Workflow Whenever Invoked

1. **Grill Me First:** Before coding any HTML, ask me at most 4 quick, clickable/multiple-choice questions (using the `grill-me` skill if installed) to lock down:
   - (a) Working video title
   - (b) Core viewer pain or payoff
   - (c) Face vs. Faceless preference
   - (d) Any specific logos/screenshots to pull from `brand/` or `assets/`
   Never guess.
2. **Propose 3 Complementary Title + Thumbnail Pairs:** Always design 3 distinct psychological angles for YouTube Test & Compare:
   - **Variant A (Visual Equation + Concrete Anchor):** Icon/Concept A + Icon/Concept B with a bold number, cost, or time anchor on a stark high-contrast canvas.
   - **Variant B (Before -> After / UI Transformation):** Clear visual progression (arrow from tool/problem to clean result/dashboard mockup) + 2–3 word outcome hook.
   - **Variant C (Human / Archetype Pattern Interrupt):** Either my portrait from `brand/portraits/` OR a universally recognizable archetype/contrast metaphor paired with a tension or regret hook.
3. **Code, Render, Verify:** Build `variant-a.html`, `variant-b.html`, and `variant-c.html` inside `thumbnails/<video-slug>/` (plus optional `meta.json` with video title, channel name, and duration for the mobile preview), run:

   ```bash
   node thumbnails/render.mjs thumbnails/<video-slug>
   ```

   and visually inspect `thumbnails/<video-slug>/output/mobile-feed-preview.png` to confirm zero text clipping, high contrast, and clear safe zones before reporting back.

## Available Brand Assets

- Logos: `brand/logos/archtificial/`, `brand/logos/discro/`, `brand/logos/gridwork/`, `brand/logos/redhand/`
- Portraits: `brand/portraits/`
- Brand Guidelines (if present): `brand/brand-guidelines.md`

## Dated Lessons Learned

