import type { LessonContent, Recipe } from '../types';

// MODULE 8 — Baking & Pastry Basics (Core)
// Note: Di's pie-business recipes live separately and are never imported here.

export const M8: Record<string, LessonContent> = {
  '8.1': {
    why:
      'Cooking forgives and baking doesn\'t. A sauce can be adjusted as you go, but a cake can\'t be fixed once it is in the oven. Pastry chefs succeed because they understand what each ingredient does chemically, and they weigh everything. Learn the why here, and every recipe in this module (and every one you will ever read) becomes something you can troubleshoot instead of follow blindly.',
    concept: [
      'Flour gives structure. When wheat flour meets water and is worked, two proteins (glutenin and gliadin) form gluten, a stretchy network that traps gas. Bread flour (12–14% protein) makes strong, chewy gluten. All-purpose (10–12%) is in the middle. Cake and pastry flour (7–9%) is tender. More mixing means more gluten.',
      'Fat tenderizes. It coats flour proteins and "shortens" the gluten strands (hence "shortening"). Cold, solid fat in chunks makes flaky layers (pastry). Creamed fat holds air for a cake crumb. Melted fat makes dense, fudgy results.',
      'Sugar sweetens, and much more. It tenderizes (it competes for water, limiting gluten), keeps things moist (it attracts water), browns (caramelization and Maillard), and stabilizes whipped egg foams.',
      'Eggs bind, give structure (their proteins set in the heat), emulsify (yolk lecithin), and leaven (whipped whites trap air).',
      'Leaveners create gas. Yeast is a living organism that makes CO₂ and flavor over hours. Baking soda (an alkali) needs an acid (buttermilk, yogurt, brown sugar, cocoa) to react and works immediately. Baking powder contains both soda and acid; double-acting powder releases some gas when wet and more in the oven. Steam and air (in choux, puff pastry and sponge cakes) also leaven.',
      'Bake by weight. A cup of flour varies by up to 30% depending on how it is scooped (1.3). Baker\'s percentages express each ingredient as a percentage of the flour weight (flour = 100%). A bread at 70% hydration has 700 g of water per 1 kg of flour. This lets you scale and compare any recipe.'
    ],
    technique: [
      {
        heading: 'Calibrate your oven',
        steps: [
          'Put an inexpensive oven thermometer in the center of the oven and set it to 180 °C / 350 °F.',
          'After 20–25 min, read the thermometer. Ovens are often off by 10–20 °C. Write the offset on tape on the oven door.'
        ]
      },
      {
        heading: 'One-dough experiment (the drill)',
        steps: [
          'Make a basic chocolate chip cookie dough by weight. Divide it into three and change one variable in each: (A) as written, with creamed butter; (B) with melted butter; (C) rested in the fridge 24 h.',
          'Bake all three on the same pan at the same temperature.',
          'Compare the spread, chew, color and flavor. Write down which ingredient and which process caused each difference.'
        ]
      },
      {
        heading: 'Convert a recipe to baker\'s percentages',
        steps: [
          'Take any bread recipe in grams. Divide each ingredient weight by the flour weight and multiply by 100.',
          'A typical lean bread: flour 100%, water 65–75%, salt 2%, instant yeast about 1%.'
        ]
      }
    ],
    proTips: [
      'Mise en place matters even more in baking. Weigh every ingredient into separate containers before mixing.',
      'Room-temperature eggs and butter (about 18–20 °C) cream and emulsify properly. Cold butter won\'t hold air.',
      'Check baking soda and powder for freshness: soda fizzes in vinegar, and powder fizzes in hot water. If not, replace them.',
      'Rotate pans halfway through baking. Every oven has hot spots.'
    ],
    commonMistakes: [
      { mistake: 'Tough cakes and muffins.', fix: 'Overmixed after adding flour, which developed gluten. Mix just until combined.' },
      { mistake: 'Inconsistent results.', fix: 'Measuring by volume. Weigh everything in grams.' },
      { mistake: 'Flat or soapy-tasting bakes.', fix: 'Old or wrong leavener, or too much soda. Check freshness, and don\'t swap soda and powder one-for-one.' },
      { mistake: 'Burnt bottoms or pale tops.', fix: 'The oven runs hot, or the rack is in the wrong place. Calibrate it and bake on the center rack.' }
    ],
    drill: 'Calibrate your oven. Run the three-way cookie experiment. Convert one bread recipe into baker\'s percentages.',
    skillCheck: {
      standard: 'You can explain, without notes, what flour, fat, sugar, eggs and each leavener do, predict the result of the three cookie variations before baking them, and express a bread recipe in baker\'s percentages.',
      pass: 'All five ingredients explained, the predictions right, the percentages correct.',
      fail: 'Any ingredient\'s role unclear, or the percentages wrong.'
    },
    checklist: ['Oven calibrated and offset noted', 'Weighed every ingredient', 'Cookie test: creamed, melted, rested', 'Wrote cause and effect', 'Converted a recipe to baker\'s percentages', 'Tested leaveners for freshness'],
    relatedLessonIds: ['1.3', '8.2', '8.3', '8.4'],
    recipeIds: ['r-cookie-experiment'],
    demo: 'The one-dough cookie experiment.'
  },

  '8.2': {
    why:
      'Lamination (folding butter into dough to create hundreds of alternating layers) is the craft behind croissants, puff pastry and the shatteringly crisp tops of a vol-au-vent. It is a precise, cold, patient technique, and the purest test of temperature control in baking. Master rough puff here and you have a professional pastry for tarts, pie tops and hors d\'oeuvres.',
    concept: [
      'Laminated dough alternates thin layers of dough and butter. In the oven, water in the butter and dough turns to steam and pushes the layers apart, while the melting butter fries them crisp. That is the flake.',
      'There are three components: the dough (détrempe: flour, water, salt, a little butter), the butter block (beurrage), and the folds (tours). A single (letter) fold triples the layers, and a double (book) fold quadruples them.',
      'Classic puff pastry gets six single folds, giving 729 butter layers (3⁶). Rough (blitz) puff mixes large chunks of cold butter straight into the dough, then folds 4–6 times. It is 80% of the result in a fraction of the time, and that is what this lesson teaches.',
      'Temperature is everything. Butter and dough must be the same consistency: cold but pliable (butter about 13–16 °C). If the butter is too warm it smears into the dough and there are no layers. If it is too cold it shatters into pieces. Chill 20–30 min between folds whenever the butter softens.',
      'Croissants are a yeasted laminated dough. Same idea, plus proofing. Make them once you have nailed rough puff.'
    ],
    technique: [
      {
        heading: 'Rough puff pastry',
        steps: [
          'Mix 250 g plain flour and 5 g salt in a bowl. Add 250 g very cold butter in 2 cm cubes and toss to coat. Do not rub it in. You want large chunks.',
          'Add 125–140 ml of ice water and mix with a knife or bench scraper just until it holds together as a shaggy dough with visible butter streaks.',
          'Shape into a rectangle, wrap and chill 20 min.',
          'On a floured counter, roll into a rectangle about 20 × 50 cm, keeping the edges straight. Fold the bottom third up and the top third down (a letter fold). Turn it 90°.',
          'Roll out again and repeat the fold. That is 2 folds. Wrap and chill 20–30 min.',
          'Repeat for 2 more pairs of folds (6 in total), chilling between each pair. Cue: the dough is smooth, with even, marbled butter streaks and no butter breaking through.',
          'Chill at least 1 h before using. To bake, roll to 3–4 mm, cut cleanly with a sharp knife (don\'t drag it, or you seal the layers), chill again, egg-wash only the top, and bake at 200–220 °C until deep golden and risen, 15–25 min.'
        ]
      }
    ],
    proTips: [
      'Brush off excess flour before every fold, or the layers won\'t bond.',
      'Press a finger into the corner to count your folds: one dent per fold done. That is the pastry chef\'s memory trick.',
      'Cut straight down with a sharp knife or cutter. Sawing or twisting seals the edges, and they won\'t rise.',
      'Keep egg wash off the cut edges for the same reason.',
      'Bake until deep golden. Pale puff pastry is raw and doughy inside.'
    ],
    commonMistakes: [
      { mistake: 'Butter breaking through the dough.', fix: 'The butter was too cold and brittle, or the dough too thin. Let it temper a few minutes, and patch with flour.' },
      { mistake: 'Greasy, flat pastry with no layers.', fix: 'The butter got warm and smeared. Chill between folds, and work fast in a cool kitchen.' },
      { mistake: 'Uneven rise.', fix: 'Uneven rolling or sealed edges. Roll evenly and cut cleanly.' },
      { mistake: 'Shrinks in the oven.', fix: 'The gluten was not rested. Chill the shaped pieces 30 min before baking.' }
    ],
    drill: 'Make one batch of rough puff. Bake half as palmiers (sugar instead of flour on the last two folds) and half as simple squares. Cut one baked square in half and count the layers.',
    skillCheck: {
      standard: 'Your rough puff rises at least 4× its rolled thickness, with distinct, flaky layers visible in cross-section. It is deep golden and crisp all the way through, and not greasy.',
      pass: 'At least 4× rise, clear layers, crisp.',
      fail: 'Flat, greasy, doughy in the center, or no visible layers.'
    },
    checklist: ['Cold butter in large chunks', 'Shaggy dough with streaks', 'Six letter folds', 'Chilled between pairs', 'Rolled evenly, cut cleanly', 'Egg wash on top only', 'Deep golden bake', 'Counted the layers'],
    relatedLessonIds: ['8.1', '8.4', '11.2'],
    recipeIds: ['r-rough-puff']
  },

  '8.3': {
    why:
      'Bread is the oldest craft in the kitchen. A crackling, open-crumbed loaf from your own oven is one of the deepest satisfactions in cooking. It teaches patience and reading a living dough by feel (yeast works on its own schedule, not yours), and how steam creates crust. Your stand mixer does the kneading. Your job is learning when the dough is ready.',
    concept: [
      'Four ingredients: flour (bread flour for strength), water (65–75% hydration), salt (2%) and yeast (instant, about 1%). Time adds the flavor.',
      'The stages: mix and knead (develop gluten), bulk fermentation (yeast makes gas and flavor, and the dough rises), shape (build surface tension), final proof (the last rise), score (control where it bursts), bake (with steam first, then dry heat).',
      'The windowpane test: stretch a small piece of kneaded dough thin. If it stretches translucent without tearing, the gluten is developed.',
      'The poke test for proof: flour a finger and press 1 cm into the dough. If it springs back immediately, it is underproofed. If it springs back slowly and leaves a slight dent, it is ready. If it doesn\'t spring back, it is overproofed.',
      'Steam keeps the crust soft for the first 15–20 minutes, so the loaf can expand fully (oven spring). Then the dry heat sets a thin, crackling, deeply browned crust. A lidded Dutch oven traps the loaf\'s own steam, and is the home baker\'s best tool.',
      'Done means an internal temperature of 96–99 °C (205–210 °F), a deep brown crust and a hollow sound when tapped underneath. Cool it at least 1 hour, because the crumb is still setting.'
    ],
    technique: [
      {
        heading: 'A simple Dutch-oven loaf',
        steps: [
          'In the stand mixer bowl, combine 500 g bread flour, 350 g lukewarm water (70%), 10 g salt and 5 g instant yeast.',
          'Knead with the dough hook on speed 2 for 6–8 min, until smooth and elastic and it passes the windowpane test. The dough will be slightly tacky.',
          'Bulk ferment: put it in a lightly oiled container, covered, at warm room temperature (about 24 °C) for 1.5–2 h, until doubled, domed and jiggly. Do one set of stretch-and-folds at 45 min: lift each side and fold it over.',
          'Shape: turn the dough onto a lightly floured counter. Fold the edges into the center, flip it seam-down, and drag it toward you with cupped hands to tighten the surface into a taut ball (boule).',
          'Final proof: put it seam-up in a floured bowl lined with a towel. Cover and proof 45–60 min, until the poke test shows a slow spring-back.',
          'Meanwhile, heat a lidded Dutch oven inside the oven at 250 °C / 480 °F for 45 min.',
          'Tip the loaf onto parchment, seam-down. Score a 1 cm deep slash with a razor or sharp knife at a shallow angle. Lower it into the pot by the parchment.',
          'Bake 20 min with the lid on, then 20–25 min with the lid off at 230 °C, until deep brown and 96 °C or more inside. Cool on a rack for 1 hour.'
        ]
      }
    ],
    proTips: [
      'Water temperature controls the schedule. Aim for a dough temperature of 24–26 °C after mixing. Cooler water slows things down for more flavor.',
      'For deeper flavor, refrigerate the shaped loaf overnight (8–16 h) and bake it straight from the fridge (cold retard). It also scores more cleanly.',
      'No Dutch oven? Bake on a preheated sheet pan and throw a cup of ice into a hot tray on the oven floor for steam.',
      'Bake it darker than you think. Color is flavor, and pale bread tastes flat.'
    ],
    commonMistakes: [
      { mistake: 'Dense, tight crumb.', fix: 'Under-kneaded or underproofed. Pass the windowpane test, and use the poke test, not the clock.' },
      { mistake: 'Flat loaf that spreads.', fix: 'Overproofed, or weak shaping. Proof less, and build surface tension when shaping.' },
      { mistake: 'Pale, soft crust.', fix: 'No steam then no dry heat, or under-baked. Lid on then off, and bake to deep brown.' },
      { mistake: 'Gummy interior.', fix: 'Cut too soon, or under-baked. Bake to 96 °C or more, and cool for an hour.' }
    ],
    drill: 'Bake the loaf, logging dough temperature, bulk time, proof time (with the poke-test result) and internal temperature at the end. Bake a second loaf with an overnight cold retard and compare the flavor.',
    skillCheck: {
      standard: 'Your loaf has a good oven spring with an opened score (an "ear"), a deep brown, crackling crust, a moist, open and even crumb, and an internal temperature of at least 96 °C. It was cooled before slicing.',
      pass: 'Risen, scored, deep crust, open crumb.',
      fail: 'Dense, flat, pale, or gummy.'
    },
    checklist: ['Weighed ingredients (70% hydration)', 'Windowpane test passed', 'Bulk ferment to doubled', 'Shaped a taut boule', 'Poke test for proof', 'Preheated Dutch oven', 'Scored', 'Baked lid on, then off', 'Cooled 1 hour'],
    relatedLessonIds: ['8.1', '7.2', '13.1'],
    recipeIds: ['r-dutch-oven-loaf']
  },

  '8.4': {
    why:
      'Custards and tarts are the backbone of the French pastry case (crème anglaise, crème brûlée, tarte au citron, flan pâtissier), and the classic end to a bistro meal. A custard tart teaches two opposite skills: a crisp, short pastry shell (cold fat, little mixing) and a silky, just-set filling (gentle heat, precise doneness). Cakes share the same science of eggs and structure.',
    concept: [
      'A custard is eggs and dairy, thickened by egg proteins setting with heat. Stirred custards (crème anglaise) are cooked on the stove to about 82 °C, where they coat a spoon (nappé, like 2.3). Baked custards (crème brûlée, custard tart) set in a low oven, often in a water bath.',
      'Overheat a custard and the proteins tighten and squeeze out water: a grainy anglaise, or a weeping, bubbly, cracked baked custard. Bake low (130–160 °C) and pull it when the center still wobbles like set jelly.',
      'Shortcrust pastry: pâte brisée is unsweetened, and pâte sucrée is sweet and cookie-like. Cold butter, minimal water and minimal mixing keep gluten low, so it is tender and short (crumbly-crisp), not tough.',
      'Blind baking: a custard tart needs a fully pre-baked, sealed shell, or the wet filling makes a soggy bottom. Line the shell with parchment and weights, bake, remove them, bake until golden, then brush with egg wash and bake 2 minutes to seal it.',
      'Cakes in brief: the creaming method (beating butter and sugar to hold air) gives a butter cake; the foaming method (whipped eggs) gives a génoise or sponge; the reverse-creaming method (fat into flour first) gives a fine, tender crumb.',
      'Di\'s pie-business recipes are kept separate. This lesson teaches the technique, using a classic French and English custard tart.'
    ],
    technique: [
      {
        heading: 'Pâte sucrée shell',
        steps: [
          'Beat 100 g soft butter with 70 g icing sugar and a pinch of salt until just smooth. Beat in 1 egg.',
          'Add 200 g plain flour and mix only until it comes together. Flatten it into a disk, wrap and chill 1 h.',
          'Roll between parchment to 3 mm. Line a 23 cm tart tin, pressing into the corners without stretching. Prick the base and chill 30 min.',
          'Line with parchment and fill with baking beans. Bake at 180 °C / 350 °F for 15 min. Remove the beans and bake 8–10 min more, until golden all over.',
          'Brush the hot shell with beaten egg and bake 2 min to seal. Lower the oven to 140 °C / 285 °F.'
        ]
      },
      {
        heading: 'Custard filling',
        steps: [
          'Heat 500 ml of single (light) cream, or half cream and half milk, with a split vanilla pod until steaming.',
          'Whisk 6 yolks with 75 g sugar. Slowly pour the hot cream onto the yolks, whisking (tempering). Strain the custard into a jug and skim off the foam.',
          'Set the shell on the oven rack, then pour the custard in to the brim. Grate nutmeg over the top.',
          'Bake at 140 °C for 30–40 min. Cue: the edges are set and the center wobbles like jelly when nudged (about 78–80 °C inside). It must not bubble, puff or crack.',
          'Cool to room temperature on a rack, at least 2 h, before slicing with a hot, wiped knife.'
        ]
      }
    ],
    proTips: [
      'Fill the tart on the oven rack. Carrying a brimming custard tart across the kitchen never ends well.',
      'Always strain a custard. It removes chalazae (the white cords in eggs) and any cooked bits, for a silky texture.',
      'Pull a baked custard early. It sets further as it cools, the same carryover as meat.',
      'Keep a "patch" of raw pastry to repair cracks in the blind-baked shell before sealing.'
    ],
    commonMistakes: [
      { mistake: 'Soggy bottom.', fix: 'The shell was under-baked or unsealed. Blind-bake it to golden and seal it with egg.' },
      { mistake: 'Cracked, bubbly, weeping custard.', fix: 'The oven was too hot or it was overbaked. Bake at 140 °C and pull it at a jelly wobble.' },
      { mistake: 'Shrunken, tough shell.', fix: 'The pastry was overworked or stretched, or not chilled. Mix minimally, don\'t stretch it, and chill before baking.' },
      { mistake: 'Grainy anglaise.', fix: 'It went past 85 °C. Use a thermometer, and strain it at once into a cold bowl.' }
    ],
    drill: 'Make the custard tart. Separately, make 250 ml of crème anglaise on the stove to 82 °C with a thermometer, as practice for stirred custard.',
    skillCheck: {
      standard: 'Your shell is crisp, golden and short, with no soggy base. The custard is smooth and silky, set with a gentle wobble, with no cracks, bubbles or weeping. It cuts cleanly once cooled.',
      pass: 'Crisp shell, silky set custard, clean slice.',
      fail: 'Soggy base, cracked or weeping custard, or a tough or shrunken shell.'
    },
    checklist: ['Pâte sucrée mixed minimally', 'Chilled and lined without stretching', 'Blind-baked to golden', 'Sealed with egg', 'Tempered and strained custard', 'Baked at 140 °C to a wobble', 'Cooled 2 h', 'Crème anglaise to 82 °C'],
    relatedLessonIds: ['8.1', '8.2', '2.3', '6.5'],
    recipeIds: ['r-custard-tart', 'r-creme-brulee', 'r-pots-de-creme']
  }
};

export const M8_RECIPES: Recipe[] = [
  {
    id: 'r-creme-brulee',
    name: 'Vanilla crème brûlée',
    cuisine: 'French',
    techniques: ['custard', 'bake', 'make-ahead'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'medium',
    timeMinutes: 75,
    yield: '6 ramekins',
    protein: 'egg',
    ingredients: [
      'Heavy cream, 500 ml; 1 vanilla pod, split',
      'Egg yolks, 6; caster sugar, 70 g; a pinch of salt',
      'Demerara or caster sugar, about 6 tsp, for the tops',
      'Six 120 ml ramekins; a roasting pan; a kettle of hot water'
    ],
    steps: [
      'Heat the oven to 140 °C / 285 °F. Warm the cream with the vanilla until steaming, then steep 10 min.',
      'Whisk the yolks, sugar and salt. Pour in the warm cream slowly, whisking (tempering). Strain and skim the foam.',
      'Divide among the ramekins in the roasting pan. Pour hot water into the pan halfway up the ramekins.',
      'Bake 30–40 min. Cue: the edges are set and the center wobbles like jelly when nudged (about 80 °C inside).',
      'Cool, then chill at least 4 h or overnight.',
      'To serve, blot any moisture from the tops and sprinkle a thin, even layer of sugar. Caramelize with a blowtorch (or under a very hot broiler, watching closely) until deep amber and glassy. Rest 2 min so it sets hard.'
    ],
    provesSkillIds: ['custard']
  },
  {
    id: 'r-pots-de-creme',
    name: 'Chocolate pots de crème',
    cuisine: 'French',
    techniques: ['custard', 'make-ahead'],
    season: ['autumn', 'winter', 'spring'],
    difficulty: 'easy',
    timeMinutes: 40,
    yield: '6 small pots',
    protein: 'egg',
    ingredients: [
      'Dark chocolate (60–70%), finely chopped, 150 g',
      'Whole milk, 250 ml; heavy cream, 250 ml',
      'Egg yolks, 5; sugar, 50 g; a pinch of flaky salt',
      'Lightly whipped cream and cocoa nibs, to serve'
    ],
    steps: [
      'Heat the milk and cream until steaming. Whisk the yolks and sugar, temper them with the hot dairy, and return to the pan.',
      'Stir over low heat to 82 °C, until the custard coats a spoon (nappé, a crème anglaise, 8.4).',
      'Pour it straight over the chocolate and leave 1 min, then stir from the center out until smooth and glossy. Strain.',
      'Pour into small pots or glasses, cover and chill at least 4 h, until set and spoonable.',
      'Serve cold with a spoon of whipped cream, a few cocoa nibs and a pinch of flaky salt.'
    ],
    provesSkillIds: ['custard']
  },
  {
    id: 'r-cookie-experiment',
    name: 'Chocolate chip cookies by weight: the one-dough experiment',
    cuisine: 'American',
    techniques: ['baking theory', 'creaming'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'easy',
    timeMinutes: 60,
    yield: '~24 cookies (three batches of 8)',
    ingredients: [
      'Butter, 170 g (split: 115 g soft for batches A and C, 55 g melted for batch B)',
      'Brown sugar, 150 g; white sugar, 100 g',
      'Eggs, 2 large; vanilla, 1 tsp',
      'Plain flour, 280 g; baking soda, 4 g; salt, 4 g',
      'Chocolate chips or chopped chocolate, 250 g'
    ],
    steps: [
      'Weigh everything. Whisk the flour, soda and salt.',
      'Batch A (creamed): beat a third of the sugars with soft butter until pale and fluffy, 3 min. Add a third of the egg and vanilla, a third of the flour mix, and a third of the chocolate.',
      'Batch B (melted): stir a third of the sugars into the melted butter, then the egg, flour and chocolate the same way.',
      'Batch C: make it like A, then refrigerate it 24 h.',
      'Bake A and B now (C tomorrow) at 180 °C, 40 g balls, 10–12 min, until the edges are golden and the centers look slightly underdone.',
      'Compare the spread, chew, color and flavor, and write down which ingredient or process caused each difference (8.1).'
    ],
    provesSkillIds: ['baking-theory']
  },
  {
    id: 'r-rough-puff',
    name: 'Rough puff pastry (and palmiers)',
    cuisine: 'French',
    techniques: ['lamination', 'baking'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'hard',
    timeMinutes: 180,
    yield: '~600 g pastry',
    ingredients: ['Plain flour, 250 g', 'Salt, 5 g', 'Very cold butter, 2 cm cubes, 250 g', 'Ice water, 125–140 ml', 'For palmiers: granulated sugar, ~80 g'],
    steps: [
      'Toss the flour, salt and butter cubes. Add the ice water and mix to a shaggy dough with butter streaks.',
      'Chill 20 min as a rectangle.',
      'Roll to about 20 × 50 cm, letter-fold, turn 90°, and repeat. Chill 20–30 min.',
      'Do two more pairs of folds, chilling between them (6 in total).',
      'Chill 1 h. For palmiers, roll out on sugar instead of flour, roll both long edges to meet in the center, slice 1 cm thick, chill, and bake at 200 °C for 12–15 min, flipping halfway.',
      'For squares, roll to 3–4 mm, cut cleanly, egg-wash the tops only, and bake at 210 °C until deep golden.'
    ],
    provesSkillIds: ['lamination']
  },
  {
    id: 'r-dutch-oven-loaf',
    name: 'Simple Dutch-oven country loaf',
    cuisine: 'French',
    techniques: ['yeast bread', 'knead', 'proof', 'score'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'medium',
    timeMinutes: 240,
    yield: '1 loaf (~850 g)',
    ingredients: ['Bread flour, 500 g', 'Lukewarm water, 350 g (70%)', 'Salt, 10 g (2%)', 'Instant yeast, 5 g (1%)'],
    steps: [
      'Knead everything with the dough hook on speed 2 for 6–8 min, to the windowpane stage.',
      'Bulk ferment 1.5–2 h at about 24 °C, with one stretch-and-fold at 45 min.',
      'Shape a taut boule and proof seam-up in a floured, towel-lined bowl for 45–60 min (poke test).',
      'Preheat the Dutch oven at 250 °C for 45 min.',
      'Score and bake 20 min with the lid on, then 20–25 min with the lid off at 230 °C, to 96 °C or more inside.',
      'Cool on a rack 1 hour before slicing.'
    ],
    provesSkillIds: ['yeast-bread']
  },
  {
    id: 'r-custard-tart',
    name: 'Vanilla and nutmeg custard tart',
    cuisine: 'French',
    techniques: ['custard', 'blind bake', 'pastry'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'hard',
    timeMinutes: 240,
    yield: '1 × 23 cm tart (8 slices)',
    protein: 'egg',
    ingredients: [
      'Pâte sucrée: soft butter 100 g, icing sugar 70 g, salt, 1 egg, plain flour 200 g',
      'Egg, 1, beaten, to seal',
      'Custard: single cream 500 ml (or half cream, half milk), 1 vanilla pod, 6 egg yolks, caster sugar 75 g',
      'Whole nutmeg'
    ],
    steps: [
      'Make the pâte sucrée, chill 1 h, roll to 3 mm, line the tin, and chill 30 min.',
      'Blind-bake at 180 °C, 15 min with beans and 8–10 min without, then seal with egg for 2 min. Lower the oven to 140 °C.',
      'Heat the cream with the vanilla. Temper it into the yolks and sugar, strain, and skim.',
      'Fill the shell on the oven rack and grate nutmeg over it.',
      'Bake at 140 °C for 30–40 min, until it wobbles like jelly in the center.',
      'Cool at least 2 h, then slice with a hot knife.'
    ],
    provesSkillIds: ['custard']
  }
];
