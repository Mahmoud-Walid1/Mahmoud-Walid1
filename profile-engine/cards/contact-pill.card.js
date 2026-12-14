/**
 * Clickable contact dock pill SVG card (162x46).
 */

import { FONTS, THEMES } from '../config/tokens.js';
import { renderIcon } from '../svg/icons.js';
import { escapeXml, wrapSvg } from '../svg/primitives.js';

export function renderContactPill(contact, mode = 'dark') {
  const t = THEMES[mode];
  const width = 162;
  const height = 46;
  const accent = t[contact.accent] || t.cyan;

  const body = `
    <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="12" fill="${t.surface}" stroke="${t.border}" stroke-width="1.25" />
    ${renderIcon(contact.icon, { x: 16, y: 15, size: 16, color: accent })}
    <text x="40" y="27.5" font-family="${FONTS.sans}" font-size="13" font-weight="600" fill="${t.textPrimary}">${escapeXml(contact.label)}</text>
    ${renderIcon('arrowUpRight', { x: width - 28, y: 16, size: 14, color: t.textMuted })}
  `;

  return wrapSvg({ width, height, title: `${contact.label} — Connect`, body });
}
