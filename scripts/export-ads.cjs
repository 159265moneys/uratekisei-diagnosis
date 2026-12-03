#!/usr/bin/env node
'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const sharp = require(process.env.SHARP_MODULE || 'sharp');

const projectRoot = path.resolve(__dirname, '..');
const outputDir = path.join(projectRoot, 'exports');
const baseUrl = (process.env.BASE_URL || 'http://127.0.0.1:8788').replace(/\/$/, '');

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  let browser;
  try {
    browser = await chromium.launch(process.env.PLAYWRIGHT_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH, headless: true }
      : { channel: 'chrome', headless: true });
  } catch (chromeError) {
    try {
      browser = await chromium.launch({ headless: true });
    } catch {
      throw chromeError;
    }
  }
  const context = await browser.newContext({ deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const report = [];
  try {
    await page.goto(`${baseUrl}/ads/index.html?asset=feed-01`, { waitUntil: 'networkidle' });
    const assets = await page.evaluate(() => window.URA_AD_ASSETS);
    assert.equal(assets.filter(asset => asset.id !== 'og').length, 8, 'Expected eight Meta ad cards');
    for (const asset of assets) {
      await page.setViewportSize({ width: asset.width, height: asset.height });
      await page.goto(`${baseUrl}/ads/index.html?asset=${asset.id}`, { waitUntil: 'networkidle' });
      const ready = await page.evaluate(() => window.URA_AD_READY);
      assert.equal(ready.imagesReady, true, `${asset.id}: sprites not loaded`);
      const state = await page.evaluate(async () => {
        await document.fonts.load('900 108px "Noto Sans JP"');
        await document.fonts.ready;
        const board = document.getElementById('creative-artboard');
        const bounds = board.getBoundingClientRect();
        return {
          width: bounds.width,
          height: bounds.height,
          overflow: document.documentElement.scrollWidth > innerWidth,
          fontLoaded: Array.from(document.fonts).some(face => face.family.replaceAll('"','') === 'Noto Sans JP' && face.status === 'loaded'),
          headlineOverflow: Array.from(board.querySelectorAll('.headline span')).some(line => line.scrollWidth > bounds.width - line.getBoundingClientRect().left)
        };
      });
      assert.equal(state.width, asset.width, `${asset.id}: wrong artboard width`);
      assert.equal(state.height, asset.height, `${asset.id}: wrong artboard height`);
      assert.equal(state.overflow, false, `${asset.id}: page overflow`);
      assert.equal(state.headlineOverflow, false, `${asset.id}: headline clips horizontally`);
      assert.equal(state.fontLoaded, true, `${asset.id}: local Japanese font not loaded`);
      const filename = asset.id === 'og' ? 'og-image.png' : `${asset.id}.png`;
      const filePath = path.join(outputDir, filename);
      const screenshot = await page.locator('#creative-artboard').screenshot({ animations: 'disabled' });
      await sharp(screenshot).removeAlpha().png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(filePath);
      const metadata = await sharp(filePath).metadata();
      assert.equal(metadata.width, asset.width);
      assert.equal(metadata.height, asset.height);
      report.push({ ...asset, file: `exports/${filename}` });
      process.stdout.write(`${filename}: ${metadata.width} × ${metadata.height}\n`);
    }
    assert.deepEqual(errors, [], 'Browser runtime errors');
  } finally {
    await browser.close();
  }

  const adAssets = report.filter(asset => asset.id !== 'og');
  const layers = [];
  const sheetWidth = 1520;
  const sheetHeight = 1040;
  const tileWidth = 340;
  let labels = '';
  for (let index = 0; index < adAssets.length; index++) {
    const asset = adAssets[index];
    const x = 50 + (index % 4) * 360;
    const y = 112 + Math.floor(index / 4) * 460;
    const tile = await sharp(path.join(projectRoot, asset.file)).resize({ width: tileWidth }).png().toBuffer();
    layers.push({ input: tile, left: x, top: y });
    labels += `<text x="${x}" y="${y - 14}" fill="#aaa7a1" font-size="15" font-family="Arial,sans-serif" font-weight="600" letter-spacing="1.4">${asset.id.toUpperCase()} · ${asset.width}×${asset.height}</text>`;
  }
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${sheetWidth}" height="${sheetHeight}"><text x="50" y="53" fill="#f1eee7" font-family="Arial,sans-serif" font-size="27" font-weight="800" letter-spacing="2">URATEKISEI / CREATIVE FILES</text><rect x="50" y="70" width="1418" height="1" fill="#f1eee7" opacity=".2"/>${labels}</svg>`);
  layers.push({ input: overlay, left: 0, top: 0 });
  await sharp({ create: { width: sheetWidth, height: sheetHeight, channels: 3, background: '#111112' } })
    .composite(layers)
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(path.join(outputDir, 'contact-sheet.png'));
  await fs.writeFile(path.join(outputDir, 'manifest.json'), JSON.stringify({ assets: report, contactSheet: 'exports/contact-sheet.png' }, null, 2) + '\n');
  process.stdout.write('contact-sheet.png: 1520 × 1040\n');
}

main().catch(error => {
  process.stderr.write(`${error.stack || error}\n`);
  process.exitCode = 1;
});
