// Story state for Sate Terakhir: the puzzle chain, the dialogue, and what
// each hotspot does. One scene, one goal: serve Nia one portion of satay
// before the rain. Nia remembers what you have done and answers differently.
export const ITEMS = {
  matches: { id: 'matches', label: 'Korek Api', short: 'Korek', hint: 'untuk menyalakan arang' },
  key: { id: 'key', label: 'Kunci Kuningan', short: 'Kunci', hint: 'untuk membuka laci gerobak' },
  sauce: { id: 'sauce', label: 'Saus Kacang', short: 'Saus', hint: 'saus rahasia Pak Darma' },
  skewers: { id: 'skewers', label: 'Sate Mentah', short: 'Sate', hint: 'panggang di atas arang menyala' },
  satay: { id: 'satay', label: 'Sate Matang', short: 'Sate', hint: 'sajikan untuk Nia!' },
};

export function createStory() {
  const state = {
    fireLit: false,
    drawerOpen: false,
    keyTaken: false, // the brass key, once taken, never hangs again
    cooking: 0, // 0 = not started, 0..1 = on the grill, 1 = done
    satayCooked: false,
    served: false,
    won: false,
    inventory: [],
    selected: null,
    dialogue: [],
    dialogueShown: 0, // chars of the current line already typed
    hintFlash: 0,
    startedAt: Date.now(),
  };

  function say(who, text) {
    state.dialogue.push({ who, text });
    state.dialogueShown = 0;
  }

  function has(id) { return state.inventory.includes(id); }
  function take(id) {
    if (!has(id)) state.inventory.push(id);
  }
  function drop(id) {
    state.inventory = state.inventory.filter((x) => x !== id);
    if (state.selected === id) state.selected = null;
  }

  // Nia answers from memory: a different line for every stage of the job.
  function niaRemembers() {
    if (state.won) return 'Sate terenak sedunia! Terima kasih, Pak Darma!';
    if (state.satayCooked) return 'Wangi sekali! Itu untukku, kan, Pak?';
    if (state.fireLit && has('sauce')) return 'Saus kacang kesukaanku! Tinggal satenya, Pak!';
    if (state.fireLit) return 'Apinya sudah menyala! Satenya mana, Pak?';
    if (has('matches')) return 'Korek apinya sudah ketemu! Nyalakan arangnya, Pak!';
    return 'Hujan hampir turun, Pak... Ibu sudah menunggu di rumah.';
  }

  function nextHint() {
    if (!has('matches')) return 'Cari korek api di atas meja gerobak.';
    if (!state.fireLit) return 'Pilih Korek Api di tas, lalu klik panggangan arang.';
    if (!has('key')) return 'Kunci laci nyangkut di dekat lentera gantung.';
    if (!state.drawerOpen) return 'Pilih Kunci Kuningan di tas, lalu klik laci gerobak.';
    if (!has('skewers')) return 'Ambil tusuk sate dari rak di kanan gerobak.';
    if (!state.satayCooked) return 'Pilih Sate Mentah di tas, lalu klik panggangan yang menyala.';
    return 'Pilih Sate Matang di tas, lalu klik Nia.';
  }

  // The heart of the game: what happens when the player clicks a hotspot,
  // with the currently selected inventory item (or none) in hand.
  function interact(id, sounds) {
    if (state.won) return;
    const sel = state.selected;
    switch (id) {
      case 'matches': {
        if (has('matches')) { say('Pak Darma', 'Korek apinya sudah di tanganku.'); break; }
        take('matches');
        state.selected = 'matches';
        sounds.pickup();
        say('Pak Darma', 'Korek api — masih kering, untunglah. Sekarang nyalakan arangnya!');
        break;
      }
      case 'key': {
        if (has('key')) { say('Pak Darma', 'Kuncinya sudah di tanganku.'); break; }
        state.keyTaken = true;
        take('key');
        state.selected = 'key';
        sounds.pickup();
        say('Pak Darma', 'Kunci kuningan laci... kok bisa nyangkut di lentera?');
        break;
      }
      case 'grill': {
        if (!state.fireLit) {
          if (sel === 'matches') {
            state.fireLit = true;
            sounds.lightFire();
            say('Pak Darma', 'Nah! Api menyala. Ayo, panggang satenya!');
          } else {
            sounds.denied();
            say('Pak Darma', 'Arang dingin. Butuh api dulu — cari korek apinya.');
          }
          break;
        }
        if (state.cooking > 0 && state.cooking < 1) {
          say('Pak Darma', 'Sabar... satenya sedang dipanggang. Dengar desisnya!');
          break;
        }
        if (sel === 'skewers') {
          drop('skewers');
          state.cooking = 0.001;
          sounds.sizzle();
          say('Pak Darma', 'Sssst... dengar itu? Sate mulai matang!');
          break;
        }
        if (state.satayCooked) { say('Pak Darma', 'Satenya sudah matang. Sajikan untuk Nia!'); break; }
        say('Pak Darma', 'Api menyala bagus. Sate mentah perlu dipanggang di sini.');
        break;
      }
      case 'drawer': {
        if (!state.drawerOpen) {
          if (sel === 'key') {
            state.drawerOpen = true;
            drop('key');
            take('sauce');
            state.selected = 'sauce';
            sounds.unlockDrawer();
            say('Pak Darma', 'Saus kacang! Resep rahasia almarhumah istriku.');
          } else {
            sounds.denied();
            say('Pak Darma', 'Terkunci rapat. Kuncinya entah ke mana...');
          }
          break;
        }
        say('Pak Darma', 'Laci sudah terbuka — sausnya aman di tanganku.');
        break;
      }
      case 'skewers': {
        if (has('skewers') || state.satayCooked || state.cooking > 0) {
          say('Pak Darma', 'Rak tusuk sate sudah kosong.');
          break;
        }
        take('skewers');
        state.selected = 'skewers';
        sounds.pickup();
        say('Pak Darma', 'Sate mentah, siap dipanggang. Api harus menyala dulu!');
        break;
      }
      case 'nia': {
        if (sel === 'satay' || state.satayCooked) {
          if (state.satayCooked) {
            drop('satay');
            state.served = true;
            state.won = true;
            sounds.win();
            say('Nia', 'Terima kasih, Pak Darma! Ini sate terenak sedunia!');
            break;
          }
        }
        say('Nia', niaRemembers());
        break;
      }
      default:
        break;
    }
  }

  function openDialogue() {
    say('Nia', 'Pak Darma! Satu porsi sate, ya? Ibu sudah menunggu di rumah.');
    say('Pak Darma', 'Waduh, Nia... arangku padam, sausnya terkunci. Tapi tenang — bapak usahakan!');
  }

  return { state, say, has, take, drop, interact, nextHint, openDialogue, niaRemembers };
}

// Hotspots: where they are on the 1280x800 canvas, what they are called,
// and when they can still be used. Order decides click priority on overlap.
export const HOTSPOTS = [
  { id: 'grill', label: 'Panggangan Arang', x: 150, y: 372, w: 282, h: 108,
    visible: () => true, verb: (s) => (!s.fireLit ? 'Nyalakan' : 'Panggang') },
  { id: 'matches', label: 'Korek Api', x: 636, y: 398, w: 96, h: 44,
    visible: (s) => !s.inventory.includes('matches'), verb: () => 'Ambil' },
  { id: 'key', label: 'Kunci Kuningan', x: 798, y: 182, w: 76, h: 78,
    visible: (s) => !s.keyTaken && !s.inventory.includes('key'), verb: () => 'Ambil' },
  { id: 'drawer', label: 'Laci Gerobak', x: 560, y: 480, w: 200, h: 82,
    visible: () => true, verb: (s) => (s.drawerOpen ? 'Lihat' : 'Buka') },
  { id: 'skewers', label: 'Tusuk Sate', x: 868, y: 392, w: 118, h: 50,
    visible: (s) => !s.inventory.includes('skewers') && s.cooking === 0 && !s.satayCooked,
    verb: () => 'Ambil' },
  { id: 'nia', label: 'Nia', x: 1012, y: 420, w: 156, h: 228,
    visible: () => true, verb: (s) => (s.satayCooked ? 'Sajikan Sate' : 'Bicara') },
];

export function hotspotAt(state, x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    if (!h.visible(state)) continue;
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
