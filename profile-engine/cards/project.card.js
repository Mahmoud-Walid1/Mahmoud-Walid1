/**
 * Featured project Bento card (422x142): repo metadata, live pill, and staggered entrance.
 */

import { FONTS, RADII, THEMES } from '../config/tokens.js';
import { renderIcon } from '../svg/icons.js';
import { escapeXml, wrapSvg, wrapText } from '../svg/primitives.js';

export function renderProjectCard(project, mode = 'dark', index = 0) {
  const t = THEMES[mode];
  const width = 422;
  const height = 142;
  const delayMs = index * 70;
  const descLines = wrapText(project.description, 56, 2);
  const badgeText = project.liveUrl ? 'LIVE' : 'REPO';
  const badgeColor = project.liveUrl ? t.emerald : t.textSecondary;
  const badgeBg = project.liveUrl ? t.emeraldSoft : t.plate;

  const body = `
    <g style="animation: fadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms both;">
      <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${RADII.outer}" fill="${t.surface}" stroke="${t.border}" stroke-width="1.25" />

      <!-- Header -->
      <rect x="20" y="18" width="32" height="32" rx="${RADII.pill}" fill="${t.plate}" stroke="${t.border}" stroke-width="1" />
      ${renderIcon(project.icon, { x: 28, y: 26, size: 16, color: t.cyan })}
      <text x="62" y="39" font-family="${FONTS.sans}" font-size="15" font-weight="700" fill="${t.textPrimary}">${escapeXml(project.title)}</text>

      <rect x="${width - 78}" y="22" width="58" height="22" rx="11" fill="${badgeBg}" />
      ${project.liveUrl ? `<circle cx="${width - 66}" cy="33" r="2.8" fill="${badgeColor}" />` : ''}
      <text x="${project.liveUrl ? width - 58 : width - 62}" y="36.5" font-family="${FONTS.mono}" font-size="9.5" font-weight="700" letter-spacing="0.06em" fill="${badgeColor}">${badgeText}</text>

      <!-- Description -->
      <text x="20" y="72" font-family="${FONTS.sans}" font-size="12.5" fill="${t.textSecondary}">${escapeXml(descLines[0] || '')}</text>
      <text x="20" y="90" font-family="${FONTS.sans}" font-size="12.5" fill="${t.textSecondary}">${escapeXml(descLines[1] || '')}</text>

      <!-- Footer -->
      <line x1="20" y1="106" x2="${width - 20}" y2="106" stroke="${t.border}" stroke-width="1" />
      <circle cx="25" cy="123" r="4" fill="${project.languageColor}" />
      <text x="35" y="126.5" font-family="${FONTS.sans}" font-size="11.5" font-weight="600" fill="${t.textSecondary}">${escapeXml(project.language)}</text>
      ${project.stars > 0 ? `${renderIcon('star', { x: 118, y: 116, size: 13, color: t.textMuted })}<text x="135" y="126.5" font-family="${FONTS.mono}" font-size="11" fill="${t.textMuted}">${project.stars}</text>` : ''}

      <text x="${width - 142}" y="126.5" font-family="${FONTS.mono}" font-size="10.5" fill="${t.textMuted}">Updated ${escapeXml(project.updatedLabel)}</text>
      ${renderIcon('arrowUpRight', { x: width - 34, y: 115, size: 14, color: t.textMuted })}
    </g>
  `;

  return wrapSvg({ width, height, title: `${project.title} — Project`, body });
}
