// Custom character looks for Hamza Rehman's Jarvis edition: Crimson, Sentinel, Spectre, Hamza, Nova, and Phantom.
// Each is a hologram in the crimson LED palette that fades out at the bottom like a projector, with a face that blinks,
// follows the cursor, talks with the real voice level and acts out moods.
// 10-dither.js calls in here for every look. Pure drawing: it composes a small grid of levels, then writes it through put.
//
// The bodies are pixel art, one per size (default, small, cursor). Rows are the left half up to and including
// the centre column and are mirrored; a row as wide as the whole sprite is used as written (for what isn't
// symmetrical, like a side parting). Letters are levels of the LED palette, 0 darkest to 4 brightest:
//   h hair (1)  H hair shine (2)  s skin (3)  z skin shade (2)  c cloth (2)  C cloth shade (1)  k cloth light (3)
//   w white (4)  t/T hair that swings (1/2)  0-4 that level.  The face (eyes, brows, mouth) is drawn over it.
// over is drawn over the face (visor rims / glasses): [row, column, levels, mirrored too]. mouths replaces the shared
// mouths for that size.
(() => {
  const R = window.Jarvis;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const LV = { h: 1, H: 2, s: 3, S: 4, z: 2, c: 2, C: 1, k: 3, w: 4, t: 1, T: 2, 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 };
  const SWING = new Set(['t', 'T']);

  // eye: the viewer's-right eye's inner column (from the centre) and top row; mouth: its row; cy: the row of the
  // body point; fade: rows at the bottom that fade out.
  const ART = {
    // Crimson: flagship tactical AI android with a glowing arc crest, sleek visor band, and armored collar.
    crimson: {
      L: {
        w: 29, cy: 14, fade: 5, eye: [2, 8], mouth: 17,
        mouths: {
          closed: ['00000'], talk1: ['00000', '03430', '.000.'], talk2: ['00000', '04440', '03430', '.000.'],
          shout: ['0000000', '0444440', '0344430', '.00000.'], o: ['.000.', '03430', '.000.'], frown: ['.000.', '0...0'],
          grin: ['0.....0', '.04440.', '..333..'], flat: ['00000'],
        },
        rows: [
          '..........zzSS4', '........zzssSS4', '.......zssssSS4', '......zsssssszS', '.....zssssssssS', '....zzssszssssS',
          '....zsszzsssssS', '...zzszz0000000', '...zssz00000000', '...zssz00000000', '...zssz00000000', '...zzszzssssssz',
          '....zssssssssss', '....zzssszsssss', '.....zsszzsssss', '.....zzszzsssss', '......zz.zsssss', '.......z.zsssss',
          '........zzsssss', '.........zzssss', '..........zzsss', '...........zhhs', '........CCchhhs', '.....kkkCCchhhk',
          '...kccccCCchhhk', '..kcccckCCchhhk', '.kccccckCCccSck', 'kcccccckCCcc4ck', 'ccccccckCCccSck', 'ccccccckCCcccck',
        ],
      },
      S: {
        w: 17, cy: 8, fade: 3, eye: [2, 5], mouth: 11,
        mouths: { closed: ['000'], talk1: ['000', '040'], talk2: ['000', '343', '000'], shout: ['000', '444', '343', '000'], o: ['0'], frown: ['.0.', '0.0'], grin: ['0.0', '040'], flat: ['000'] },
        rows: ['......zS4', '....zzsS4', '...zssszS', '..zsssszS', '..zs00000', '..zs00000', '..zs00000', '..zzsssss', '...zsssss', '...zzssss', '....zssss', '.....zsss', '......zzs', '......hhs', '..kkCchhs', 'kcckCCcSk', 'kcckCCc4k'],
      },
      X: {
        w: 11, cy: 4, fade: 1, eye: [2, 3], mouth: 6,
        mouths: { closed: ['000'], talk1: ['040'], talk2: ['444'], shout: ['444'], o: ['0'], frown: ['0'], grin: ['040'], flat: ['000'] },
        rows: ['...zS4', '.zzssS', '.z0000', '.z0000', '.zssss', '..zsss', '...zss', '....hs', '.kCC4s'],
      },
    },
    // Sentinel: heavy armored war-bot with twin swept temple horns, fierce glowing eyes, and broad shoulder plates.
    sentinel: {
      L: {
        w: 29, cy: 14, fade: 5, eye: [2, 8], mouth: 17,
        mouths: {
          closed: ['00000'], talk1: ['00000', '03330', '.000.'], talk2: ['00000', '03430', '03430', '.000.'],
          shout: ['0000000', '0344430', '0344430', '.00000.'], o: ['.000.', '03330', '.000.'], frown: ['.000.', '0...0'],
          grin: ['0.....0', '.00000.', '..333..'], flat: ['00000'],
        },
        rows: [
          '..4............', '..SS...........', '...ssz...zzzzzS', '...zsszzssssszS', '....zsssssssszS', '....zsshhhhsszS',
          '....zh.zssssszS', '....zh.z000sszS', '....zh.z00000zS', '....z..z00000zS', '....z..zss000zs', '....z..zsss00zs',
          '....z..zsSsszss', '....z...zhhzsss', '....z....zhzsss', '.....z...zhzsss', '.....z....zzsss', '......z...zssss',
          '.......z..zssss', '........z..zsss', '...........hhsh', '.........CCchsh', '......kkkCCchsh', '...kkkcckCCchsh',
          '.kkccccckCCchsk', 'kccccccckCCchsk', 'cccccccckCCccSk', 'cccccccckCCccSk', 'cccccccckCCccck', 'cccccccckCCccck',
        ],
      },
      S: {
        w: 17, cy: 8, fade: 3, eye: [2, 5], mouth: 11,
        mouths: { closed: ['000'], talk1: ['000', '030'], talk2: ['000', '343', '000'], shout: ['000', '343', '343', '000'], o: ['0'], frown: ['.0.', '0.0'], grin: ['0.0', '030'], flat: ['000'] },
        rows: ['.4.......', '.SS......', '..ss.zzzS', '..zsssszS', '.h.zssszS', '.z.z00szS', '.z.z000zs', '.z.zs00zs', '.z.zsszss', '..z.zhzss', '...z.zhss', '.....zsss', '.......zs', '......hsh', '..kkCchsh', 'kcckCCchk', 'kcckCCcck'],
      },
      X: {
        w: 11, cy: 4, fade: 1, eye: [2, 3], mouth: 6,
        mouths: { closed: ['000'], talk1: ['030'], talk2: ['333'], shout: ['333'], o: ['0'], frown: ['0'], grin: ['000'], flat: ['000'] },
        rows: ['.4....', '.SSzS.', '.zsszS', '.z00zS', '.zsszs', '..zsss', '...zss', '....hs', '.kCChs'],
      },
    },
    // Spectre: floating stealth chassis with a top beacon sensor, armored cowl, and one central glowing cyclops optic.
    spectre: {
      L: {
        w: 29, cy: 14, fade: 4, eye: [0, 12], mouth: null, oneEye: true,
        rows: [
          '..............4', '..............S', '..............z', '...........zzzz', '.........zzSSSS', '.......zzssSSSS',
          '......zssssssss', '.....zssshhhhss', '....zsshh000000', '...zzsh00000000', '..zzssh00000000', '.zz.ssh00000000',
          '.z..ssh00000000', '.z..ssh00000000', '.z..ssh00000000', '.z..ssh00000000', '....ssh00000000', '....sshh0000000',
          '.....ssshh00000', '......ssshhhhss', '.......ssssssss', '........zzsssss', '.........zzssss', '..........zzzzz',
          '.......CCCcchcc', '.....CCCCCcchcc', '...CCCCCCCccSck', '..CCCCCCCCcc4ck', '.CCCCCCCCCccSck', 'CCCCCCCCCCcccck',
        ],
      },
      S: {
        w: 17, cy: 8, fade: 3, eye: [0, 6], mouth: null, oneEye: true,
        rows: ['........4', '........S', '......zzz', '....zzSSS', '...zsssss', '..zh00000', '.zzh00000', '.z.h00000', '.z.h00000', '...h00000', '...h00000', '...hh0000', '....sssss', '.....zzss', '......zzz', '..CCCcSck', 'CCCCCc4ck'],
      },
      X: {
        w: 11, cy: 4, fade: 1, eye: [0, 4], mouth: null, oneEye: true,
        rows: ['.....4', '....zS', '..zzSS', '..h000', '..h000', '..h000', '..h000', '...sss', '...CCk'],
      },
    },
    // Hamza: a pixel human companion with swept textured hair, a swaying fringe lock, expressive eyes, beard trim, and a tech hoodie.
    hamza: {
      L: {
        w: 29, cy: 14, fade: 5, eye: [2, 12], mouth: 18, tail: [0, 7],
        patch: [[0, 10, 'hhTTTThh'], [1, 9, 'hhhHhhh'], [2, 8, 'hhHHH'], [7, 15, 'shh'], [8, 16, 'h'], [20, 12, 'hhhhh'], [21, 13, 'hhh'], [26, 20, '4']],
        rows: [
          '...............', '.........hhhhhh', '.......hhhhhhhh', '......hhhhHHhhh', '.....hhhhhhhhhh', '.....Hhhhhhhhhh',
          '.....HHhhhhhhhh', '.....HHhshhshhh', '.....HHssshssss', '.....Hsssssssss', '.....zsssssssss', '....zzsssssssss',
          '....zzsssssssss', '....zzsssssssss', '.....zsssssssss', '......sssssssss', '......sssssssss', '.......ssssssss',
          '.......ssssssss', '........sssssss', '.........ssssss', '...........ssss', '............zss', '............zss',
          '......CCCCCccCz', '....CCCCCCCccCc', '...CCCCCCCCcwCC', '..CCCCCCCCCcwCC', '.CCCCCCCCCCcwCC', 'CCCCCCCCCCCckCC',
        ],
      },
      S: {
        w: 17, cy: 8, fade: 3, eye: [2, 8], mouth: 11, tail: [0, 5],
        patch: [[0, 5, 'T.h'], [0, 10, 'T'], [4, 9, 'sh'], [13, 7, 'hhh']],
        rows: ['.........', '....hhhhh', '...hhhHhh', '..Hhhhhhh', '..Hhhshhs', '..Hssssss', '..sssssss', '.zsssssss', '.zsssssss', '..sssssss', '..sssssss', '...ssssss', '....sssss', '......sss', '.......zs', '...CCcccz', 'CCCCCCcwC'],
      },
      X: {
        w: 11, cy: 4, fade: 1, eye: [1, 3], mouth: 5, tail: [0, 3],
        patch: [[0, 3, 'T.hh']],
        rows: ['......', '.hhhhh', '.Hhshh', '.sssss', 'zsssss', '.sssss', '..ssss', '...zss', '..CCwC'],
      },
    },
    // Nova: cyber-strategist with swept swaying waves, glowing HUD visor-glasses, and a sharp high-collar jacket.
    nova: {
      L: {
        w: 29, cy: 14, fade: 5, eye: [2, 12], mouth: 18, blush: [6, 16], tail: [11, 29],
        patch: [[15, 5, 'w'], [16, 5, 'w'], [7, 16, 'sss'], [8, 15, 'ssss']],
        over: [[11, 6, '4444444', true], [10, 5, '4', true], [12, 6, '4', true], [12, 13, '4', true], [12, 14, '4']],
        mouths: {
          closed: ['.1.1.', '00000', '.111.'], talk1: ['.111.', '.000.', '.111.'], talk2: ['.111.', '00000', '01110', '00000', '.111.'],
          shout: ['.111.', '00000', '01110', '01110', '00000'], o: ['.1.', '0.0', '.0.'], frown: ['.111.', '00000', '0...0'],
          grin: ['1.....1', '0000000', '0444440', '.00000.'], flat: ['.111.', '00000'],
        },
        rows: [
          '.............................', '...........hhhhhhh...........', '.........hhhHHHHHhhh.........', '.......hhhHhhhhhhhhhhh.......', '......hhhhhhhhhhhhhhhhhh.....', '.....hhhhhhhhhhhhhhhhhhhh....',
          '.....hhhhhhhhhhhhhhhhhhhhh...', '....hhhhhhhhhhhhhhhhhhhhhh...', '....hhhhhhhhhhhhhhhhhhhhhhh..', '....hhhhhhhhhhhhhhhhhhhhhhh..', '....hhhhssssssssshhhhhhhhhhh.', '....hhhsssssssssssshhhhhhhhht',
          '....hhssssssssssssssssshhhhtt', '....hsssssssssssssssssshhhhtt', '.....sssssssssssssssssshhhhtt', '......ssssssssssssssssshhhTtt', '......ssssssssssssssssshhhTtt', '.......sssssssssssssss.hhTtt.',
          '........sssssssssssss..hhTtt.', '.........sssssssssss..hhhTtt.', '..........sssssssss..hhhhTtt.', '............sssss...hhhhhTtt.', '.............zsz...hhhhhTtt..', '.............zsz..hhhhhTtt...',
          '......CCCCkwzssswkhhhhTtt....', '....CCCCCCkwsssswkhhhTtt.....', '..CCCCCCCCCkwssswkCChTttCC...', '.CCCCCCCCCCkwszswkCCCtttCCCC.', 'CCCCCCCCCCCkwwzwwkCCCCttCCCCC', 'CCCCCCCCCCCCkwwwkCCCCCCCCCCCC',
        ],
      },
      S: {
        w: 17, cy: 8, fade: 3, eye: [2, 8], mouth: 11, blush: [4, 10], tail: [7, 16],
        over: [[7, 4, '4444', true], [7, 8, '4'], [6, 3, '4', true], [8, 4, '4', true]],
        rows: ['.................', '......hhhhh......', '....hhhHHHhhh....', '...hhhhhhhhhhh...', '...hhhhhhhhhhhh..', '..hhhhhhhhhhhhhh.', '..hhhssssshhhhhh.', '..hssssssssssshht', '..hssssssssssshtt', '..sssssssssssshtt', '..w.ssssssssshTt.', '....sssssssss.hTt', '.....sssssss.hhTt', '.......zsz..hhTt.', '....CCkwswkhhTt..', '..CCCCCkwkCCTtCC.', 'CCCCCCCkwkCCCtCCC'],
      },
      X: {
        w: 11, cy: 4, fade: 1, eye: [1, 3], mouth: 5, tail: [3, 8],
        over: [[2, 3, '44', true], [2, 5, '4']],
        rows: ['...hhhhh...', '..hhhhhhhh.', '.hhhssshhhh', '.hssssssshT', '.sssssssshT', '..ssssssshT', '...ssssshTt', '....zszhTt.', '..CCkwkCtCC'],
      },
    },
    // Phantom: compact hooded cyber-bot with twin glowing radar-cat antennae, dark digital screen face, and reactive LED eyes.
    phantom: {
      L: {
        w: 29, cy: 14, fade: 5, eye: [2, 11], mouth: 17,
        mouths: {
          closed: ['4...4', '.444.'], talk1: ['.444.', '.333.'], talk2: ['.444.', '43334', '.444.'],
          shout: ['44444', '43334', '43334', '44444'], o: ['.4.', '4.4', '.4.'], frown: ['.444.', '4...4'],
          grin: ['4...4', '44444', '.444.'], flat: ['44444'],
        },
        rows: [
          '...4...........', '...SS..........', '...hhS.........', '...hhhS........', '....hhhzzzSSSS.', '....hhhhssssssS',
          '...hhhhhhhhhhhh', '...hhhhh0000000', '..hhhh000000000', '..hhh0000000000', '..hhh0000000000', '..hhh0000000000',
          '..hhh0000000000', '..hhh0000000000', '..hhh0000000000', '..hhh0000000000', '..hhh0000000000', '..hhhh000000000',
          '..hhhh000000000', '...hhhh00000000', '...hhhhhh000000', '....hhhhhhhhhhh', '.....hhCChhhhhh', '....CCCccChhhhh',
          '...CCCCcckChhhh', '..CCCCCcc4Cchhh', '.CCCCCCcckCchhh', 'CCCCCCCcccCchhh', 'CCCCCCCCccCchhh', 'CCCCCCCCccccccc',
        ],
      },
      S: {
        w: 17, cy: 8, fade: 3, eye: [2, 6], mouth: 10,
        mouths: { closed: ['444'], talk1: ['444', '343'], talk2: ['444', '434', '444'], shout: ['444', '434', '434', '444'], o: ['4'], frown: ['.4.', '4.4'], grin: ['4.4', '444'], flat: ['444'] },
        rows: ['.4.......', '.SS......', '.hhS.....', '..hhzzSS.', '..hhssssS', '.hhh00000', '.hh000000', '.hh000000', '.hh000000', '.hh000000', '.hh000000', '..hh00000', '..hhhhhhh', '...hCChhh', '..CCc4Chh', '.CCCckChh', 'CCCCccChh'],
      },
      X: {
        w: 11, cy: 4, fade: 1, eye: [2, 3], mouth: 5,
        mouths: { closed: ['444'], talk1: ['434'], talk2: ['343'], shout: ['444'], o: ['4'], frown: ['4'], grin: ['444'], flat: ['444'] },
        rows: ['.4....', '.SSzS.', '.h0000', '.h0000', '.h0000', '.h0000', '..hhhh', '..CC4h', '.CCcch'],
      },
    },
  };
  // Mirror the half rows once. w is the whole width (odd, so there's a centre column).
  for (const who in ART) for (const sz in ART[who]) {
    const a = ART[who][sz], half = (a.w + 1) / 2;
    a.rows = a.rows.map((r) => (r.length === a.w ? r : r.length === half ? r + [...r.slice(0, -1)].reverse().join('') : (console.warn(`people.js: ${who} ${sz} row "${r}" is ${r.length} wide, not ${half} or ${a.w}`), r)));
    a.cx = half - 1;
    for (const [j, i, str] of a.patch ?? []) a.rows[j] = a.rows[j].slice(0, i) + str + a.rows[j].slice(i + str.length);
  }

  // Eyes, drawn for the viewer's-right eye and mirrored for the left. Each: open, wide, shut, happy, dizzy, sleepy.
  const EYES = {
    crimson: {
      L: { open: ['.4444', '44444', '3343.'], wide: ['.3444', '44444', '44444', '.443.'], shut: ['.....', '3333.'], happy: ['.....', '34444'], dizzy: ['3.3', '.4.', '3.3'], sleepy: ['.....', '33333'] },
      S: { open: ['44', '34'], wide: ['44', '44'], shut: ['..', '33'], happy: ['..', '44'], dizzy: ['3.', '.3'], sleepy: ['..', '33'] },
      X: { open: ['4'], wide: ['4'], shut: ['3'], happy: ['4'], dizzy: ['4'], sleepy: ['3'] },
    },
    sentinel: {
      L: { open: ['...44', '.4444', '4443.'], wide: ['..344', '44444', '44444', '.443.'], shut: ['...33', '333..'], happy: ['.....', '34444'], dizzy: ['3.3', '.4.', '3.3'], sleepy: ['.....', '33333'] },
      S: { open: ['.4', '44'], wide: ['44', '44'], shut: ['..', '33'], happy: ['..', '44'], dizzy: ['3.', '.3'], sleepy: ['..', '33'] },
      X: { open: ['4'], wide: ['4'], shut: ['3'], happy: ['4'], dizzy: ['4'], sleepy: ['3'] },
    },
    spectre: {
      L: { open: ['44', '44', '44'], wide: ['43', '44', '44', '44', '43'], shut: ['..', '..', '33'], happy: ['..', '3.', '.3'], dizzy: ['3.', '.3', '3.'], sleepy: ['..', '..', '22'], angry: ['..', '44', '..'], sad: ['..', '..', '33', '22'] },
      S: { open: ['3', '4', '3'], wide: ['4', '4', '4', '4'], shut: ['.', '3'], happy: ['.', '4'], dizzy: ['3', '4'], sleepy: ['.', '.', '2'], angry: ['.', '4'], sad: ['.', '.', '3'] },
      X: { open: ['4'], wide: ['4'], shut: ['2'], happy: ['4'], dizzy: ['4'], sleepy: ['2'], angry: ['4'], sad: ['2'] },
    },
    hamza: {
      L: { open: ['000', '040'], wide: ['000', '040', '000'], shut: ['...', '000'], happy: ['.0.', '0.0'], dizzy: ['0.0', '.0.', '0.0'], sleepy: ['...', '000'] },
      S: { open: ['0', '0'], wide: ['0', '0', '0'], shut: ['.', '0'], happy: ['0'], dizzy: ['0'], sleepy: ['.', '0'] },
      X: { open: ['0', '0'], wide: ['0', '0'], shut: ['.', '0'], happy: ['0'], dizzy: ['0'], sleepy: ['.', '0'] },
    },
    nova: {
      L: { open: ['.22200', '00000.', '04110.', '01110.', '.222..'], wide: ['.22200', '00000.', '04110.', '01110.', '01110.', '.222..'], shut: ['......', '......', '....00', '00000.', '.0.0..'], happy: ['......', '......', '.000.0', '0...0.'], dizzy: ['0...0', '.0.0.', '..0..', '.0.0.', '0...0'], sleepy: ['......', '......', '......', '00000.', '....00'] },
      S: { open: ['00', '40'], wide: ['00', '40', '00'], shut: ['..', '00'], happy: ['.0.', '0.0'], dizzy: ['0.0', '.0.'], sleepy: ['..', '00'] },
      X: { open: ['0', '0'], wide: ['0', '0'], shut: ['.', '0'], happy: ['0'], dizzy: ['0'], sleepy: ['.', '0'] },
    },
    phantom: {
      L: { open: ['.444', '4444', '.444'], wide: ['.444', '4444', '4444', '.444'], shut: ['....', '333.'], happy: ['.44.', '4..4'], dizzy: ['4.4', '.4.', '4.4'], sleepy: ['....', '222.'] },
      S: { open: ['44', '44'], wide: ['44', '44', '44'], shut: ['..', '33'], happy: ['.4', '4.'], dizzy: ['4.', '.4'], sleepy: ['..', '22'] },
      X: { open: ['4'], wide: ['4'], shut: ['2'], happy: ['4'], dizzy: ['4'], sleepy: ['2'] },
    },
  };
  // Mouths, centred: closed (a small smile), talk1, talk2 (open wider), shout, o, frown, grin, flat.
  const MOUTHS = {
    L: { closed: ['0..0', '.00.'], talk1: ['.00.', '.00.'], talk2: ['.00.', '0110', '0110', '.00.'], shout: ['.00.', '0110', '0110', '0110', '.00.'], o: ['.0.', '0.0', '.0.'], frown: ['.00.', '0..0'], grin: ['000000', '044440', '.0000.'], flat: ['000'] },
    S: { closed: ['0'], talk1: ['0', '0'], talk2: ['.0.', '000', '.0.'], shout: ['.0.', '000', '000', '.0.'], o: ['0'], frown: ['.0.', '0.0'], grin: ['0.0', '.0.'], flat: ['000'] },
    X: { closed: ['0'], talk1: ['0'], talk2: ['00'], shout: ['00'], o: ['0'], frown: ['0'], grin: ['00'], flat: ['0'] },
  };

  // A grid of levels around the figure. -1 is empty; fig marks the figure itself (outlined).
  const grid = (x0, y0, w, h) => ({ x0, y0, w, h, lv: new Int8Array(w * h).fill(-1), fig: new Uint8Array(w * h) });
  const at = (G, gx, gy) => { const x = gx - G.x0, y = gy - G.y0; return x < 0 || y < 0 || x >= G.w || y >= G.h ? -1 : y * G.w + x; };
  const set = (G, gx, gy, l, fig = 0) => { const i = at(G, gx, gy); if (i >= 0) { G.lv[i] = l; if (fig) G.fig[i] = 1; } };
  const get = (G, gx, gy) => { const i = at(G, gx, gy); return i < 0 ? -1 : G.lv[i]; };
  // Stamps rows of '0'-'4' ('.' leaves the cell) with their top-left at (gx, gy), or mirrored with their top-right there.
  const stamp = (G, rows, gx, gy, mirror = false) => rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) if (row[i] !== '.') set(G, mirror ? gx - i : gx + i, gy + j, +row[i]);
  });
  // Dark cells all round the figure: anything empty next to a figure cell (not along the faded bottom).
  function outline(G, ok) {
    const out = [];
    for (let y = 0; y < G.h; y++) for (let x = 0; x < G.w; x++) {
      const i = y * G.w + x;
      if (G.lv[i] >= 0) continue;
      const n = (dx, dy) => { const xx = x + dx, yy = y + dy; return xx >= 0 && yy >= 0 && xx < G.w && yy < G.h && G.fig[yy * G.w + xx]; };
      if ((n(1, 0) || n(-1, 0) || n(0, 1) || n(0, -1)) && ok(G.y0 + y)) out.push(i);
    }
    for (const i of out) G.lv[i] = 0;
  }
  const flush = (k, G) => { for (let y = 0; y < G.h; y++) for (let x = 0; x < G.w; x++) { const l = G.lv[y * G.w + x]; if (l >= 0) k.put(G.x0 + x, G.y0 + y, l); } };
  const spring = (st, want, k, c) => {
    const s = (st.swing ??= { x: 0, v: 0 }), dt = Math.min(0.05, st.dt ?? 0.016);
    s.v += ((want - s.x) * k - s.v * c) * dt; s.x += s.v * dt;
    return s.x;
  };

  const person = (who) => ({
    // Talking: the real voice when it's playing, else a made-up level while it talks.
    level(st) {
      if (st.mode === 'talk' && st.voice != null) return clamp(st.voice * 1.4, 0, 1);
      if (st.mode === 'talk') return clamp(0.5 + 0.5 * Math.sin(st.t * 13) * Math.abs(Math.sin(st.t * 3.1 + 1)), 0, 1);
      return 0;
    },
    // The body: cx, cy (cells) the body point, rad its radius in cells. k: { put, L, th }.
    body(k, cx, cy, rad, st) { flush(k, this.draw(k, Math.round(cx), Math.round(cy), st, rad >= 9 ? 'L' : 'S')); },
    // Pointer form: a pixel arrow tip at the hotspot (hx, hy), the head beside it.
    cursor(k, cx, cy, hx, hy, st) {
      const G = this.draw(k, cx + 2, cy + 2, st, 'X');
      const ARROW = ['4', '44', '444', '4444', '44', '.4'];
      ARROW.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== '.') set(G, hx + i, hy + j, 4, 1); });
      outline(G, () => true);
      flush(k, G);
    },

    draw(k, cx, cy, st, size) {
      const a = ART[who][size], t = st.t, lvl = this.level(st), A = st.act;
      // Body motion: a shake when upset, a droop asleep (the hop on hype is the kit's: by already has it, and a second
      // hop of our own at another rate made it stutter). Talking moves only the mouth, so the head and the speech
      // bubble beside it hold still while it speaks.
      const shake = A === 'upset' && st.actA % 0.9 < 0.32 ? Math.round(Math.sin(t * 48)) : 0;
      const droop = st.sleepy > 0.5 ? 1 : 0;
      const x0 = cx - a.cx + shake, y0 = cy - a.cy + droop;
      const G = grid(x0 - 3, y0 - 4, a.w + 6, a.rows.length + 8);
      // Swinging hair: against the way it moves, a little sway at rest, a toss on hype.
      const swing = spring(st, clamp(-(st.vx ?? 0) / 260, -2.5, 2.5) + Math.sin(t * 1.6) * 0.35 + (A === 'hype' ? Math.sin(st.actA * 6.5) * 1.2 : 0), 30, 6);
      const [tTop, tEnd] = a.tail ?? [0, 1];
      const fadeAt = a.rows.length - a.fade;
      a.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) {
          const ch = row[i];
          if (ch === '.' || ch === ' ') continue;
          // The bottom rows dissolve, more each row, like a projection fading out.
          if (j >= fadeAt && (j - fadeAt + 1) / (a.fade + 1) > (size === 'L' ? k.th(x0 + i, y0 + j) : ((i + j) & 1 ? 0.3 : 0.65))) continue;
          let dx = 0;
          if (SWING.has(ch)) { const u = clamp((j - tTop) / (tEnd - tTop), 0, 1); dx = Math.round(swing * u * u); }
          set(G, x0 + i + dx, y0 + j, LV[ch], 1);
        }
      });
      const c = { G, a, x: x0 + a.cx, y: y0, st, t, size, lvl };
      this.face(c);
      this.extra(c);
      outline(G, (gy) => gy < y0 + fadeAt);
      return G;
    },

    face(c) {
      const { G, a, x, y, st, size, lvl } = c;
      const lx = Math.round(clamp(st.look[0], -1, 1) * (size === 'L' ? 1.2 : 0.6)), ly = Math.round(clamp(st.look[1], -1, 1) * (size === 'L' ? 0.8 : 0.4));
      // With no mouth, the eye talks: it opens wide on the loud parts of the voice.
      const talks = a.mouth == null && st.mode === 'talk' && lvl > 0.45;
      const state = st.dizzy > 0.5 ? 'dizzy' : st.sleepy > 0.5 ? 'sleepy' : st.happy > 0.5 ? 'happy' : st.open < 0.35 && !talks ? 'shut' : st.wide > 0.5 || talks ? 'wide' : 'open';
      // With no brows (the one-eyed head), the eye itself narrows when angry and dims when sad.
      const E = (state === 'open' && a.oneEye && EYES[who][size][st.brow]) || EYES[who][size][state];
      const ex = a.eye[0], ey = y + a.eye[1] + ly - (state === 'wide' ? 1 : 0);
      stamp(G, E, x + ex + lx, ey);
      stamp(G, E, x - ex + lx, ey, true);
      // Brows (where no hair covers them), from the agent's pose or the act.
      const brow = st.brow;
      if (size !== 'X' && !a.oneEye && (brow || who === 'hamza')) {
        const by = ey - (size === 'L' ? 2 : 1) - (brow === 'raised' ? 1 : 0), bw = size === 'L' ? 4 : 2;
        for (const s of [1, -1]) for (let i = 0; i < bw; i++) {
          const bx = x + s * (ex + i) + lx;
          const yy = by + ((brow === 'angry' || brow === 'determined') && i === 0 ? 1 : brow === 'sad' && i === bw - 1 ? 1 : 0);
          if (get(G, bx, yy) < 2) continue;
          set(G, bx, yy, who === 'hamza' ? 1 : 2 - (brow ? 1 : 0));
        }
      }
      // Blush: when happy (if enabled).
      if (a.blush && st.happy > 0.5) for (const s of [1, -1]) {
        const bx = x + s * a.blush[0] + lx, by = y + a.blush[1] + ly;
        if (size === 'L') { set(G, bx, by, 2); set(G, bx - s, by, 2); } else set(G, bx, by, 2);
      }
      // No mouth (the one-eyed head): nothing more to draw; its eye opens wide on the loud parts instead (see eyeState).
      if (a.mouth == null) return;
      // Mouth: from the voice while it talks, else the pose or act.
      let mouth = st.mouth;
      // Between words, the voice's feeling shows (a frown when it's sad, an o when surprised…).
      if (st.mode === 'talk') mouth = lvl > 0.62 ? 'talk2' : lvl > 0.22 ? 'talk1' : st.rest && MOUTHS[size][st.rest] ? st.rest : 'closed';
      if (!mouth || !MOUTHS[size][mouth]) mouth = st.happy > 0.5 ? 'grin' : 'closed';
      if (st.sleepy > 0.5) mouth = size === 'L' ? 'o' : 'flat';
      const M = a.mouths?.[mouth] ?? MOUTHS[size][mouth];
      stamp(G, M, x + lx - Math.floor((M[0].length - 1) / 2), y + a.mouth + Math.max(0, ly));
    },

    extra(c) {
      const { G, a, x, y, st, t, size } = c;
      for (const [j, i, str, both] of a.over ?? []) for (let n = 0; n < str.length; n++) {
        set(G, x - a.cx + i + n, y + j, +str[n]);
        if (both) set(G, x + a.cx - i - n, y + j, +str[n]);
      }
      // Optional earring / facial accent if configured.
      if (a.earring) { set(G, x + a.earring[0], y + a.earring[1], 4); }
      // Asleep: a small z rising beside the head.
      if (st.sleepy > 0.5 && size !== 'X') {
        const zx = x + (size === 'L' ? 12 : 7), zy = y + (size === 'L' ? 2 : 0) - (Math.floor(t * 1.5) % 2);
        stamp(G, size === 'L' ? ['444', '..4', '.4.', '4..', '444'] : ['44', '.4', '44'], zx, zy);
      }
    },
  });

  R.people = {
    crimson: person('crimson'),
    sentinel: person('sentinel'),
    spectre: person('spectre'),
    hamza: person('hamza'),
    nova: person('nova'),
    phantom: person('phantom'),
  };
})();
