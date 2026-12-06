// shots.js — scripted states for the screenshots (?shot=start|play|lamp|end).
// Each shot is a real game state reached by playing: the same flags, inventory
// and dialogue a player would have at that point, frozen for the camera.

import { say } from './dialogue.js';

export const SHOT_NAMES = ['start', 'play', 'lamp', 'end'];

export function applyShot(state, dlg, shot) {
  if (!shot || shot === 'none') return false;
  state.flags = {};
  state.inv = [];
  state.selected = null;
  dlg.queue = [];
  dlg.current = null;

  const done = shotDidApply(state, dlg, shot);
  // Screenshots freeze the frame: show the opening line whole, not mid-type.
  if (done && dlg.current) {
    dlg.shown = dlg.current.text.length;
    dlg.done = true;
  }
  return done;
}

function shotDidApply(state, dlg, shot) {
  if (shot === 'start') {
    // The opening: the cottage, Bram waiting by the fire, Wren carrying a taper
    // and a dried fish — two objects in the inventory strip.
    state.room = 'cottage';
    state.inv = ['taper', 'fish'];
    say(dlg, [
      { who: 'Bram', text: 'Wren? Is that you, girl? The lamp is dark and the Albatross is due before dawn. Find my spectacles — then we will talk about oil, and keys, and the sea.' },
    ]);
    return true;
  }
  if (shot === 'play') {
    // Mid-game: the cliff path, the gull fed, the shed open, the brass key found.
    state.room = 'cliff';
    state.flags = { specsGiven: true, specsTaken: true, taperTaken: true, fishTaken: true, gullFed: true, shedKeyTaken: true, shedOpen: true, brassTaken: true };
    state.inv = ['oil', 'brassKey', 'wick', 'litTaper'];
    say(dlg, [
      { who: 'Wren', text: 'The shed key, the brass key, the wick — everything the lamp room needs, except the flame. The lighthouse door is open. Ninety-seven steps up.' },
    ]);
    return true;
  }
  if (shot === 'lamp') {
    // The lamp room mid-puzzle: gears oiled, wick fitted, clockwork wound.
    state.room = 'lamp';
    state.flags = { specsGiven: true, specsTaken: true, taperTaken: true, fishTaken: true, gullFed: true, shedKeyTaken: true, shedOpen: true, brassTaken: true, gearsOiled: true, wickFitted: true, clockWound: true, letterRead: true };
    state.inv = ['litTaper', 'letter'];
    say(dlg, [
      { who: 'Wren', text: 'The gears gleam, the wick stands ready, the lens is turning. One flame — one small flame — and the dark is beaten.' },
    ]);
    return true;
  }
  if (shot === 'end') {
    // The ending: the lamp lit, the light sweeping the bay, Bram's choice offered.
    state.room = 'lamp';
    state.flags = { specsGiven: true, specsTaken: true, taperTaken: true, fishTaken: true, gullFed: true, shedKeyTaken: true, shedOpen: true, brassTaken: true, gearsOiled: true, wickFitted: true, clockWound: true, lampLit: true, letterRead: true, endingOffered: true, ending: 'hero' };
    state.inv = ['letter', 'brassKey'];
    say(dlg, [
      { who: 'Wren', text: 'The light sweeps the bay — and there she is. The Albatross, turning for the harbour, her sails full of dawn.' },
      { who: 'Bram', text: 'Mara is aboard. My daughter, come home after nine years. The lens is cracked, girl — but a lighthouse that saves one ship has done its work.' },
    ]);
    return true;
  }
  return false;
}
