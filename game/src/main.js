// Sate Terakhir — boot, game loop and input. One 1280x800 canvas, plain
// Canvas 2D, no libraries, no network: every file the page loads lives
// under game/.
import { createStory, hotspotAt, HOTSPOTS } from './story.js';
import { drawScene, drawSmoke } from './scene.js';
import { drawPakDarma, drawNia } from './characters.js';
import {
  drawObjectiveChip, drawCornerButtons, drawHotspotOverlays,
  drawDialogueBox, drawInventoryStrip, drawTooltip, drawWinPanel,
} from './ui.js';
import { createSoundBank } from './audio.js';
import { applyShotPreset, exposeDebugHandle } from './shots.js';

const W = 1280;
const H = 800;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const story = createStory();
const state = story.state;
const sounds = createSoundBank();

const params = new URLSearchParams(location.search);
const shot = applyShotPreset(story, params);
if (!shot) story.openDialogue();
// Finish typing the preset line at once for screenshots.
if (shot) state.dialogueShown = 999;

const mouse = { x: -1, y: -1, inside: false };
let hover = null;
let focused = null; // keyboard-focused hotspot (Tab cycles)
let winButton = null;
let cornerButtons = [];
let lastStatus = '';

function setStatus(text) {
  if (text === lastStatus) return;
  lastStatus = text;
  statusEl.textContent = text;
}

function canvasPoint(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * W,
    y: ((clientY - rect.top) / rect.height) * H,
  };
}

function inventorySlotAt(x, y) {
  if (y < 741 || y > 793) return -1;
  const startX = 84;
  const slotSize = 52;
  const gap = 10;
  for (let i = 0; i < 5; i++) {
    const sx = startX + i * (slotSize + gap);
    if (x >= sx && x <= sx + slotSize) return i;
  }
  return -1;
}

function advanceDialogue() {
  const line = state.dialogue[state.dialogue.length - 1];
  if (!line) return false;
  if (state.dialogueShown < line.text.length) {
    state.dialogueShown = line.text.length;
    return true;
  }
  if (state.dialogue.length > 1) {
    state.dialogue.shift();
    state.dialogueShown = 0;
    return true;
  }
  return false;
}

function clickHotspot(id) {
  sounds.unlock();
  story.interact(id, sounds);
  refreshStatus();
}

function selectItem(id) {
  if (!state.inventory.includes(id)) return;
  state.selected = state.selected === id ? null : id;
  sounds.click();
}

function resetGame() {
  const keep = state.startedAt;
  const fresh = createStory();
  Object.assign(state, fresh.state);
  state.startedAt = keep;
  story.openDialogue();
  refreshStatus();
}

function refreshStatus() {
  const s = state;
  setStatus(
    `Sate Terakhir: inv=[${s.inventory.join(',')}] sel=${s.selected || 'none'} ` +
    `${s.fireLit ? 'fire-lit' : 'fire-cold'} ${s.drawerOpen ? 'drawer-open' : 'drawer-locked'} ` +
    `${s.cooking >= 1 ? 'satay-cooked' : s.cooking > 0 ? 'cooking' : 'satay-raw'} ` +
    `${s.won ? 'WON' : 'playing'} dialogue="${s.dialogue[s.dialogue.length - 1]?.text || ''}"`,
  );
}

function onClick(clientX, clientY) {
  sounds.unlock();
  const p = canvasPoint(clientX, clientY);
  // Win panel replay button.
  if (state.won && winButton && p.x >= winButton.x && p.x <= winButton.x + winButton.w
      && p.y >= winButton.y && p.y <= winButton.y + winButton.h) {
    sounds.click();
    resetGame();
    return;
  }
  if (state.won) return;
  // Corner buttons.
  for (const b of cornerButtons) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      if (b.id === 'hint') {
        story.say('Pak Darma', story.nextHint());
        sounds.click();
      } else {
        const muted = sounds.toggleMute();
        story.say('Pak Darma', muted ? 'Suara dimatikan.' : 'Suara dinyalakan.');
      }
      return;
    }
  }
  // Inventory slots.
  const slot = inventorySlotAt(p.x, p.y);
  if (slot >= 0) {
    const itemId = state.inventory[slot];
    if (itemId) selectItem(itemId);
    return;
  }
  // Dialogue box: click finishes typing, then steps to the next line.
  if (p.y >= 648 && p.y <= 728 && p.x >= 40 && p.x <= 1240) {
    advanceDialogue();
    return;
  }
  // Hotspots.
  const h = hotspotAt(state, p.x, p.y);
  if (h) {
    clickHotspot(h.id);
    return;
  }
  // Anywhere else: a click still finishes the typing line.
  advanceDialogue();
}

canvas.addEventListener('click', (e) => onClick(e.clientX, e.clientY));
canvas.addEventListener('mousemove', (e) => {
  const p = canvasPoint(e.clientX, e.clientY);
  mouse.x = p.x;
  mouse.y = p.y;
  mouse.inside = true;
  hover = state.won ? null : hotspotAt(state, p.x, p.y);
  canvas.style.cursor = hover ? 'pointer' : 'default';
});
canvas.addEventListener('mouseleave', () => {
  mouse.inside = false;
  hover = null;
  canvas.style.cursor = 'default';
});
window.addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '5') {
    const itemId = state.inventory[Number(e.key) - 1];
    if (itemId) selectItem(itemId);
    return;
  }
  if (e.key === 'Tab') {
    e.preventDefault();
    const visible = HOTSPOTS.filter((h) => h.visible(state));
    if (!visible.length) return;
    const idx = focused ? visible.indexOf(focused) : -1;
    focused = visible[(idx + 1) % visible.length];
    hover = focused;
    return;
  }
  if ((e.key === 'Enter' || e.key === ' ') && focused) {
    e.preventDefault();
    clickHotspot(focused.id);
    return;
  }
  if (e.key === 'm' || e.key === 'M') {
    sounds.toggleMute();
    return;
  }
  if (e.key === 'Escape') {
    focused = null;
    state.selected = null;
  }
});

exposeDebugHandle(story, { clickHotspot, selectItem, advanceDialogue });

// ---- game loop ----
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;

  // Typewriter: 45 characters a second.
  const line = state.dialogue[state.dialogue.length - 1];
  if (line && state.dialogueShown < line.text.length) {
    state.dialogueShown = Math.min(line.text.length, state.dialogueShown + dt * 45);
  }
  // Cooking progresses over ~3 seconds on the grill — except in the frozen
  // cook screenshot state, which must still show the skewers sizzling.
  if (shot !== 'cook' && state.cooking > 0 && state.cooking < 1) {
    state.cooking = Math.min(1, state.cooking + dt / 3);
    if (state.cooking >= 1) {
      state.satayCooked = true;
      state.inventory.push('satay');
      state.selected = 'satay';
      story.say('Pak Darma', 'Harumnya! Sate matang sempurna — sajikan untuk Nia!');
      refreshStatus();
    }
  }
  if (state.hintFlash > 0) state.hintFlash -= dt;

  // ---- draw ----
  ctx.clearRect(0, 0, W, H);
  drawScene(ctx, state, t);
  drawSmoke(ctx, state, t);
  drawPakDarma(ctx, state, t);
  drawNia(ctx, state, t);
  if (!state.won) drawHotspotOverlays(ctx, state, hover, focused, t);
  drawObjectiveChip(ctx, state);
  cornerButtons = drawCornerButtons(ctx, sounds.isMuted());
  drawDialogueBox(ctx, state);
  drawInventoryStrip(ctx, state);
  if (mouse.inside) drawTooltip(ctx, mouse, hover, state);
  winButton = state.won ? drawWinPanel(ctx, state, t) : null;

  refreshStatus();
  requestAnimationFrame(frame);
}
refreshStatus();
requestAnimationFrame(frame);
