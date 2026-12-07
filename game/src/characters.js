// The two characters of Sate Terakhir, drawn with plain canvas 2D.
// Pak Darma: the satay seller behind his stall. Nia: his last customer,
// a small girl in a yellow raincoat who remembers everything you do.
export const PAK = { x: 580, headY: 300 };
export const NIA = { x: 1090, feetY: 648 };

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Pak Darma, standing behind the counter. He fans the grill when the fire
// is lit (his fan arm waves), smiles once Nia is served.
export function drawPakDarma(ctx, state, t) {
  const cx = PAK.x;
  const bob = Math.sin(t * 1.4) * 2;
  const happy = state.won || state.served;
  const fanning = state.fireLit && !state.won;

  // Body: batik apron over a cream shirt, mostly hidden by the counter.
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.moveTo(cx - 95, 560);
  ctx.quadraticCurveTo(cx - 100, 420, cx - 62, 392);
  ctx.lineTo(cx + 62, 392);
  ctx.quadraticCurveTo(cx + 100, 420, cx + 95, 560);
  ctx.closePath();
  ctx.fill();
  // Apron with batik diamonds.
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath();
  ctx.moveTo(cx - 62, 400);
  ctx.lineTo(cx + 62, 400);
  ctx.lineTo(cx + 78, 560);
  ctx.lineTo(cx - 78, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b64c';
  for (let i = -1; i <= 1; i++) {
    const dx = cx + i * 44;
    ctx.beginPath();
    ctx.moveTo(dx, 428);
    ctx.lineTo(dx + 13, 448);
    ctx.lineTo(dx, 468);
    ctx.lineTo(dx - 13, 448);
    ctx.closePath();
    ctx.fill();
  }
  // Arms.
  ctx.strokeStyle = '#f3e6c8';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  // Left arm rests on the counter.
  ctx.beginPath();
  ctx.moveTo(cx - 70, 430);
  ctx.quadraticCurveTo(cx - 105, 470, cx - 88, 512);
  ctx.stroke();
  // Right arm: fans the grill when the fire is lit, else rests too.
  const fanSwing = fanning ? Math.sin(t * 9) * 14 : 0;
  ctx.beginPath();
  ctx.moveTo(cx + 70, 430);
  ctx.quadraticCurveTo(cx + 108, 460 + fanSwing, cx + 96, 500 + fanSwing);
  ctx.stroke();
  // Fan in the right hand when fanning.
  if (fanning) {
    ctx.save();
    ctx.translate(cx + 96, 488 + fanSwing);
    ctx.rotate(-0.5 + Math.sin(t * 9) * 0.18);
    ctx.fillStyle = '#d94f3d';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 34, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Head.
  const hy = PAK.headY + bob;
  ctx.fillStyle = '#e8b88a';
  ellipse(ctx, cx, hy, 52, 58);
  // Ears.
  ctx.fillStyle = '#e8b88a';
  ellipse(ctx, cx - 52, hy + 4, 9, 13);
  ellipse(ctx, cx + 52, hy + 4, 9, 13);
  // Peci (black cap).
  ctx.fillStyle = '#1c1a22';
  ctx.beginPath();
  ctx.moveTo(cx - 52, hy - 22);
  ctx.quadraticCurveTo(cx, hy - 78, cx + 52, hy - 22);
  ctx.lineTo(cx + 46, hy - 34);
  ctx.quadraticCurveTo(cx, hy - 62, cx - 46, hy - 34);
  ctx.closePath();
  ctx.fill();
  // Moustache.
  ctx.fillStyle = '#2b2620';
  ctx.beginPath();
  ctx.ellipse(cx - 16, hy + 22, 18, 6, -0.25, 0, Math.PI * 2);
  ctx.ellipse(cx + 16, hy + 22, 18, 6, 0.25, 0, Math.PI * 2);
  ctx.fill();
  // Smile: small when working, big when Nia is served.
  ctx.strokeStyle = '#5a3226';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (happy) ctx.arc(cx, hy + 26, 22, 0.15 * Math.PI, 0.85 * Math.PI);
  else ctx.arc(cx, hy + 30, 12, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
  // Eyes: dots, or happy arcs when served.
  ctx.fillStyle = '#241d18';
  if (happy) {
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx - 22, hy - 2, 9, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 22, hy - 2, 9, Math.PI, 0); ctx.stroke();
  } else {
    ellipse(ctx, cx - 22, hy - 2, 5, 6);
    ellipse(ctx, cx + 22, hy - 2, 5, 6);
  }
  // Blush when the satay is served.
  if (happy) {
    ctx.fillStyle = 'rgba(217, 79, 61, 0.45)';
    ellipse(ctx, cx - 36, hy + 16, 10, 6);
    ellipse(ctx, cx + 36, hy + 16, 10, 6);
  }
}

// Nia, the last customer. She bounces on her toes when the satay is ready,
// holds an empty plate, and beams when she is served.
export function drawNia(ctx, state, t) {
  const cx = NIA.x;
  const excited = state.satayCooked && !state.won;
  const bounce = state.won ? Math.abs(Math.sin(t * 5)) * -16 : excited ? Math.abs(Math.sin(t * 6)) * -7 : Math.sin(t * 1.8) * 2;
  const feet = NIA.feetY + bounce;
  const happy = state.won || state.served;

  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ellipse(ctx, cx, NIA.feetY + 6, 52, 9);

  // Raincoat: bright yellow, the clearest silhouette in the scene.
  ctx.fillStyle = '#f2c230';
  ctx.beginPath();
  ctx.moveTo(cx - 46, feet);
  ctx.quadraticCurveTo(cx - 52, feet - 118, cx - 26, feet - 132);
  ctx.lineTo(cx + 26, feet - 132);
  ctx.quadraticCurveTo(cx + 52, feet - 118, cx + 46, feet);
  ctx.closePath();
  ctx.fill();
  // Coat buttons and pocket.
  ctx.fillStyle = '#b98a1d';
  ellipse(ctx, cx, feet - 96, 4, 4);
  ellipse(ctx, cx, feet - 70, 4, 4);
  roundRect(ctx, cx + 12, feet - 58, 22, 16, 4);
  ctx.fill();
  // Hood rim behind the head.
  ctx.fillStyle = '#d9a91f';
  ctx.beginPath();
  ctx.arc(cx, feet - 168, 40, Math.PI, 0);
  ctx.fill();
  // Arms: one holds a small empty plate out toward the stall.
  ctx.strokeStyle = '#f2c230';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 30, feet - 108);
  ctx.quadraticCurveTo(cx - 62, feet - 96, cx - 66, feet - 66);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 30, feet - 108);
  ctx.quadraticCurveTo(cx + 58, feet - 100, cx + 62, feet - 78);
  ctx.stroke();
  // The plate.
  ctx.fillStyle = '#fdf6e3';
  ellipse(ctx, cx + 62, feet - 76, 26, 8);
  ctx.fillStyle = '#d9c9a3';
  ellipse(ctx, cx + 62, feet - 77, 18, 5);
  // Cooked satay on the plate once served.
  if (state.won || state.served) {
    ctx.strokeStyle = '#8a5a2b';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 48, feet - 82); ctx.lineTo(cx + 76, feet - 82); ctx.stroke();
    ctx.fillStyle = '#c97b2d';
    ellipse(ctx, cx + 55, feet - 86, 7, 5);
    ellipse(ctx, cx + 64, feet - 86, 7, 5);
    ellipse(ctx, cx + 72, feet - 86, 7, 5);
  }

  // Head.
  const hy = feet - 168;
  ctx.fillStyle = '#f2c9a0';
  ellipse(ctx, cx, hy, 34, 38);
  // Hair buns.
  ctx.fillStyle = '#2b2118';
  ellipse(ctx, cx - 34, hy - 22, 13, 13);
  ellipse(ctx, cx + 34, hy - 22, 13, 13);
  ctx.beginPath();
  ctx.arc(cx, hy - 8, 35, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(cx - 35, hy - 12, 70, 10);
  // Eyes.
  ctx.fillStyle = '#241d18';
  if (happy) {
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#241d18';
    ctx.beginPath(); ctx.arc(cx - 13, hy - 2, 7, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 13, hy - 2, 7, Math.PI, 0); ctx.stroke();
  } else {
    ellipse(ctx, cx - 13, hy - 2, 4, 5.5);
    ellipse(ctx, cx + 13, hy - 2, 4, 5.5);
  }
  // Smile.
  ctx.strokeStyle = '#7a3b2e';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (happy) ctx.arc(cx, hy + 10, 13, 0.1 * Math.PI, 0.9 * Math.PI);
  else ctx.arc(cx, hy + 13, 7, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
  // Blush.
  ctx.fillStyle = 'rgba(217, 79, 61, 0.4)';
  ellipse(ctx, cx - 22, hy + 10, 7, 4);
  ellipse(ctx, cx + 22, hy + 10, 7, 4);
  // Little red umbrella, only once the rain starts on the win screen.
  if (state.won) {
    ctx.strokeStyle = '#6b4a2f';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx + 62, feet - 78);
    ctx.lineTo(cx + 62, feet - 210);
    ctx.stroke();
    ctx.fillStyle = '#d94f3d';
    ctx.beginPath();
    ctx.moveTo(cx + 62, feet - 238);
    ctx.quadraticCurveTo(cx - 8, feet - 216, cx - 2, feet - 196);
    ctx.lineTo(cx + 126, feet - 196);
    ctx.quadraticCurveTo(cx + 132, feet - 216, cx + 62, feet - 238);
    ctx.closePath();
    ctx.fill();
  }
}
