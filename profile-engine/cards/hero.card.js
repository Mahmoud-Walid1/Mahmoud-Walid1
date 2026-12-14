/**
 * Hero Bento card (860x216): identity, live KPI tiles, and top language distribution.
 */

import { FONTS, RADII, THEMES } from '../config/tokens.js';
import { PROFILE } from '../config/profile.config.js';
import { escapeXml, wrapSvg } from '../svg/primitives.js';

function renderLanguageBar(langs, theme) {
  const barX = 568;
  const barY = 148;
  const barW = 244;
  const barH = 8;

  let cursor = 0;
  const segments = langs.map((lang, idx) => {
    const w = idx === langs.length - 1 ? Math.max(4, barW - cursor) : Math.max(4, Math.round((lang.pct / 100) * barW));
    const segX = barX + cursor;
    cursor += w;
    return `<rect x="${segX}" y="${barY}" width="${w}" height="${barH}" fill="${lang.color}" />`;
  }).join('');

  const legend = langs.map((lang, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const lx = barX + col * 124;
    const ly = 171 + row * 15;
    return `
      <circle cx="${lx + 4}" cy="${ly - 3.5}" r="3.5" fill="${lang.color}" />
      <text x="${lx + 12}" y="${ly}" font-family="${FONTS.sans}" font-size="10.5" font-weight="600" fill="${theme.textSecondary}">${escapeXml(lang.name)} <tspan fill="${theme.textMuted}">${lang.pct}%</tspan></text>
    `;
  }).join('');

  return `
    <clipPath id="langBarClip"><rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="4" /></clipPath>
    <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="4" fill="${theme.barTrack}" />
    <g clip-path="url(#langBarClip)">
      <g style="transform-origin: ${barX}px ${barY}px; animation: barGrow 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;">
        ${segments}
      </g>
    </g>
    ${legend}
  `;
}

export function renderHeroCard(metrics, mode = 'dark') {
  const t = THEMES[mode];
  const width = 860;
  const height = 216;

  const defs = `
    <pattern id="dotGrid" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.gridDot}" opacity="0.55" />
    </pattern>
    <radialGradient id="spotGlow" cx="22%" cy="18%" r="65%">
      <stop offset="0%" stop-color="${t.cyan}" stop-opacity="${mode === 'dark' ? '0.16' : '0.10'}" />
      <stop offset="100%" stop-color="${t.surface}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="topBeam" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.cyan}" stop-opacity="0" />
      <stop offset="50%" stop-color="${t.cyan}" stop-opacity="0.95" />
      <stop offset="100%" stop-color="${t.indigo}" stop-opacity="0" />
    </linearGradient>
    <clipPath id="cardClip"><rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${RADII.outer}" /></clipPath>
  `;

  const body = `
    <g clip-path="url(#cardClip)">
      <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${RADII.outer}" fill="${t.surface}" />
      <rect x="1" y="1" width="${width - 2}" height="${height - 2}" fill="url(#dotGrid)" />
      <rect x="1" y="1" width="${width - 2}" height="${height - 2}" fill="url(#spotGlow)" />
      <rect x="180" y="1" width="500" height="2" fill="url(#topBeam)" style="animation: beamSweep 6s ease-in-out infinite;" />
    </g>
    <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${RADII.outer}" fill="none" stroke="${t.border}" stroke-width="1.25" />

    <!-- Status Pill -->
    <g transform="translate(28, 26)">
      <rect x="0" y="0" width="174" height="24" rx="12" fill="${t.plate}" stroke="${t.border}" stroke-width="1" />
      <circle cx="15" cy="12" r="5" fill="${t.emerald}" opacity="0.35" style="transform-origin: 15px 12px; animation: pulseRing 2.4s ease-out infinite;" />
      <circle cx="15" cy="12" r="3.2" fill="${t.emerald}" />
      <text x="27" y="15.5" font-family="${FONTS.mono}" font-size="10" font-weight="600" letter-spacing="0.06em" fill="${t.textSecondary}">ACTIVE · ${escapeXml(PROFILE.location)}</text>
    </g>

    <!-- Identity & Bio -->
    <text x="28" y="88" font-family="${FONTS.sans}" font-size="32" font-weight="800" letter-spacing="-0.03em" fill="${t.textPrimary}">${escapeXml(PROFILE.name)}</text>
    <text x="28" y="114" font-family="${FONTS.sans}" font-size="14.5" font-weight="600" fill="${t.cyan}">${escapeXml(PROFILE.role)}</text>
    <text x="28" y="144" font-family="${FONTS.sans}" font-size="13" fill="${t.textSecondary}">${escapeXml(PROFILE.bioLines[0])}</text>
    <text x="28" y="164" font-family="${FONTS.sans}" font-size="13" fill="${t.textSecondary}">${escapeXml(PROFILE.bioLines[1])}</text>
    <text x="28" y="192" font-family="${FONTS.mono}" font-size="10" fill="${t.textMuted}">AUTO-SYNCED · ${escapeXml(metrics.syncedDate.toUpperCase())}</text>

    <!-- Right KPI Bento Panel -->
    <rect x="548" y="20" width="284" height="176" rx="${RADII.inner}" fill="${t.plate}" stroke="${t.border}" stroke-width="1" />

    <rect x="564" y="34" width="122" height="68" rx="${RADII.pill}" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="576" y="54" font-family="${FONTS.mono}" font-size="9.5" font-weight="600" letter-spacing="0.06em" fill="${t.textMuted}">PUBLIC REPOS</text>
    <text x="576" y="86" font-family="${FONTS.sans}" font-size="26" font-weight="800" fill="${t.textPrimary}">${metrics.publicRepoCount}</text>

    <rect x="694" y="34" width="122" height="68" rx="${RADII.pill}" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="706" y="54" font-family="${FONTS.mono}" font-size="9.5" font-weight="600" letter-spacing="0.06em" fill="${t.textMuted}">YEAR ACTIVITY</text>
    <text x="706" y="86" font-family="${FONTS.sans}" font-size="26" font-weight="800" fill="${t.cyan}">${metrics.totalContributions}</text>

    <text x="568" y="136" font-family="${FONTS.mono}" font-size="9.5" font-weight="600" letter-spacing="0.06em" fill="${t.textMuted}">TOP LANGUAGES</text>
    ${renderLanguageBar(metrics.topLanguages, t)}
  `;

  return wrapSvg({ width, height, title: `${PROFILE.name} — Bento Overview`, defs, body });
}
