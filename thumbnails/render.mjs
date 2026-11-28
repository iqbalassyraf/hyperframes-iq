#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const MAX_BYTES = 2 * 1024 * 1024; // YouTube 2MB limit
const WIDTH = 1280;
const HEIGHT = 720;

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function labelFromFilename(filename) {
  const stem = path.basename(filename, '.html');
  return stem
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

async function readMeta(targetDir) {
  const metaPath = path.join(targetDir, 'meta.json');
  try {
    const raw = await fs.readFile(metaPath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function launchBrowser() {
  try {
    return await chromium.launch({ headless: true });
  } catch (err) {
    // Graceful fallback to system Chrome if bundled Playwright Chromium is unavailable
    for (const executablePath of [
      '/usr/bin/google-chrome',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
    ]) {
      try {
        await fs.access(executablePath);
        return await chromium.launch({ headless: true, executablePath });
      } catch {
        // try next
      }
    }
    throw err;
  }
}

async function main() {
  const inputArg = process.argv[2];
  if (!inputArg) {
    console.error('Usage: node thumbnails/render.mjs <folder-path>');
    console.error('Example: node thumbnails/render.mjs thumbnails/vid-01');
    process.exit(1);
  }

  const targetDir = path.resolve(process.cwd(), inputArg);
  const stat = await fs.stat(targetDir).catch(() => null);
  if (!stat || !stat.isDirectory()) {
    console.error(`Error: Directory not found: ${targetDir}`);
    process.exit(1);
  }

  const entries = await fs.readdir(targetDir);
  const variantFiles = entries
    .filter((f) => /^variant-.*\.html$/i.test(f))
    .sort((a, b) => a.localeCompare(b));

  if (variantFiles.length === 0) {
    console.error(`Error: No variant-*.html files found in ${targetDir}`);
    process.exit(1);
  }

  const outputDir = path.join(targetDir, 'output');
  await fs.mkdir(outputDir, { recursive: true });

  const meta = await readMeta(targetDir);
  const defaultTitle =
    meta.title ||
    path
      .basename(targetDir)
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
  const defaultChannel = meta.channel || 'Archtificial';
  const defaultDuration = meta.duration || '12:34';
  const defaultViews = meta.views || '14K views · 2 hours ago';

  const browser = await launchBrowser();
  const rendered = [];
  let hasOversized = false;

  try {
    const context = await browser.newContext({
      viewport: { width: WIDTH, height: HEIGHT },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    for (const file of variantFiles) {
      const htmlPath = path.join(targetDir, file);
      const stem = path.basename(file, '.html');
      const pngFilename = `${stem}.png`;
      const pngPath = path.join(outputDir, pngFilename);

      await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
        const imgs = Array.from(document.images);
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  img.addEventListener('load', resolve, { once: true });
                  img.addEventListener('error', resolve, { once: true });
                })
          )
        );
      });

      const pageTitle = (await page.title()).trim();
      await page.screenshot({
        path: pngPath,
        type: 'png',
        clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT },
      });

      const pngStat = await fs.stat(pngPath);
      const overLimit = pngStat.size > MAX_BYTES;
      if (overLimit) hasOversized = true;

      const variantMeta = (meta.variants && meta.variants[stem]) || {};
      const displayTitle = variantMeta.title || pageTitle || defaultTitle;
      const duration = variantMeta.duration || defaultDuration;

      console.log(
        `${overLimit ? 'WARN' : 'OK  '} ${path.relative(process.cwd(), pngPath)} (${WIDTH}x${HEIGHT}, ${formatKB(pngStat.size)})${overLimit ? ' — EXCEEDS 2MB YOUTUBE LIMIT!' : ''}`
      );

      rendered.push({
        stem,
        label: labelFromFilename(file),
        pngPath,
        size: pngStat.size,
        title: displayTitle,
        duration,
      });
    }

    // Build simulated YouTube dark-mode (#0F0F0F) mobile feed preview at 320px thumbnail width
    const cardsHtml = (
      await Promise.all(
        rendered.map(async (item) => {
          const b64 = (await fs.readFile(item.pngPath)).toString('base64');
          const imgSrc = `data:image/png;base64,${b64}`;
          return `
          <article class="yt-card">
            <div class="variant-tag">${escapeHtml(item.label)} · ${formatKB(item.size)}</div>
            <div class="thumb-wrap">
              <img src="${imgSrc}" alt="${escapeHtml(item.label)}" />
              <span class="duration-badge">${escapeHtml(item.duration)}</span>
            </div>
            <div class="meta-row">
              <div class="avatar">${escapeHtml(defaultChannel.charAt(0).toUpperCase())}</div>
              <div class="meta-text">
                <h2 class="video-title">${escapeHtml(item.title)}</h2>
                <p class="channel-line">${escapeHtml(defaultChannel)} · ${escapeHtml(defaultViews)}</p>
              </div>
              <div class="dots" aria-hidden="true">⋮</div>
            </div>
          </article>
        `;
        })
      )
    ).join('\n');

    const previewHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    background: #0F0F0F;
    color: #F1F1F1;
    font-family: "Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
    width: 360px;
  }
  .feed {
    width: 360px;
    padding: 16px 20px 24px;
    display: flex;
    flex-direction: column;
    gap: 22px;
    background: #0F0F0F;
  }
  .feed-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 10px;
    border-bottom: 1px solid #272727;
  }
  .yt-brand {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: -0.3px;
  }
  .yt-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 15px;
    background: #FF0000;
    border-radius: 4px;
    font-size: 9px;
    color: #FFFFFF;
  }
  .feed-note {
    font-size: 11px;
    color: #AAAAAA;
  }
  .yt-card {
    width: 320px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .variant-tag {
    font-size: 11px;
    font-weight: 600;
    color: #AAAAAA;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .thumb-wrap {
    position: relative;
    width: 320px;
    height: 180px;
    border-radius: 10px;
    overflow: hidden;
    background: #1C1C1C;
  }
  .thumb-wrap img {
    width: 320px;
    height: 180px;
    display: block;
    object-fit: cover;
  }
  .duration-badge {
    position: absolute;
    right: 6px;
    bottom: 6px;
    background: rgba(0, 0, 0, 0.84);
    color: #FFFFFF;
    font-size: 11px;
    font-weight: 600;
    line-height: 1;
    padding: 3px 5px;
    border-radius: 4px;
    letter-spacing: 0.2px;
  }
  .meta-row {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding-top: 2px;
  }
  .avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #272727;
    color: #F1F1F1;
    font-size: 13px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .meta-text {
    flex: 1;
    min-width: 0;
  }
  .video-title {
    font-size: 14px;
    font-weight: 500;
    line-height: 1.3;
    color: #F1F1F1;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .channel-line {
    margin-top: 3px;
    font-size: 12px;
    color: #AAAAAA;
  }
  .dots {
    color: #AAAAAA;
    font-size: 16px;
    line-height: 1;
    padding-left: 4px;
  }
</style>
</head>
<body>
  <main class="feed">
    <header class="feed-header">
      <div class="yt-brand"><span class="yt-pill">▶</span> YouTube Mobile Preview</div>
      <span class="feed-note">320px · #0F0F0F</span>
    </header>
    ${cardsHtml}
  </main>
</body>
</html>`;

    const previewContext = await browser.newContext({
      viewport: { width: 360, height: 800 },
      deviceScaleFactor: 2,
    });
    const previewPage = await previewContext.newPage();
    await previewPage.setContent(previewHtml, { waitUntil: 'networkidle' });
    await previewPage.evaluate(async () => {
      const imgs = Array.from(document.images);
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
              })
        )
      );
    });

    const previewPath = path.join(outputDir, 'mobile-feed-preview.png');
    const feedLocator = previewPage.locator('.feed');
    await feedLocator.screenshot({ path: previewPath, type: 'png' });

    const previewStat = await fs.stat(previewPath);
    console.log(
      `OK   ${path.relative(process.cwd(), previewPath)} (mobile feed, ${formatKB(previewStat.size)})`
    );

    if (hasOversized) {
      console.error('One or more variants exceed YouTube’s 2MB PNG limit.');
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
