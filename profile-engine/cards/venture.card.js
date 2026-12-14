/**
 * Venture Bento card (422x188): brand logo plate, live status pill, and summary.
 */

import { FONTS, RADII, THEMES } from '../config/tokens.js';
import { renderIcon } from '../svg/icons.js';
import { escapeXml, loadBase64Png, wrapSvg, wrapText } from '../svg/primitives.js';

export function renderVentureCard(venture, mode = 'dark', delayMs = 0) {
  const t = THEMES[mode];
  const width = 422;
  const height = 188;
  const accent = venture.accentKey === 'orange' ? t.orange : t.cyan;
  const accentSoft = venture.accentKey === 'orange' ? t.orangeSoft : t.cyanSoft;
  const statusAccent = venture.statusAccentKey === 'emerald' ? t.emerald : accent;
  const statusSoft = venture.statusAccentKey === 'emerald' ? t.emeraldSoft : accentSoft;
  const pillW = venture.badge.length <= 5 ? 72 : 100;
  const pillX = width - 24 - pillW;
  const plateBg = venture.plateBg[mode];
  const logoUri = loadBase64Png(venture.logoPath);
  const descLines = wrapText(venture.desc, 54, 2);

  const defs = `
    <linearGradient id="accentLine-${venture.id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.95" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
    </linearGradient>
    <clipPath id="clip-${venture.id}">
      <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${RADII.outer}" />
    </clipPath>
  `;

  const body = `
    <g style="animation: fadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms both;">
      <g clip-path="url(#clip-${venture.id})">
        <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${RADII.outer}" fill="${t.surface}" />
        <rect x="1" y="1" width="240" height="2" fill="url(#accentLine-${venture.id})" />
      </g>
      <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${RADII.outer}" fill="none" stroke="${t.border}" stroke-width="1.25" />

      <!-- Brand Logo Plate -->
      <rect x="24" y="22" width="124" height="50" rx="${RADII.inner}" fill="${plateBg}" stroke="${t.border}" stroke-width="1" />
      <image x="34" y="28" width="104" height="38" href="${logoUri}" preserveAspectRatio="xMidYMid meet" />

      <!-- Status Pill -->
      <g transform="translate(${pillX}, 22)">
        <rect x="0" y="0" width="${pillW}" height="24" rx="12" fill="${statusSoft}" />
        <circle cx="14" cy="12" r="4.5" fill="${statusAccent}" opacity="0.35" style="transform-origin: 14px 12px; animation: pulseRing 2.6s ease-out infinite;" />
        <circle cx="14" cy="12" r="2.8" fill="${statusAccent}" />
        <text x="24" y="15.5" font-family="${FONTS.mono}" font-size="10" font-weight="700" letter-spacing="0.06em" fill="${statusAccent}">${escapeXml(venture.badge)}</text>
      </g>

      <!-- Title & Description -->
      <text x="24" y="102" font-family="${FONTS.sans}" font-size="18" font-weight="700" letter-spacing="-0.015em" fill="${t.textPrimary}">${escapeXml(venture.name)}</text>
      <text x="24" y="124" font-family="${FONTS.sans}" font-size="12.5" fill="${t.textSecondary}">${escapeXml(descLines[0] || '')}</text>
      <text x="24" y="142" font-family="${FONTS.sans}" font-size="12.5" fill="${t.textSecondary}">${escapeXml(descLines[1] || '')}</text>

      <!-- Footer -->
      <line x1="24" y1="156" x2="${width - 24}" y2="156" stroke="${t.border}" stroke-width="1" />
      <text x="24" y="174" font-family="${FONTS.mono}" font-size="10" font-weight="600" letter-spacing="0.06em" fill="${t.textMuted}">${escapeXml(venture.role)}</text>
      ${renderIcon('arrowUpRight', { x: width - 38, y: 162, size: 15, color: accent })}
    </g>
  `;

  return wrapSvg({ width, height, title: `${venture.name} — Venture`, defs, body });
}
