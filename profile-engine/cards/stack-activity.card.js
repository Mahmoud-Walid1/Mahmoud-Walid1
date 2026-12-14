/**
 * Core Stack + 12-Week Pulse Bento card (860x160).
 */

import { FONTS, RADII, THEMES } from '../config/tokens.js';
import { STACK_GROUPS } from '../config/profile.config.js';
import { escapeXml, wrapSvg } from '../svg/primitives.js';

function renderStackRows(theme) {
  return STACK_GROUPS.map((group, rowIdx) => {
    const y = 52 + rowIdx * 34;
    const accent = theme[group.accent] || theme.cyan;
    let chipX = 128;

    const pills = group.items.map((item) => {
      const w = Math.max(54, item.length * 6.8 + 18);
      const markup = `
        <rect x="${chipX}" y="${y - 14}" width="${w}" height="22" rx="6" fill="${theme.plate}" stroke="${theme.border}" stroke-width="1" />
        <text x="${chipX + w / 2}" y="${y + 0.5}" text-anchor="middle" font-family="${FONTS.sans}" font-size="11" font-weight="600" fill="${theme.textPrimary}">${escapeXml(item)}</text>
      `;
      chipX += w + 8;
      return markup;
    }).join('');

    return `
      <circle cx="28" cy="${y - 3}" r="3" fill="${accent}" />
      <text x="38" y="${y + 0.5}" font-family="${FONTS.mono}" font-size="9.5" font-weight="700" letter-spacing="0.05em" fill="${theme.textMuted}">${escapeXml(group.label)}</text>
      ${pills}
    `;
  }).join('');
}

function renderPulseChart(weeklySeries, theme) {
  const chartX = 550;
  const baseY = 128;
  const chartH = 70;
  const maxVal = Math.max(1, ...weeklySeries.map((w) => w.count));

  const points = [];
  const bars = weeklySeries.map((w, idx) => {
    const barW = 16;
    const gap = 8;
    const x = chartX + idx * (barW + gap);
    const ratio = w.count / maxVal;
    const h = w.count === 0 ? 4 : Math.max(6, Math.round(ratio * chartH));
    const y = baseY - h;
    points.push(`${x + barW / 2},${y}`);

    const fill = w.count === 0 ? theme.barTrack : theme.cyan;
    const opacity = w.count === 0 ? 0.55 : (0.35 + ratio * 0.65).toFixed(2);
    const delay = idx * 35;
    return `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="${fill}" opacity="${opacity}" style="transform-origin: ${x}px ${baseY}px; animation: barRise 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms both;" />`;
  }).join('');

  return `
    <line x1="${chartX}" y1="${baseY}" x2="${chartX + 280}" y2="${baseY}" stroke="${theme.border}" stroke-width="1" />
    ${bars}
    <polyline fill="none" stroke="${theme.emerald}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" points="${points.join(' ')}" stroke-dasharray="600" style="animation: lineDraw 1.2s ease-out forwards;" />
    <text x="${chartX}" y="144" font-family="${FONTS.mono}" font-size="9.5" fill="${theme.textMuted}">12 WEEKS AGO</text>
    <text x="${chartX + 280}" y="144" text-anchor="end" font-family="${FONTS.mono}" font-size="9.5" fill="${theme.textMuted}">THIS WEEK</text>
  `;
}

export function renderStackActivityCard(metrics, mode = 'dark') {
  const t = THEMES[mode];
  const width = 860;
  const height = 160;

  const body = `
    <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${RADII.outer}" fill="${t.surface}" stroke="${t.border}" stroke-width="1.25" />

    <text x="24" y="28" font-family="${FONTS.mono}" font-size="10" font-weight="700" letter-spacing="0.08em" fill="${t.textMuted}">CORE STACK</text>
    ${renderStackRows(t)}

    <line x1="522" y1="20" x2="522" y2="${height - 20}" stroke="${t.border}" stroke-width="1" />

    <text x="550" y="28" font-family="${FONTS.mono}" font-size="10" font-weight="700" letter-spacing="0.08em" fill="${t.textMuted}">12-WEEK PULSE</text>
    <text x="830" y="28" text-anchor="end" font-family="${FONTS.mono}" font-size="10.5" font-weight="700" fill="${t.cyan}">${metrics.last12WeeksTotal} CONTRIBUTIONS</text>
    ${renderPulseChart(metrics.weeklySeries, t)}
  `;

  return wrapSvg({ width, height, title: 'Core Stack & 12-Week Activity Pulse', body });
}
