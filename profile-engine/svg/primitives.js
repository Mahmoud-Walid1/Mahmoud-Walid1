/**
 * Low-level XML-safe SVG document builder, text wrapper, and shared motion keyframes.
 */

import fs from 'node:fs';
import path from 'node:path';

export function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function wrapText(text, maxChars = 54, maxLines = 2) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  let idx = 0;

  while (idx < words.length) {
    const word = words[idx];
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars || !current) {
      current = next;
      idx += 1;
    } else if (lines.length < maxLines - 1) {
      lines.push(current);
      current = word;
      idx += 1;
    } else {
      break;
    }
  }

  if (current) {
    if (idx < words.length) {
      const trimmed = current.length > maxChars - 3 ? current.slice(0, maxChars - 3).trim() : current;
      current = `${trimmed}...`;
    }
    lines.push(current);
  }
  return lines;
}

const imageCache = new Map();

export function loadBase64Png(relPath) {
  if (imageCache.has(relPath)) return imageCache.get(relPath);
  const abs = path.resolve(process.cwd(), relPath);
  const b64 = fs.readFileSync(abs).toString('base64');
  const uri = `data:image/png;base64,${b64}`;
  imageCache.set(relPath, uri);
  return uri;
}

export const SHARED_KEYFRAMES = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulseRing {
    0% { transform: scale(0.95); opacity: 0.75; }
    70% { transform: scale(1.65); opacity: 0; }
    100% { transform: scale(1.65); opacity: 0; }
  }
  @keyframes beamSweep {
    0%, 100% { opacity: 0.35; transform: translateX(-18%); }
    50% { opacity: 0.9; transform: translateX(18%); }
  }
  @keyframes barGrow {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }
  @keyframes barRise {
    from { transform: scaleY(0); opacity: 0.25; }
    to { transform: scaleY(1); opacity: 1; }
  }
  @keyframes lineDraw {
    from { stroke-dashoffset: 600; }
    to { stroke-dashoffset: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }
`;

export function wrapSvg({ width, height, title, styles = '', defs = '', body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <style>
    ${SHARED_KEYFRAMES}
    ${styles}
  </style>
  ${defs ? `<defs>${defs}</defs>` : ''}
  ${body}
</svg>
`;
}
