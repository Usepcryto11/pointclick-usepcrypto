// Screenshot presets and the debug handle used by headless play-tests.
// ?shot=cover | mid | cook | win puts the game into a real, reachable
// state — the same states a player reaches by playing — so the screenshots
// the maker takes are renders of the game's own code.
import { ITEMS } from './story.js';

export function applyShotPreset(story, params) {
  const shot = params.get('shot');
  if (!shot) return null;
  const { state, say } = story;
  if (shot === 'cover') {
    // Opening moment, after the first two pickups: the cover must show the
    // painted scene, both characters, three hotspots, a dialogue line and
    // an inventory strip holding two objects.
    state.inventory = ['matches', 'key'];
    state.selected = 'matches';
    say('Nia', 'Pak Darma! Satu porsi sate, ya? Ibu sudah menunggu di rumah.');
    return 'cover';
  }
  if (shot === 'mid') {
    // Mid-game: fire lit, sauce rescued from the drawer, skewers in hand.
    state.fireLit = true;
    state.drawerOpen = true;
    state.keyTaken = true;
    state.inventory = ['matches', 'sauce', 'skewers'];
    state.selected = 'skewers';
    say('Pak Darma', 'Nah! Api menyala, saus aman. Tinggal panggang satenya!');
    return 'mid';
  }
  if (shot === 'cook') {
    // The satay sizzles on the grill, smoke rising, Nia watching.
    state.fireLit = true;
    state.drawerOpen = true;
    state.keyTaken = true;
    state.cooking = 0.55;
    state.inventory = ['matches', 'sauce'];
    state.selected = 'sauce';
    say('Nia', 'Wangi sekali! Sudah matang belum, Pak?');
    return 'cook';
  }
  if (shot === 'win') {
    // The ending: satay served, rain starting, Nia beaming under her umbrella.
    state.fireLit = true;
    state.drawerOpen = true;
    state.keyTaken = true;
    state.satayCooked = true;
    state.served = true;
    state.won = true;
    state.inventory = ['matches', 'sauce'];
    say('Nia', 'Terima kasih, Pak Darma! Ini sate terenak sedunia!');
    return 'win';
  }
  return null;
}

// Read-only-ish handle for headless play-tests: drive the game the way a
// player would (click a hotspot, pick an inventory slot) and read the state.
export function exposeDebugHandle(story, actions) {
  window.__game = {
    state: story.state,
    items: ITEMS,
    clickHotspot(id) { actions.clickHotspot(id); },
    selectItem(id) { actions.selectItem(id); },
    advanceDialogue() { actions.advanceDialogue(); },
    hint() { return story.nextHint(); },
    status() {
      const s = story.state;
      const flags = [
        s.fireLit ? 'fire' : 'cold',
        s.drawerOpen ? 'drawer-open' : 'drawer-locked',
        s.cooking >= 1 ? 'cooked' : s.cooking > 0 ? 'cooking' : 'raw',
        s.won ? 'won' : 'playing',
      ].join(',');
      return `inv=[${s.inventory.join(',')}] sel=${s.selected || 'none'} ${flags} dialogue=${s.dialogue.length}`;
    },
  };
}
