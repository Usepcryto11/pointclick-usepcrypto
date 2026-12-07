// On-screen interface for Sate Terakhir: the dialogue box, the inventory
// strip, the objective chip, hotspot labels, tooltips and the win panel.
// All of it is drawn on the same canvas as the scene.
import { HOTSPOTS, ITEMS } from './story.js';
import { roundRectPath } from './scene.js';

const W = 1280;
const H = 800;

// Small item icons, drawn in code so the inventory needs no image files.
export function drawItemIcon(ctx, id, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  if (id === 'matches') {
    ctx.fillStyle = '#c9402f';
    roundRectPath(ctx, -s * 0.42, -s * 0.3, s * 0.84, s * 0.6, 4);
    ctx.fill();
    ctx.fillStyle = '#f6ead2';
    ctx.fillRect(-s * 0.42, -s * 0.08, s * 0.84, s * 0.22);
    ctx.fillStyle = '#7a3b2e';
    ctx.font = `bold ${Math.round(s * 0.22)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KOREK', 0, s * 0.03);
  } else if (id === 'key') {
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = s * 0.09;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -s * 0.14, s * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, s * 0.06);
    ctx.lineTo(0, s * 0.42);
    ctx.moveTo(0, s * 0.28);
    ctx.lineTo(s * 0.18, s * 0.28);
    ctx.moveTo(0, s * 0.4);
    ctx.lineTo(s * 0.18, s * 0.4);
    ctx.stroke();
  } else if (id === 'sauce') {
    ctx.fillStyle = '#c97b2d';
    roundRectPath(ctx, -s * 0.3, -s * 0.34, s * 0.6, s * 0.68, 6);
    ctx.fill();
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(-s * 0.3, -s * 0.42, s * 0.6, s * 0.14);
    ctx.fillStyle = '#f6ead2';
    ctx.font = `bold ${Math.round(s * 0.2)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SAUS', 0, s * 0.06);
  } else if (id === 'skewers') {
    ctx.strokeStyle = '#e8d5a8';
    ctx.lineWidth = s * 0.06;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * s * 0.16 - s * 0.1, s * 0.4);
      ctx.lineTo(i * s * 0.16 + s * 0.1, -s * 0.36);
      ctx.stroke();
    }
    ctx.fillStyle = '#c97b2d';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.arc(i * s * 0.16 + s * 0.05, -s * 0.28, s * 0.1, 0, Math.PI * 2);
      ctx.arc(i * s * 0.16, -s * 0.14, s * 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === 'satay') {
    ctx.fillStyle = '#fdf6e3';
    ctx.beginPath();
    ctx.ellipse(0, s * 0.08, s * 0.44, s * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a5a2b';
    ctx.lineWidth = s * 0.06;
    ctx.beginPath();
    ctx.moveTo(-s * 0.36, s * 0.02);
    ctx.lineTo(s * 0.36, s * 0.02);
    ctx.stroke();
    ctx.fillStyle = '#b06a28';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.arc(i * s * 0.2, -s * 0.04, s * 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawObjectiveChip(ctx, state) {
  ctx.fillStyle = 'rgba(10, 8, 24, 0.72)';
  roundRectPath(ctx, 20, 16, 470, 62, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(232, 182, 76, 0.8)';
  ctx.lineWidth = 2;
  roundRectPath(ctx, 20, 16, 470, 62, 12);
  ctx.stroke();
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('SATE TERAKHIR', 38, 44);
  ctx.fillStyle = '#f6ead2';
  ctx.font = '16px Georgia, serif';
  const goal = state.won
    ? 'Nia pulang sebelum hujan. Gerobak boleh tutup!'
    : 'Tujuan: sajikan satu porsi sate untuk Nia sebelum hujan.';
  ctx.fillText(goal, 38, 66);
}

// Hint (?) and mute buttons, top right. Returns their rects for hit-testing.
export function drawCornerButtons(ctx, muted) {
  const btns = [
    { id: 'hint', label: '?', x: 1150, y: 16, w: 52, h: 52 },
    { id: 'mute', label: muted ? '✕' : '♪', x: 1212, y: 16, w: 52, h: 52 },
  ];
  for (const b of btns) {
    ctx.fillStyle = 'rgba(10, 8, 24, 0.72)';
    roundRectPath(ctx, b.x, b.y, b.w, b.h, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(232, 182, 76, 0.8)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, b.x, b.y, b.w, b.h, 12);
    ctx.stroke();
    ctx.fillStyle = '#f6ead2';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);
  }
  return btns;
}

export function drawHotspotOverlays(ctx, state, hover, focused, t) {
  for (const h of HOTSPOTS) {
    if (!h.visible(state)) continue;
    const pulse = 0.5 + 0.5 * Math.sin(t * 3 + h.x);
    const active = (hover && hover.id === h.id) || (focused && focused.id === h.id);
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    // Pulsing gold ring at the hotspot's centre.
    ctx.save();
    ctx.globalAlpha = active ? 0.95 : 0.45 + 0.3 * pulse;
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = active ? 4 : 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 16 + pulse * 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd166';
    ctx.fill();
    ctx.restore();
    // Name tag above the hotspot.
    ctx.font = 'bold 15px Georgia, serif';
    const tw = ctx.measureText(h.label).width + 20;
    const tx = Math.max(8, Math.min(W - tw - 8, cx - tw / 2));
    const ty = h.y - 30;
    ctx.fillStyle = 'rgba(10, 8, 24, 0.78)';
    roundRectPath(ctx, tx, ty, tw, 24, 8);
    ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(h.label, tx + tw / 2, ty + 13);
  }
}

export function drawDialogueBox(ctx, state) {
  const line = state.dialogue[state.dialogue.length - 1];
  const x = 40;
  const y = 648;
  const w = W - 80;
  const h = 80;
  ctx.fillStyle = 'rgba(12, 9, 26, 0.88)';
  roundRectPath(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 2;
  roundRectPath(ctx, x, y, w, h, 14);
  ctx.stroke();
  if (!line) {
    ctx.fillStyle = '#b9b3c9';
    ctx.font = 'italic 17px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Klik sesuatu di pasar malam...', x + 24, y + h / 2);
    return;
  }
  const shown = line.text.slice(0, Math.floor(state.dialogueShown));
  const typing = state.dialogueShown < line.text.length;
  // Speaker chip.
  ctx.fillStyle = line.who === 'Nia' ? '#f2c230' : '#c9402f';
  const nameW = ctx.measureText(line.who).width + 28;
  roundRectPath(ctx, x + 16, y - 14, nameW + 20, 28, 9);
  ctx.fill();
  ctx.fillStyle = line.who === 'Nia' ? '#4a2c14' : '#fdf6e3';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(line.who, x + 16 + 24, y + 1);
  // The line itself, wrapped to two rows at most.
  ctx.fillStyle = '#fdf6e3';
  ctx.font = '19px Georgia, serif';
  wrapText(ctx, shown, x + 24, y + 30, w - 48, 24);
  if (typing) {
    ctx.fillStyle = '#ffd166';
    ctx.font = '14px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('klik untuk lanjut ▸', x + w - 18, y + h - 12);
  } else if (state.dialogue.length > 1) {
    ctx.fillStyle = '#b9b3c9';
    ctx.font = '14px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('klik untuk lanjut ▸', x + w - 18, y + h - 12);
  }
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineH;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}

export function drawInventoryStrip(ctx, state) {
  const y = 734;
  const h = 66;
  ctx.fillStyle = 'rgba(20, 14, 8, 0.92)';
  ctx.fillRect(0, y, W, h);
  ctx.fillStyle = '#e8b64c';
  ctx.fillRect(0, y, W, 3);
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TAS:', 24, y + h / 2);
  const slots = 5;
  const slotSize = 52;
  const gap = 10;
  const startX = 84;
  for (let i = 0; i < slots; i++) {
    const sx = startX + i * (slotSize + gap);
    const sy = y + 7;
    const itemId = state.inventory[i];
    const isSel = itemId && state.selected === itemId;
    ctx.fillStyle = isSel ? '#3a2c10' : 'rgba(255,255,255,0.08)';
    roundRectPath(ctx, sx, sy, slotSize, slotSize, 8);
    ctx.fill();
    ctx.strokeStyle = isSel ? '#ffd166' : 'rgba(246, 234, 210, 0.35)';
    ctx.lineWidth = isSel ? 3 : 1.5;
    roundRectPath(ctx, sx, sy, slotSize, slotSize, 8);
    ctx.stroke();
    if (itemId) {
      drawItemIcon(ctx, itemId, sx + slotSize / 2, sy + slotSize / 2 - 2, 40);
      ctx.fillStyle = '#f6ead2';
      ctx.font = '11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(ITEMS[itemId].short, sx + slotSize / 2, sy + slotSize - 2);
    } else {
      ctx.fillStyle = 'rgba(246, 234, 210, 0.25)';
      ctx.font = '11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('—', sx + slotSize / 2, sy + slotSize / 2 + 4);
    }
    // Number key hint.
    ctx.fillStyle = 'rgba(246, 234, 210, 0.5)';
    ctx.font = '10px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(String(i + 1), sx + 4, sy + 11);
  }
  // Right side: what the selected item is for, or the next hint.
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffd166';
  ctx.font = 'italic 16px Georgia, serif';
  const selText = state.selected
    ? `${ITEMS[state.selected].label} — ${ITEMS[state.selected].hint}`
    : 'Klik benda di tas untuk memilihnya, lalu klik tempatnya.';
  ctx.fillText(selText, W - 24, y + h / 2);
}

export function drawTooltip(ctx, mouse, hover, state) {
  if (!hover || !mouse) return;
  const sel = state.selected ? ITEMS[state.selected] : null;
  const verb = hover.verb(state);
  const text = sel && hover.id !== 'nia'
    ? `${verb} ${hover.label} dengan ${sel.label}`
    : `${verb} ${hover.label}`;
  ctx.font = '15px Georgia, serif';
  const tw = ctx.measureText(text).width + 22;
  let tx = mouse.x + 18;
  let ty = mouse.y - 34;
  if (tx + tw > W - 8) tx = mouse.x - tw - 12;
  if (ty < 8) ty = mouse.y + 20;
  ctx.fillStyle = 'rgba(10, 8, 24, 0.9)';
  roundRectPath(ctx, tx, ty, tw, 26, 8);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, tx, ty, tw, 26, 8);
  ctx.stroke();
  ctx.fillStyle = '#fdf6e3';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, tx + 11, ty + 14);
}

export function drawWinPanel(ctx, state, t) {
  ctx.fillStyle = 'rgba(8, 6, 20, 0.55)';
  ctx.fillRect(0, 0, W, H);
  const pw = 640;
  const ph = 300;
  const px = (W - pw) / 2;
  const py = 200;
  ctx.fillStyle = '#fdf6e3';
  roundRectPath(ctx, px, py, pw, ph, 20);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 4;
  roundRectPath(ctx, px, py, pw, ph, 20);
  ctx.stroke();
  ctx.fillStyle = '#7a3b2e';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('SATE TERAKHIR', W / 2, py + 74);
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('HABIS — TERJUAL!', W / 2, py + 116);
  ctx.fillStyle = '#5a3a22';
  ctx.font = '18px Georgia, serif';
  ctx.fillText('Nia pulang sebelum hujan, perut kenyang, hati senang.', W / 2, py + 158);
  ctx.fillText('Pak Darma tersenyum: gerobak boleh tutup.', W / 2, py + 186);
  // Stars.
  const stars = 3;
  for (let i = 0; i < stars; i++) {
    const sx = W / 2 - 60 + i * 60;
    const sy = py + 232;
    const scale = 1 + 0.12 * Math.sin(t * 4 + i);
    drawStar(ctx, sx, sy, 20 * scale, '#e8b64c');
  }
  // Replay button.
  const bw = 180;
  const bh = 44;
  const bx = W / 2 - bw / 2;
  const by = py + ph - 58;
  ctx.fillStyle = '#c9402f';
  roundRectPath(ctx, bx, by, bw, bh, 10);
  ctx.fill();
  ctx.fillStyle = '#fdf6e3';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('Main Lagi', W / 2, by + bh / 2 + 1);
  return { x: bx, y: by, w: bw, h: bh };
}

function drawStar(ctx, cx, cy, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    const x = cx + Math.cos(ang) * rr;
    const y = cy + Math.sin(ang) * rr;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}
