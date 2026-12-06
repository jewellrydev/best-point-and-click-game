// dialogue.js — the talking: a queue of lines with a typewriter, a speaker name,
// and Bram's memory. Bram remembers whether Wren returned his spectacles and
// whether she fed the gull, and his lines change for it.

export function makeDialogue() {
  return {
    queue: [],      // lines waiting: {who, text, choices?}
    current: null,  // line being typed
    shown: 0,       // characters typed so far
    done: false,
  };
}

// Push lines; the first becomes current. Returns true if anything was queued.
export function say(dlg, lines) {
  if (!lines || lines.length === 0) return false;
  for (const line of lines) dlg.queue.push(line);
  if (!dlg.current) nextLine(dlg);
  return true;
}

export function nextLine(dlg) {
  dlg.current = dlg.queue.shift() || null;
  dlg.shown = 0;
  dlg.done = false;
  if (dlg.current && dlg.current.choices) dlg.done = true;
}

// Advance the typewriter by dt ms; returns true while still typing.
export function tickDialogue(dlg, dt) {
  if (!dlg.current || dlg.done) return false;
  dlg.shown += dt * 0.055;
  if (dlg.shown >= dlg.current.text.length) {
    dlg.shown = dlg.current.text.length;
    dlg.done = true;
  }
  return true;
}

// A click on the dialogue box: finish the line, or move to the next one.
export function advanceDialogue(dlg) {
  if (!dlg.current) return false;
  if (!dlg.done) {
    dlg.shown = dlg.current.text.length;
    dlg.done = true;
    return true;
  }
  nextLine(dlg);
  return true;
}

export function dialogueActive(dlg) {
  return dlg.current !== null;
}

export function currentText(dlg) {
  if (!dlg.current) return '';
  return dlg.current.text.slice(0, Math.floor(dlg.shown));
}

// Bram's lines, shaped by what Wren has already done for him.
export function bramGreeting(state) {
  if (state.flags.specsGiven) {
    return [
      { who: 'Bram', text: 'Ah — I can see your face again, Wren. You are kinder than this old lighthouse deserves.' },
      { who: 'Bram', text: 'The lamp is dark and the Albatross is due before dawn. The oil can is yours. The winding key sleeps in the shed — and the gull on the cliff keeps its key.' },
    ];
  }
  return [
    { who: 'Bram', text: 'Wren? Is that you, girl? My eyes are gone — my spectacles are on the desk somewhere, and without them I am no use to anyone.' },
    { who: 'Bram', text: 'The lamp is dark and a ship is due before dawn. Find my spectacles first. Then we will talk about oil, and keys, and the sea.' },
  ];
}

export function bramAfterOil(state) {
  if (state.flags.lampLit) {
    return [{ who: 'Bram', text: 'You did it. The light is out over the bay. Whatever happens now, girl — you did it.' }];
  }
  return [{ who: 'Bram', text: 'Oil the gears, fit the spare wick, wind the clockwork with the brass key — and light it with a taper from my fire. In that order, or the old girl will sulk.' }];
}

// The ending choice: three buttons, three consequences.
export function endingChoice() {
  return {
    who: 'Bram',
    text: 'The lamp is lit, Wren. But the old lens is cracked — burn it bright and it shatters for good. Burn it low and the ship may miss the rocks anyway. Or douse it, and let the sea keep its secret. Choose.',
    choices: [
      { id: 'hero', label: 'Burn it bright — save the ship' },
      { id: 'low', label: 'Burn it low — spare the lens' },
      { id: 'dark', label: 'Douse the lamp — let the sea decide' },
    ],
  };
}

export const ENDINGS = {
  hero: [
    { who: 'Wren', text: 'The light sweeps the bay — and there she is. The Albatross, turning for the harbour, her sails full of dawn.' },
    { who: 'Bram', text: 'Mara is aboard. My daughter, come home after nine years. The lens is cracked, girl — but a lighthouse that saves one ship has done its work.' },
    { who: 'The End', text: 'The lens cracked at first light. Marrow Bay never lit its lamp again — but every sailor on that coast still steers by the night Wren burned it bright.' },
  ],
  low: [
    { who: 'Wren', text: 'The lamp burns low, a tired amber eye. The Albatross threads the rocks by inches, her captain cursing the dark.' },
    { who: 'Bram', text: 'She made it. Barely. The lens holds — one more winter, maybe two. You chose mercy for an old machine, and the sea let you keep it.' },
    { who: 'The End', text: 'The lighthouse kept its light, dim as a candle in a window. Wren tended it for forty more years, and never once let it burn bright again.' },
  ],
  dark: [
    { who: 'Wren', text: 'The lamp goes dark. Out on the water, the Albatross turns too late. The rocks take her with a sound like a door closing.' },
    { who: 'Bram', text: 'Then it is done. Mara will not come home. I kept this light for thirty years, girl, and in one night you let the sea have its way.' },
    { who: 'The End', text: 'By morning the beach was full of wreckwood and one sealed letter, never delivered. Wren kept it in the desk drawer, and never opened it again.' },
  ],
};
