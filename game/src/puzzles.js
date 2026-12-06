// puzzles.js — the story's machinery: what happens when Wren examines a hotspot
// or uses an inventory item on one. Puzzles solve from the story, not by combining
// everything with everything: each item has one true home, and wrong pairings get
// a line of their own. Endings are chosen, never stumbled into.

import { say, bramGreeting, bramAfterOil, endingChoice, ENDINGS } from './dialogue.js';
import { hasItem, giveItem, takeItem } from './inventory.js';

// Examine a hotspot with empty hands.
export function examine(state, dlg, id) {
  const f = state.flags;
  switch (id) {
    case 'fireplace':
      if (!f.taperTaken) return say(dlg, [{ who: 'Wren', text: 'The fire is low but alive. A wax taper waits on the mantel — the lamp room will need a flame of its own.' }]);
      return say(dlg, [{ who: 'Wren', text: 'Embers, mostly. The fire has done its work for the night.' }]);
    case 'desk':
      if (!f.specsTaken) return say(dlg, [{ who: 'Wren', text: 'Bram’s desk: a half-written log, a cold cup of tea — and his spectacles, folded neatly beside the inkwell.' }]);
      return say(dlg, [{ who: 'Wren', text: 'The log ends mid-sentence: “The Albatross is due before dawn. If the lamp fails —” The ink ran dry there.' }]);
    case 'portrait':
      return say(dlg, [{ who: 'Wren', text: 'Mara, the captain’s daughter — Bram’s daughter. She sailed nine years ago and never came home. The portrait’s eyes follow you around the room.' }]);
    case 'pantry':
      if (!f.fishTaken) return say(dlg, [{ who: 'Wren', text: 'The pantry holds a dried fish, hard as a plank. The gull on the cliff would sell its own mother for it.' }]);
      return say(dlg, [{ who: 'Wren', text: 'Empty shelves and the smell of salt. The gull ate well tonight.' }]);
    case 'bram':
      return say(dlg, bramGreeting(state));
    case 'door':
      state.room = 'cliff';
      return say(dlg, [{ who: 'Wren', text: 'The wind hits like a door slamming. The lighthouse stands black against the storm, and the sea is coming up the cliff in handfuls.' }]);
    case 'lighthouse':
      if (!f.shedOpen || !hasItem(state, 'brassKey')) {
        return say(dlg, [{ who: 'Wren', text: 'The lighthouse door is iron and older than Bram. It opens onto the spiral stair — but the lamp room wants its winding key first.' }]);
      }
      state.room = 'lamp';
      return say(dlg, [{ who: 'Wren', text: 'Up the spiral stair, ninety-seven steps, the sea drumming through the walls. The lamp room at last — the great lens, dark as a closed eye.' }]);
    case 'shed':
      if (!f.shedOpen) return say(dlg, [{ who: 'Wren', text: 'The supply shed, padlocked. Inside should be the brass winding key and a spare wick — if the padlock ever opens.' }]);
      if (!f.brassTaken) return say(dlg, [{ who: 'Wren', text: 'The shed stands open. Inside, on a hook: the brass winding key. On the shelf: a spare wick, still in its paper.' }]);
      return say(dlg, [{ who: 'Wren', text: 'The shed is empty now, except for cobwebs and the smell of oil.' }]);
    case 'nest':
      if (!f.shedKeyTaken) return say(dlg, [{ who: 'Wren', text: 'A gull’s nest of rope and seaweed — and something small and iron glinting in it. The gull watches you with one yellow eye.' }]);
      return say(dlg, [{ who: 'Wren', text: 'An empty nest. The gull has gone to tell the whole cliff about the fish.' }]);
    case 'gull':
      if (f.gullFed) return say(dlg, [{ who: 'The gull', text: 'The gull regards you with something almost like respect, then goes back to guarding an empty nest.' }]);
      return say(dlg, [{ who: 'The gull', text: 'The gull screams — a sound like a kettle with opinions — and spreads its wings over the nest. It is not giving up that key for nothing.' }]);
    case 'wreck':
      if (!f.letterRead) {
        f.letterRead = true;
        giveItem(state, 'letter');
        return say(dlg, [
          { who: 'Wren', text: 'The wreck of the Albatross, broken on the rocks below. Wedged in a spar: a sealed letter, dry as bone.' },
          { who: 'Wren', text: 'It is addressed to Bram, in a captain’s hand: “Father — I am bringing Mara home on the Albatross. Keep the lamp lit.”' },
        ]);
      }
      return say(dlg, [{ who: 'Wren', text: 'The Albatross will never sail again. But her letter changed everything: the ship due tonight carries Mara home.' }]);
    case 'path':
      state.room = 'cottage';
      return say(dlg, [{ who: 'Wren', text: 'Back inside, out of the wind. The fire is low, Bram is waiting, and the lamp is still dark.' }]);
    case 'lens':
      if (state.flags.lampLit) return say(dlg, [{ who: 'Wren', text: 'The great lens turns slowly, throwing its light across the bay in a long, patient sweep. It is beautiful, and it is cracking.' }]);
      return say(dlg, [{ who: 'Wren', text: 'The great lens: rings of glass, dull as dirty windows. It has not turned in nine years. It will not turn until the clockwork is oiled, wound, and fed a flame.' }]);
    case 'gears':
      if (!f.gearsOiled) return say(dlg, [{ who: 'Wren', text: 'The clockwork gears are dry as old bones, rust freckling every tooth. They will seize the moment you wind them — unless they are oiled first.' }]);
      if (!f.clockWound) return say(dlg, [{ who: 'Wren', text: 'The gears gleam with fresh oil, ready to turn. They only want the brass winding key.' }]);
      return say(dlg, [{ who: 'Wren', text: 'The gears turn, slow and sure, carrying the lens around its circle. The old machine remembers its work.' }]);
    case 'reservoir':
      return say(dlg, [{ who: 'Wren', text: 'The oil reservoir, half full of whale oil. The lamp drinks from it — but the lamp needs a wick and a flame first.' }]);
    case 'lamp':
      if (f.lampLit) return say(dlg, [{ who: 'Wren', text: 'The lamp burns, and the lens carries its light out to sea. Whatever happens next, the dark is beaten — for tonight.' }]);
      return say(dlg, [{ who: 'Wren', text: 'The lamp, cold and empty. It needs a wick, oil in the gears, a wound clockwork — and a living flame.' }]);
    case 'window':
      return say(dlg, [{ who: 'Wren', text: 'Through the glass: the bay, black and rolling — and a ship’s lantern, far out, waiting for a light to steer by.' }]);
    case 'stairs':
      state.room = 'cliff';
      return say(dlg, [{ who: 'Wren', text: 'Down the spiral stair, back into the wind. The cliff path, the shed, the gull — all of it waiting.' }]);
    default:
      return say(dlg, [{ who: 'Wren', text: 'Nothing here but salt and weather.' }]);
  }
}

// Use an inventory item on a hotspot. Returns true when something happened.
export function useItem(state, dlg, item, id) {
  const f = state.flags;
  const wrong = (text) => say(dlg, [{ who: 'Wren', text }]);

  // Taking things: clicking a hotspot with the right "hand" picks it up.
  if (id === 'desk' && item === null && !f.specsTaken) {
    f.specsTaken = true;
    giveItem(state, 'spectacles');
    return say(dlg, [{ who: 'Wren', text: 'You take the spectacles. They are warm from the lamp, and heavier than they look — nine years of waiting, folded into brass.' }]);
  }
  if (id === 'fireplace' && item === null && !f.taperTaken) {
    f.taperTaken = true;
    giveItem(state, 'taper');
    return say(dlg, [{ who: 'Wren', text: 'You take the taper from the mantel. It smells of beeswax and woodsmoke.' }]);
  }
  if (id === 'pantry' && item === null && !f.fishTaken) {
    f.fishTaken = true;
    giveItem(state, 'fish');
    return say(dlg, [{ who: 'Wren', text: 'You take the dried fish. It could stun a gull at twenty paces.' }]);
  }
  if (id === 'nest' && item === null && f.gullFed && !f.shedKeyTaken) {
    f.shedKeyTaken = true;
    giveItem(state, 'shedKey');
    return say(dlg, [{ who: 'Wren', text: 'The nest is unguarded now. You lift out the small iron key — the shed key, bright where the gull polished it with its beak.' }]);
  }
  if (id === 'shed' && item === null && f.shedOpen && !f.brassTaken) {
    f.brassTaken = true;
    giveItem(state, 'brassKey');
    giveItem(state, 'wick');
    return say(dlg, [{ who: 'Wren', text: 'The brass winding key, heavy as a promise — and the spare wick, still in its paper. Everything the lamp room needs, except the flame.' }]);
  }
  if (!item) return examine(state, dlg, id);

  switch (item + '@' + id) {
    case 'spectacles@bram':
      if (f.specsGiven) return wrong('Bram already wears his spectacles. He is squinting at you like a man reading fine print.');
      f.specsGiven = true;
      takeItem(state, 'spectacles');
      giveItem(state, 'oil');
      return say(dlg, [
        { who: 'Bram', text: 'Ah — ah! There you are, girl. I can see your face again. Nine years I have been guessing at the world.' },
        { who: 'Bram', text: 'Take the oil can. The gears are dry, the wick is in the shed, and the brass key — the gull on the cliff has the shed key, and it wants a fish for it. That is the whole of it.' },
      ]);
    case 'fish@gull':
      if (f.gullFed) return wrong('The gull has eaten. It eyes your satchel hopefully anyway — gulls are optimists.');
      f.gullFed = true;
      takeItem(state, 'fish');
      return say(dlg, [
        { who: 'The gull', text: 'The gull snatches the fish, swallows it whole, and hops aside with the air of a landlord who has just been paid.' },
        { who: 'Wren', text: 'The nest is unguarded. Something small and iron glints in the seaweed.' },
      ]);
    case 'shedKey@shed':
      if (f.shedOpen) return wrong('The shed is already open. The padlock hangs like a loose tooth.');
      f.shedOpen = true;
      takeItem(state, 'shedKey');
      return say(dlg, [{ who: 'Wren', text: 'The key turns with a shriek of rust. The shed door swings open on the smell of oil and old rope.' }]);
    case 'taper@fireplace':
      if (state.inv.includes('litTaper')) return wrong('Your taper is already lit. The fire approves of itself enormously.');
      takeItem(state, 'taper');
      giveItem(state, 'litTaper');
      return say(dlg, [{ who: 'Wren', text: 'You hold the taper to the embers. It catches — a small, stubborn flame, cupped in your hand against the draught.' }]);
    case 'oil@gears':
      if (f.gearsOiled) return wrong('The gears are already oiled. They gleam like wet stones.');
      f.gearsOiled = true;
      takeItem(state, 'oil');
      return say(dlg, [{ who: 'Wren', text: 'You pour the whale oil over the gears until they shine. Somewhere inside the machine, something old sighs with relief.' }]);
    case 'wick@lamp':
      if (f.wickFitted) return wrong('The wick is already fitted, trimmed and waiting.');
      if (!f.gearsOiled) return wrong('The lamp is not ready for a wick yet — the gears are dry as old bones. Oil them first.');
      f.wickFitted = true;
      takeItem(state, 'wick');
      return say(dlg, [{ who: 'Wren', text: 'You fit the fresh wick and trim it with your thumbnail. It stands ready, white and patient.' }]);
    case 'brassKey@gears':
      if (!f.gearsOiled) return wrong('The gears are bone dry. Wind them now and they will seize — oil them first.');
      if (f.clockWound) return wrong('The clockwork is already wound. It ticks like a slow, sure heart.');
      f.clockWound = true;
      takeItem(state, 'brassKey');
      return say(dlg, [{ who: 'Wren', text: 'The brass key turns, and turns, and the clockwork wakes: gears meshing, the great lens beginning its slow circle. Only the flame is missing.' }]);
    case 'litTaper@lamp':
      if (f.lampLit) return wrong('The lamp is already lit. The lens carries its light out to sea.');
      if (!f.wickFitted) return wrong('There is no wick in the lamp — a flame would have nothing to hold. Fit the spare wick first.');
      if (!f.clockWound) return wrong('The lens is not turning. Light the lamp now and the beam would sit still, a blind eye. Wind the clockwork first.');
      f.lampLit = true;
      takeItem(state, 'litTaper');
      state.flags.endingOffered = true;
      return say(dlg, [
        { who: 'Wren', text: 'The wick catches. The lamp flares — and the great lens wakes, throwing its light across the bay in a long, patient sweep.' },
        endingChoice(),
      ]);
    default:
      return wrong(wrongLine(item, id));
  }
}

// Wrong pairings get a line of their own, so the player learns the story's logic.
function wrongLine(item, id) {
  const lines = {
    'oil@lens': 'Oil on the lens would only fog the glass. The gears are the thirsty ones.',
    'oil@lamp': 'The lamp drinks oil from its reservoir, not from a can poured on top of it.',
    'fish@bram': 'Bram looks at the fish, then at you. “I am old, girl, not a gull.”',
    'spectacles@gull': 'The gull tries the spectacles on with one eye. It looks distinguished, and entirely unmoved.',
    'brassKey@lens': 'The winding key does not fit the lens. It fits the clockwork, down by the gears.',
    'brassKey@shed': 'The shed’s padlock is far too small for the brass key. Something smaller opens it.',
    'letter@bram': 'Bram takes the letter with shaking hands. “Not yet,” he whispers. “Read it to me when the lamp is lit.”',
    'wick@gears': 'The gears would eat a wick in seconds. The wick belongs in the lamp.',
  };
  return lines[item + '@' + id] || 'That does not belong there. The lighthouse, like Bram, has its own ideas about order.';
}

// The player picked one of the three ending choices.
export function chooseEnding(state, dlg, choiceId) {
  state.flags.ending = choiceId;
  if (choiceId === 'hero' && state.flags.letterRead) {
    // The letter sharpens the hero ending: the ship carries Mara home.
    return say(dlg, ENDINGS.hero);
  }
  return say(dlg, ENDINGS[choiceId] || ENDINGS.low);
}
