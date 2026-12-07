# Sate Terakhir — The Last Skewer

![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Usepcryto11/pointclick-usepcrypto/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Usepcryto11/pointclick-usepcrypto/reward.svg)

Entry for the [best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000) on make.fun.

## The game

**Sate Terakhir** ("The Last Skewer") is an original point-and-click game set at a
night-market satay stall in Yogyakarta. Pak Darma the satay seller has one last
customer — little Nia, in her yellow raincoat — and the rain is about to fall.
The grill is cold, the peanut sauce is locked in the cart drawer, and the skewers
are still raw. Help him serve one portion of satay before the rain arrives.

Play it with mouse and keyboard, offline, from static files: open `game/index.html`
in a desktop browser. No network request, no library — plain Canvas 2D and
synthesized WebAudio bleeps.

### How to win

1. Pick up the **Korek Api** (matches) from the counter and light the charcoal grill.
2. Find the **Kunci Kuningan** (brass key) hanging under the lantern and open the
   cart drawer to rescue the **Saus Kacang** (peanut sauce).
3. Take the **Sate Mentah** (raw skewers) from the rack and grill them on the lit fire.
4. Serve the **Sate Matang** to Nia — she remembers everything you did, and answers
   differently at every stage.

Nia is an NPC who remembers your progress; Pak Darma fans the grill once the fire
is lit; the win screen arrives with the rain, three stars, and a replay button.
Keyboard: `1–5` select an inventory item, `Tab` cycles hotspots, `Enter` uses one,
`M` mutes, `Esc` clears the selection. The `?` button asks Pak Darma for a hint.

## Files

- `game/index.html` — the page; `game/src/main.js` boots the game loop and input
- `game/src/story.js` — puzzle chain, dialogue, hotspots
- `game/src/scene.js` — the painted night-market scene (sky, awning, cart, grill)
- `game/src/characters.js` — Pak Darma and Nia, drawn in code
- `game/src/ui.js` — dialogue box, inventory strip, hotspots, win panel
- `game/src/audio.js` — synthesized WebAudio sounds, no audio files
- `game/src/shots.js` — screenshot presets (`?shot=cover|mid|cook|win`)
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output` and
  writes `/output/dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — the kit's library, unchanged
- `screenshots/` — real renders of the game's own code (cover first)

## Run it

```sh
node serve.ts        # serves game/ on http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

MIT licensed. Built for Eren (@usepcrypto) on make.fun.
