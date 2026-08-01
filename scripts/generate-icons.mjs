import { Resvg } from "@resvg/resvg-js";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(rootDir, "public", "icons");
mkdirSync(outDir, { recursive: true });

const sourceSvg = readFileSync(path.join(rootDir, "estrado-icon.svg"), "utf8");

// Maskable variant: extend the background to the full canvas edge-to-edge
// (no rounded corners/margin) so Android's adaptive-icon mask has safe
// content to crop instead of cutting into the artwork.
const maskableSvg = sourceSvg
  .replace(
    '<rect x="40" y="40" width="600" height="600" rx="120" fill="#2a2520"/>',
    '<rect x="0" y="0" width="680" height="680" fill="#2a2520"/>'
  )
  .replace(
    '<clipPath id="rounded">\n      <rect x="40" y="40" width="600" height="600" rx="120"/>\n    </clipPath>',
    '<clipPath id="rounded">\n      <rect x="0" y="0" width="680" height="680"/>\n    </clipPath>'
  );

function renderPng(svg, size, fileName) {
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: size } });
  const png = resvg.render().asPng();
  writeFileSync(path.join(outDir, fileName), png);
  console.log(`wrote ${fileName} (${png.length} bytes)`);
}

renderPng(sourceSvg, 192, "icon-192.png");
renderPng(sourceSvg, 512, "icon-512.png");
renderPng(sourceSvg, 180, "apple-touch-icon.png");
renderPng(maskableSvg, 512, "icon-maskable-512.png");
