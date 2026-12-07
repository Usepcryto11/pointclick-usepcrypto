// The painted night-market scene: sky, rooftops, awning, string lights, the
// wooden cart with its grill, lantern, drawer and skewer rack, wet street.
// Everything is drawn in code — no image files, nothing fetched.
export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSky(ctx, state, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 460);
  if (state.won) {
    g.addColorStop(0, '#0a0d24');
    g.addColorStop(0.6, '#232052');
    g.addColorStop(1, '#4a2c4a');
  } else {
    g.addColorStop(0, '#141033');
    g.addColorStop(0.55, '#2c1e5e');
    g.addColorStop(1, '#7a3b4d');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 470);
  // Stars.
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const stars = [[80, 60], [210, 40], [330, 90], [470, 36], [620, 70], [760, 44], [900, 80], [1040, 38], [1160, 70], [150, 130], [560, 120], [980, 130], [1230, 130], [410, 150], [700, 150]];
  for (const [x, y] of stars) {
    const tw = 0.5 + 0.5 * Math.sin(t * 2 + x);
    ctx.globalAlpha = 0.35 + 0.5 * tw;
    ctx.fillRect(x, y, 2.5, 2.5);
  }
  ctx.globalAlpha = 1;
  // Moon with a warm halo.
  const mg = ctx.createRadialGradient(1120, 90, 8, 1120, 90, 90);
  mg.addColorStop(0, 'rgba(255, 236, 180, 0.5)');
  mg.addColorStop(1, 'rgba(255, 236, 180, 0)');
  ctx.fillStyle = mg;
  ctx.fillRect(1020, 0, 200, 190);
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(1120, 90, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214, 178, 110, 0.6)';
  ctx.beginPath();
  ctx.arc(1108, 82, 7, 0, Math.PI * 2);
  ctx.arc(1132, 100, 5, 0, Math.PI * 2);
  ctx.fill();
  // Distant rooftops and a mosque dome silhouette.
  ctx.fillStyle = '#1a1438';
  ctx.beginPath();
  ctx.moveTo(0, 440);
  ctx.lineTo(0, 400); ctx.lineTo(90, 400); ctx.lineTo(90, 372); ctx.lineTo(150, 372);
  ctx.lineTo(150, 404); ctx.lineTo(300, 404); ctx.lineTo(300, 384); ctx.lineTo(430, 384);
  ctx.lineTo(430, 420); ctx.lineTo(700, 420); ctx.lineTo(700, 388); ctx.lineTo(820, 388);
  ctx.lineTo(820, 414); ctx.lineTo(980, 414); ctx.lineTo(980, 392); ctx.lineTo(1120, 392);
  ctx.lineTo(1120, 420); ctx.lineTo(1280, 420); ctx.lineTo(1280, 440);
  ctx.closePath();
  ctx.fill();
  // Lit windows in the distance.
  ctx.fillStyle = 'rgba(255, 190, 90, 0.75)';
  for (const [x, y] of [[40, 412], [200, 392], [340, 396], [740, 400], [860, 400], [1030, 404], [1180, 404]]) {
    ctx.fillRect(x, y, 10, 12);
  }
}

function drawAwningAndLights(ctx, t) {
  // Stall posts.
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(118, 60, 16, 520);
  ctx.fillRect(1146, 60, 16, 520);
  // Striped awning.
  const stripes = ['#c9402f', '#f6ead2'];
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = stripes[i % 2];
    ctx.fillRect(118 + i * 92, 46, 92, 92);
  }
  // Scalloped edge.
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = stripes[i % 2];
    ctx.beginPath();
    ctx.arc(118 + i * 92 + 46, 138, 46, 0, Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(118, 130, 1104, 8);
  // String lights sagging under the awning.
  const bulbs = ['#ffd166', '#ef476f', '#06d6a0', '#ffd166', '#118ab2', '#ef476f', '#ffd166', '#06d6a0'];
  for (let i = 0; i < 8; i++) {
    const x = 190 + i * 130;
    const y = 196 + Math.sin((i / 7) * Math.PI) * 26;
    const sway = Math.sin(t * 1.2 + i) * 3;
    ctx.strokeStyle = 'rgba(40,30,20,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 65, 168);
    ctx.quadraticCurveTo(x, y + 30, x + 65, 168);
    ctx.stroke();
    const glow = 0.7 + 0.3 * Math.sin(t * 3 + i * 1.7);
    ctx.globalAlpha = glow;
    ctx.fillStyle = bulbs[i];
    ctx.beginPath();
    ctx.arc(x + sway, y + 6, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function drawLantern(ctx, state, t) {
  const cx = 836;
  const sway = Math.sin(t * 0.9) * 4;
  // Cord.
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, 138);
  ctx.lineTo(cx + sway, 178);
  ctx.stroke();
  // Warm glow.
  const g = ctx.createRadialGradient(cx + sway, 210, 6, cx + sway, 210, 90);
  g.addColorStop(0, 'rgba(255, 190, 90, 0.5)');
  g.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(cx - 90 + sway, 120, 180, 180);
  // Paper lantern.
  ctx.fillStyle = '#e8542f';
  ctx.beginPath();
  ctx.ellipse(cx + sway, 212, 34, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f6ead2';
  ctx.fillRect(cx - 34 + sway, 196, 68, 8);
  ctx.fillRect(cx - 34 + sway, 220, 68, 8);
  ctx.fillStyle = '#8a2f1d';
  ctx.fillRect(cx - 8 + sway, 168, 16, 10);
  ctx.fillRect(cx - 8 + sway, 250, 16, 10);
  // The brass key hangs from a hook under the lantern.
  if (!state.keyTaken && !state.inventory.includes('key')) {
    const kx = cx + sway;
    ctx.strokeStyle = '#3a2a1a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(kx, 260);
    ctx.lineTo(kx, 272);
    ctx.stroke();
    ctx.save();
    ctx.translate(kx, 292);
    ctx.rotate(Math.sin(t * 0.9) * 0.12);
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -8, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 1);
    ctx.lineTo(0, 22);
    ctx.moveTo(0, 14);
    ctx.lineTo(9, 14);
    ctx.moveTo(0, 21);
    ctx.lineTo(9, 21);
    ctx.stroke();
    ctx.restore();
  }
}

function drawCart(ctx, state, t) {
  // Counter top.
  ctx.fillStyle = '#8a5a2b';
  roundRectPath(ctx, 120, 440, 1040, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#a9743c';
  ctx.fillRect(120, 440, 1040, 8);
  // Counter front: wooden planks.
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(140, 466, 1000, 118);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(140 + i * 125, 466);
    ctx.lineTo(140 + i * 125, 584);
    ctx.stroke();
  }
  // Painted sign on the counter front.
  ctx.fillStyle = '#f6ead2';
  roundRectPath(ctx, 770, 500, 280, 56, 10);
  ctx.fill();
  ctx.fillStyle = '#7a3b2e';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SATE PAK DARMA', 910, 522);
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillStyle = '#5a3a22';
  ctx.fillText('sejak 1987 • bumbu kacang asli', 910, 544);

  // Drawer in the counter front, with a brass handle.
  const dx = 560;
  const dy = 480;
  ctx.fillStyle = state.drawerOpen ? '#4a2c14' : '#8a5a2b';
  roundRectPath(ctx, dx, dy, 200, 82, 8);
  ctx.fill();
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 3;
  roundRectPath(ctx, dx, dy, 200, 82, 8);
  ctx.stroke();
  if (state.drawerOpen) {
    // Sauce jar peeking out of the open drawer.
    ctx.fillStyle = '#c97b2d';
    roundRectPath(ctx, dx + 62, dy - 26, 76, 58, 10);
    ctx.fill();
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(dx + 62, dy - 34, 76, 14);
    ctx.fillStyle = '#f6ead2';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('SAUS', dx + 100, dy + 2);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(dx, dy + 70, 200, 12);
  } else {
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(dx + 100, dy + 34, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7a5a1d';
    ctx.beginPath();
    ctx.arc(dx + 100, dy + 34, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f6ead2';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('LACI', dx + 100, dy + 62);
  }
}

function drawGrill(ctx, state, t) {
  const x = 150;
  const y = 372;
  // Grill body.
  ctx.fillStyle = '#23202a';
  roundRectPath(ctx, x, y, 282, 72, 10);
  ctx.fill();
  ctx.fillStyle = '#3a3444';
  ctx.fillRect(x + 8, y + 6, 266, 10);
  // Coals: cold grey, or glowing orange when lit.
  const coals = [[176, 420], [212, 428], [250, 418], [288, 428], [326, 418], [364, 428], [400, 420]];
  for (const [cx, cy] of coals) {
    if (state.fireLit) {
      const pulse = 0.65 + 0.35 * Math.sin(t * 6 + cx);
      ctx.fillStyle = `rgba(255, ${Math.floor(90 + 70 * pulse)}, 20, ${0.75 + 0.25 * pulse})`;
    } else {
      ctx.fillStyle = '#55505e';
    }
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  // Grill bars.
  ctx.strokeStyle = '#8a8494';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 16 + i * 48, y + 8);
    ctx.lineTo(x + 16 + i * 48, y + 64);
    ctx.stroke();
  }
  // Skewers cooking on the grill.
  if (state.cooking > 0 && state.cooking < 1) {
    for (let i = 0; i < 3; i++) {
      const sy = y + 18 + i * 16;
      ctx.strokeStyle = '#d9b380';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 30, sy);
      ctx.lineTo(x + 250, sy);
      ctx.stroke();
      ctx.fillStyle = '#b06a28';
      for (let j = 0; j < 4; j++) {
        ctx.beginPath();
        ctx.arc(x + 70 + j * 48, sy, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  // Fire glow under the grill when lit.
  if (state.fireLit) {
    const g = ctx.createRadialGradient(291, 452, 10, 291, 452, 130);
    g.addColorStop(0, 'rgba(255, 140, 40, 0.35)');
    g.addColorStop(1, 'rgba(255, 140, 40, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(160, 330, 270, 240);
  }
  // Matchbox on the counter.
  if (!state.inventory.includes('matches')) {
    ctx.fillStyle = '#c9402f';
    roundRectPath(ctx, 636, 398, 96, 44, 5);
    ctx.fill();
    ctx.fillStyle = '#f6ead2';
    ctx.fillRect(636, 410, 96, 18);
    ctx.fillStyle = '#7a3b2e';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KOREK API', 684, 419);
  }
  // Skewer rack on the right of the counter.
  if (!state.inventory.includes('skewers') && state.cooking === 0 && !state.satayCooked) {
    ctx.fillStyle = '#5a3a22';
    roundRectPath(ctx, 868, 392, 118, 50, 6);
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = '#e8d5a8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(880 + i * 12, 436);
      ctx.lineTo(888 + i * 22, 398);
      ctx.stroke();
      ctx.fillStyle = '#c97b2d';
      ctx.beginPath();
      ctx.arc(888 + i * 22, 402, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawStreet(ctx, state, t) {
  // Wet street with puddle reflections.
  ctx.fillStyle = '#171226';
  ctx.fillRect(0, 584, 1280, 216);
  ctx.fillStyle = 'rgba(255, 190, 90, 0.08)';
  ctx.beginPath();
  ctx.ellipse(300, 700, 220, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(900, 740, 260, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.beginPath();
  ctx.ellipse(640, 660, 120, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Cobble hints.
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1.5;
  for (let y = 620; y < 800; y += 34) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // Rain once the game is won: streaks over everything.
  if (state.won) {
    ctx.strokeStyle = 'rgba(180, 200, 255, 0.5)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 60; i++) {
      const rx = (i * 97 + t * 340) % 1340 - 30;
      const ry = (i * 53 + t * 620) % 820 - 20;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 8, ry + 22);
      ctx.stroke();
    }
  }
}

// Smoke rising from the grill, and steam when the satay cooks.
export function drawSmoke(ctx, state, t) {
  if (!state.fireLit) return;
  for (let i = 0; i < 5; i++) {
    const age = ((t * 0.5 + i * 0.2) % 1);
    const sx = 240 + i * 24 + Math.sin(t * 2 + i * 2.4) * 10;
    const sy = 360 - age * 130;
    ctx.fillStyle = `rgba(220, 220, 230, ${0.28 * (1 - age)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 8 + age * 16, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawScene(ctx, state, t) {
  drawSky(ctx, state, t);
  drawAwningAndLights(ctx, t);
  drawLantern(ctx, state, t);
  drawStreet(ctx, state, t);
  drawCart(ctx, state, t);
  drawGrill(ctx, state, t);
}
