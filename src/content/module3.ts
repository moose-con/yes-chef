import type { LessonContent, Recipe } from '../types';

// MODULE 3 — Dry Heat: Roast, Bake, Grill (Core)

export const M3: Record<string, LessonContent> = {
  '3.1': {
    why:
      'Browned food tastes better. A seared steak, golden roast potatoes, a toasted crust and caramelized onions all owe their deep, savory flavor to browning. Pros brown on purpose: they set up the dry surface, the right heat and the right space so it happens every time. Most "bland" home cooking is really under-browned cooking.',
    concept: [
      'The Maillard reaction is a chemical reaction between amino acids and sugars on the surface of food. It creates hundreds of new flavor and aroma compounds: roasted, meaty, nutty and toasty. It becomes fast at about 140–165 °C (285–330 °F).',
      'Caramelization is different. It is sugar alone breaking down with heat, giving sweet, nutty and slightly bitter notes. Onions, carrots and pastry crusts get both reactions.',
      'Water is the enemy of browning. Water cannot go above 100 °C, so a wet surface stays too cool to brown until all the water has evaporated. That is why you pat food dry, salt meat ahead and leave it uncovered in the fridge, and never crowd the pan.',
      'Crowding traps steam. Too much food in a pan drops its temperature and releases water faster than it can evaporate, so the food steams grey instead of browning.',
      'Alkalinity speeds browning. A pinch of baking soda helps onions caramelize faster, and pretzels are dipped in an alkaline bath for their deep crust. Fat speeds it too, because it transfers heat evenly into every crevice.',
      'There is a line between browned and burnt. Past deep brown, the flavor turns bitter and acrid. Learn to stop at mahogany, not black.'
    ],
    technique: [
      {
        heading: 'Set up for browning',
        steps: [
          'Dry the surface: pat with paper towels. For proteins, dry-brine uncovered on a rack in the fridge for a few hours or overnight.',
          'Preheat properly. A pan should be hot enough that a drop of water skitters and evaporates in a second or two. An oven should be fully at temperature, so check it with an oven thermometer.',
          'Use the right fat and amount: a thin film in a pan, or just enough to coat vegetables.',
          'Give the food space, with at least a finger\'s width between pieces. Cook in batches rather than crowd.',
          'Leave it alone. Food sticks at first and releases once a crust forms. Moving it early tears the surface. Cue: it lets go of the pan on its own when you nudge it.'
        ]
      },
      {
        heading: 'The crowding test (the drill)',
        steps: [
          'Slice 500 g of mushrooms. Heat two identical pans with 1 tbsp of oil each.',
          'Put 100 g in pan A in one spaced layer, and 400 g piled into pan B.',
          'Cook both over medium-high heat without stirring for 3 min, then toss and cook 3 min more.',
          'Compare: A is deep golden and nutty, while B is grey, wet and rubbery, sitting in liquid.'
        ]
      }
    ],
    proTips: [
      'Listen to the pan. A steady, crackling sizzle means browning, and a quiet hiss means steaming.',
      'Salt meat either 45 min or more ahead, or right before it goes in the pan. In between, the salt has pulled moisture to the surface that has not been reabsorbed yet.',
      'Sugar browns fast. A honey or soy glaze goes on in the last minutes, or it burns.',
      'A pinch of baking soda (1/8 tsp per 500 g) makes deeply caramelized onions in about 20 min instead of 45. Use it sparingly, or they turn mushy and taste soapy.'
    ],
    commonMistakes: [
      { mistake: 'Grey, steamed meat or vegetables.', fix: 'The surface was wet, or the pan was crowded or not hot enough. Dry it, give it space, and preheat.' },
      { mistake: 'Food stuck and tore.', fix: 'It was moved too soon. Wait until it releases on its own.' },
      { mistake: 'Bitter, burnt crust.', fix: 'The heat was too high for too long, or a sugary glaze went on too early. Stop at mahogany, and glaze late.' }
    ],
    drill: 'Run the mushroom crowding test. Then sear two pieces of chicken: one patted bone-dry, one straight from the package. Photograph and taste all four results.',
    skillCheck: {
      standard: 'Your spaced mushrooms and dried chicken are evenly deep golden brown with no grey patches and no black char. You can explain why the crowded pan steamed.',
      pass: 'An even, deep golden crust on both, and a correct explanation.',
      fail: 'Patchy, grey or burnt results.'
    },
    checklist: ['Crowding test done', 'Dry vs wet sear compared', 'Pan preheated (water-skitter test)', 'Food left alone until it released', 'Explained Maillard vs caramelization'],
    relatedLessonIds: ['3.2', '3.3', '5.1', '2.1'],
    recipeIds: ['r-browned-mushrooms'],
    demo: 'The crowding test: browned mushrooms.'
  },

  '3.2': {
    why:
      'A perfectly roasted chicken is the dish many chefs use to judge a cook: crisp skin, juicy breast and cooked-through thighs, all at once. Roasting teaches the most important pro tool, the thermometer. It also teaches the two strategies, hot-and-fast and low-and-slow, and carryover cooking, which is when food keeps cooking after it leaves the heat.',
    concept: [
      'Hot-and-fast (200–230 °C / 400–450 °F) suits small or lean roasts: chicken, rack of lamb, pork tenderloin, beef tenderloin. The outside browns before the inside overcooks.',
      'Low-and-slow (110–150 °C / 225–300 °F) suits large roasts: prime rib, leg of lamb, pork shoulder. The meat cooks evenly edge to edge. Finish with a blast of high heat (the reverse sear) to brown the outside.',
      'Cook to temperature, not time. Pull meat 3–6 °C below your target, because carryover keeps cooking it as it rests. Small roasts rise about 3 °C, and big ones up to 6–8 °C.',
      'Targets after resting: beef and lamb 52 °C rare, 55–57 °C medium-rare, 60–63 °C medium. Pork loin 63 °C (USDA-safe, rosy and juicy). Chicken breast 68–70 °C pulled, resting to about 72–74 °C. Chicken thigh 80–85 °C, where the connective tissue softens.',
      'Dry-brining means salting about 1% of the meat\'s weight, uncovered on a rack in the fridge for 12–48 hours. The salt seasons the meat deeply, helps it hold moisture, and dries the skin for crispness.',
      'Resting lets juices redistribute and carryover finish. Rest chicken 10–15 min and big roasts 20–30 min, uncovered on a rack so the crust stays crisp.'
    ],
    technique: [
      {
        heading: 'Roast chicken (hot-and-fast)',
        steps: [
          'A day ahead, pat a 1.6–1.8 kg chicken dry. Salt it all over and inside (about 1%, roughly 16 g of kosher salt). Refrigerate uncovered on a rack.',
          'Take it out 45 min before cooking. Heat the oven to 220 °C / 425 °F with a rack in the lower-middle position.',
          'Truss it, or at least tie the legs, so the thighs and breast cook at a similar pace. Tuck the wing tips. Rub with a little oil.',
          'Roast in a heavy skillet or on a rack in a roasting pan, breast up, for about 50–70 min. Cue: deep golden, crackling skin, and juices sizzling in the pan.',
          'Probe the thickest part of the breast (pull at 68–70 °C) and the thigh near the bone (aim for 80 °C or more). If the breast is ahead, shield it with foil.',
          'Rest 15 min on a board. Carve: legs off, thighs separated from the drumsticks, breasts off the bone and sliced across.'
        ]
      },
      {
        heading: 'Pan jus',
        steps: [
          'Pour off most of the fat from the roasting pan. Set it over medium heat.',
          'Add a sliced shallot for 1 min, then deglaze with 150 ml of white wine or stock, scraping up the fond.',
          'Reduce by half, add the resting juices, season, and strain.'
        ]
      }
    ],
    proTips: [
      'Spatchcock the chicken (cut out the backbone and press it flat) for faster, more even roasting: about 40–45 min at 230 °C.',
      'Leave a probe thermometer in the roast with an alarm set 4 °C below your target, so you never overshoot.',
      'Start roasts from fridge-cold for low-and-slow. The surface stays dry and browns better.',
      'Rest the roast on a rack, not on a board where it sits in its juices. A soggy bottom crust is a home-cook tell.'
    ],
    commonMistakes: [
      { mistake: 'Dry breast and undercooked thighs.', fix: 'Truss or spatchcock, roast breast-up in the lower oven, and probe both parts.' },
      { mistake: 'Pale, flabby skin.', fix: 'Dry-brine uncovered overnight, use high heat, and don\'t baste with liquid.' },
      { mistake: 'Overcooked after resting.', fix: 'You forgot carryover. Pull 3–6 °C early.' },
      { mistake: 'Carving straight away, and the board floods.', fix: 'Rest 10–15 min first.' }
    ],
    drill: 'Roast one dry-brined chicken, probing and logging the breast and thigh temperatures every 10 min from the 40-minute mark. Note the carryover after resting. Make a pan jus.',
    skillCheck: {
      standard:
        'The breast rested to 72–74 °C and is juicy, the thighs reached at least 80 °C and pull easily from the bone, the skin is evenly golden and crisp, and carryover was predicted within 2 °C.',
      pass: 'Juicy breast, done thighs, crisp skin, and carryover predicted.',
      fail: 'Dry breast, pink thigh joint, flabby skin, or overshot by more than 3 °C.'
    },
    checklist: ['Dry-brined overnight', 'Trussed or spatchcocked', 'Oven checked with a thermometer', 'Probed breast and thigh', 'Pulled early for carryover', 'Rested 15 min on a rack', 'Made pan jus', 'Carved cleanly'],
    relatedLessonIds: ['3.1', '3.4', '1.7', '5.2'],
    recipeIds: ['r-roast-chicken']
  },

  '3.3': {
    why:
      'Roasted vegetables can be the best thing on the plate or a soggy afterthought. The difference is entirely technique: heat, space, cut and fat. Pros treat vegetables with the same care as the protein, and Module 9 is built on that idea.',
    concept: [
      'Vegetables are mostly water. To roast instead of steam, they need high heat (220–230 °C / 425–450 °F), space on the pan, and as dry a surface as possible.',
      'Cut for even cooking. Pieces of the same size cook at the same rate. Cut dense vegetables (potatoes, carrots, beets) smaller than softer ones (zucchini, peppers), or roast them on separate pans and add them at different times.',
      'Flat cut surfaces placed face-down on a preheated pan get the most browning, because the contact is direct.',
      'Use just enough fat to coat thinly, about 1 tbsp of oil per 450 g. Too much fat fries them and makes them greasy. Neutral oils, or refined or regular olive oil, handle 230 °C well.',
      'Finish them. Roasting concentrates sweetness, so finish with acid (vinegar or lemon), fresh herbs or a salty-crunchy element to balance it (see 10.1).'
    ],
    technique: [
      {
        heading: 'Roasted root vegetables',
        steps: [
          'Put an empty rimmed sheet pan in the oven while it heats to 220 °C / 425 °F.',
          'Cut 1 kg of mixed roots (carrots, parsnips, potatoes, beets, red onion) into 2–3 cm pieces with at least one flat side.',
          'Dry them well. Toss in a bowl with 2 tbsp of oil, 1 tsp of kosher salt and pepper.',
          'Carefully spread them on the hot pan, cut side down, spaced so no pieces touch. Use two pans if needed. They should sizzle when they land.',
          'Roast 20 min without touching. Then flip, rotate the pan, and roast another 10–20 min. Cue: deep golden edges and a knife slides through with no resistance.',
          'Toss with 1 tsp of sherry vinegar, picked thyme and flaky salt. Serve hot.'
        ]
      }
    ],
    proTips: [
      'Roast beets separately, or they stain everything pink.',
      'Parboil potatoes 8 min in salted water, drain, and shake them in the pot to rough up the edges before roasting. You get a craggy, glass-crisp crust.',
      'Use convection (the fan) if you have it. It speeds browning, so drop the temperature about 15 °C.',
      'Never cover the pan with foil. That traps steam.'
    ],
    commonMistakes: [
      { mistake: 'Soggy, steamed vegetables.', fix: 'The pan was crowded or the oven too cool. Spread them out, use two pans, and roast at 220 °C or higher.' },
      { mistake: 'Some pieces burnt while others are raw.', fix: 'The cuts were uneven, or mixed vegetables have different densities. Cut uniformly, and group by density.' },
      { mistake: 'Greasy result.', fix: 'Too much oil. Use about 1 tbsp per 450 g.' }
    ],
    drill: 'Roast the same carrots three ways: on a cold pan crowded, on a cold pan spaced, and on a preheated pan spaced. Compare color, texture and taste.',
    skillCheck: {
      standard: 'Your roots are deeply browned on the cut faces, tender all the way through, not greasy, and seasoned and finished with acid.',
      pass: 'Browned, tender, balanced.',
      fail: 'Pale, soggy, greasy, or unevenly cooked.'
    },
    checklist: ['Preheated the pan', 'Uniform cuts', 'Dried and lightly oiled', 'Spaced, cut side down', 'Flipped once', 'Finished with acid and herbs', 'Three-way carrot test done'],
    relatedLessonIds: ['3.1', '9.1', '10.1'],
    recipeIds: ['r-roasted-roots']
  },

  '3.4': {
    why:
      'High, direct heat gives the crust and char that make grilled food irresistible. It is also the least forgiving heat, because a minute is the difference between medium-rare and overdone. The pro skills are a two-zone setup, controlling flare-ups, and pulling for carryover. They also make indoor searing better.',
    concept: [
      'Direct heat means food sits right over the fire. It is fast and intense, and suits anything under about 2.5 cm thick: steaks, chops, burgers, vegetables.',
      'Indirect heat means food sits beside the fire with the lid closed, like an oven. It suits thick cuts and whole birds.',
      'A two-zone fire (one hot side, one cool side) gives you both. Sear over the hot side and move to the cool side to finish or to escape a flare-up.',
      'Flare-ups happen when fat drips and ignites. Move the food to the cool zone and let it burn off. Never spray water on it, because that throws ash and can spread grease.',
      'The reverse sear is for thick steaks (4 cm and up): cook gently on indirect heat to about 8 °C below your target, then sear hard over direct heat. You get edge-to-edge pink and a crust, with a minimal grey band.',
      'Your kit: the Traeger is an indirect, convection-style pit, excellent for the gentle stage. For the hard sear, use the Traeger at its maximum with a cast-iron skillet or griddle inside, or a cast-iron pan on the gas range.'
    ],
    technique: [
      {
        heading: 'Reverse-seared ribeye (about 4 cm thick)',
        steps: [
          'Dry-brine the steak (about 1% salt) uncovered on a rack for 12–24 h.',
          'Cook it indirectly: set the Traeger to 110 °C / 225 °F. Cook until the center reads 46 °C for medium-rare, about 45–60 min.',
          'Meanwhile, heat a cast-iron skillet until it is smoking hot. Put it on the gas range over high heat (open a window) or in the Traeger at max.',
          'Pat the steak dry, oil it lightly, and sear 45–60 s per side. Then sear the fat cap edge, holding the steak with tongs. Cue: a deep, even brown crust.',
          'There is minimal carryover after a reverse sear, so rest only 5 min. Slice across the grain.'
        ]
      },
      {
        heading: 'Direct grilling (thinner cuts and vegetables)',
        steps: [
          'Heat the grill or grill pan until very hot. Clean and lightly oil the grates. Oil the food, not the grill.',
          'Lay the food at a 45° angle to the bars. Leave it 2 min, then rotate 90° for crosshatch marks. Flip and repeat.',
          'Probe. Pull 3 °C before your target, and rest 5 min.'
        ]
      }
    ],
    proTips: [
      'A hot, clean grate is a non-stick grate. Brush it hot, wipe it with an oiled towel held in tongs, and only then add the food.',
      'Keep a "safe zone". There is always somewhere cooler to move food to.',
      'Flip as often as you like. Flipping every 30–60 s on direct heat cooks more evenly, and you will still get a crust.',
      'Slice across the grain. Find the lines of muscle fiber and cut perpendicular to them, so every bite is short-fibered and tender.'
    ],
    commonMistakes: [
      { mistake: 'Charred outside, raw inside.', fix: 'Too thick for direct heat. Use two zones or the reverse sear.' },
      { mistake: 'Flare-ups blackening the food.', fix: 'Move it to the cool zone, trim excess fat, and keep the lid nearby. Never use water.' },
      { mistake: 'Food sticking and tearing.', fix: 'The grate was dirty or not hot. Preheat, brush, oil, and wait for the release.' },
      { mistake: 'Overcooked after resting.', fix: 'Pull 3 °C early. Carryover is real on high heat.' }
    ],
    drill: 'Reverse-sear one thick ribeye, and direct-sear one thin strip steak to the same target. Log the times and temperatures. Slice both and compare the width of the grey band.',
    skillCheck: {
      standard: 'Your steak is within 2 °C of target after resting, has an even deep-brown crust with a grey band under 2 mm, and was sliced across the grain.',
      pass: 'On target, even crust, minimal grey band.',
      fail: 'More than 3 °C off target, a patchy or burnt crust, or a thick grey band.'
    },
    checklist: ['Dry-brined', 'Set up two zones (or Traeger and cast iron)', 'Probed and pulled for target', 'Hard sear with even crust', 'Managed a flare-up or kept the safe zone', 'Rested', 'Sliced across the grain'],
    relatedLessonIds: ['3.2', '3.5', '5.1', '1.7'],
    recipeIds: ['r-reverse-sear-steak']
  },

  '3.5': {
    why:
      'Smoke is its own cooking language: low heat, long time and flavor from burning wood. You already cook on a Traeger. This lesson connects what you know at the pit to the classical principles in this course (Maillard, collagen, carryover), so you can explain what is happening and control it. It is a bridge lesson only; your full Bull & Bear recipes stay in the Pit Book.',
    concept: [
      'Clean smoke is thin and blue, almost invisible. Thick white billowing smoke comes from smoldering or wet fuel, and it deposits bitter creosote. Pellet grills produce clean smoke well, and most smoke is absorbed while the meat is cold and its surface is moist.',
      'Bark is the dark, crusty exterior. It comes from Maillard browning, polymerized smoke compounds and the rub, set as the surface dries. A dry surface and steady heat build bark, and wrapping too early softens it.',
      'The smoke ring is a pink band just under the surface, from gases in smoke reacting with the meat\'s pigment (myoglobin). It is cosmetic, not a measure of flavor.',
      'The stall: big cuts often sit at around 65–75 °C for hours, because evaporating surface moisture cools them, like sweat. Wrapping in butcher paper or foil (the "Texas crutch") pushes through faster, at some cost to bark.',
      'Low-and-slow (107–135 °C / 225–275 °F) gives collagen time to melt into gelatin, the same science as braising (4.3). Brisket and pork shoulder are done when they are "probe tender" (the probe slides in like butter), usually 93–96 °C.',
      'Small, lean items (chicken thighs, sausages, salmon, pork tenderloin) need no stall management, only smoke and a target temperature. That is this lesson\'s demonstration.'
    ],
    technique: [
      {
        heading: 'A small smoked item on the Traeger (bridge demo)',
        steps: [
          'Choose a small item, such as 6–8 bone-in, skin-on chicken thighs. Dry-brine them (1% salt) uncovered overnight.',
          'Season with a simple rub (paprika, garlic, black pepper, a little brown sugar). Set the Traeger to 120 °C / 250 °F and use Super Smoke if your model has it. Put the thighs on straight from the fridge.',
          'Smoke until they reach 70 °C internal, about 60–75 min.',
          'Raise the pit to 220 °C / 425 °F (or move them to a hot oven) to render and crisp the skin. Cook to 80–85 °C internal, 15–20 min more.',
          'Rest 5 min. Cue: mahogany color, rendered and bite-through skin, a faint pink ring, and juicy meat.'
        ]
      }
    ],
    proTips: [
      'Smoke on chicken skin turns rubbery at low temperature, so always finish hot. That is a texture lesson that applies everywhere.',
      'Keep a log of pellet type, pit temperature, weather and time. It is your recipe-card habit from 1.3, applied to the pit.',
      'A water pan in the pit adds humidity and stabilizes the temperature.',
      'Watch the 2-hour rule on cook days (1.7). Leftovers go wrapped into the fridge within 2 hours, or 1 hour in heat.'
    ],
    commonMistakes: [
      { mistake: 'Bitter, acrid "ashtray" flavor.', fix: 'Dirty smoke from smoldering or wet pellets, or a dirty pit. Keep pellets dry, clean the firepot, and aim for thin blue smoke.' },
      { mistake: 'Rubbery chicken skin.', fix: 'The pit was too low the whole time. Finish at 220 °C or more.' },
      { mistake: 'Panic at the stall, cranking the heat.', fix: 'The stall is evaporation. Wait it out, or wrap.' }
    ],
    drill: 'Smoke one small item and log the pellets, pit temperature, internal temperatures every 15 min, and the finish method. Write two sentences tying what happened to Maillard (3.1) and to collagen (4.3).',
    skillCheck: {
      standard: 'Your small smoked item hit its target temperature, has a clean (not bitter) smoke flavor and well-rendered skin or bark, and you can explain bark, the smoke ring and the stall in your own words.',
      pass: 'On target, clean smoke, good texture, explained.',
      fail: 'Bitter smoke, rubbery skin, missed temperature, or no explanation.'
    },
    checklist: ['Dry-brined', 'Thin blue smoke', 'Probed to target', 'Finished hot for skin or bark', 'Logged the cook', 'Explained bark, ring and stall'],
    relatedLessonIds: ['3.1', '3.4', '4.3', '12.7'],
    recipeIds: ['r-smoked-chicken-thighs']
  }
};

export const M3_RECIPES: Recipe[] = [
  {
    id: 'r-browned-mushrooms',
    name: 'Deeply browned mushrooms with thyme and shallot',
    cuisine: 'French',
    techniques: ['browning', 'sauté'],
    season: ['autumn', 'winter', 'spring'],
    difficulty: 'easy',
    timeMinutes: 20,
    yield: '2 servings as a side',
    vegetable: ['mushroom', 'shallot'],
    ingredients: [
      'Cremini or mixed mushrooms, thickly sliced or quartered, 400 g',
      'Neutral oil, 2 tbsp',
      'Butter, 15 g',
      'Shallot, brunoise, 1',
      'Thyme leaves, 1 tsp',
      'Salt, pepper, a squeeze of lemon'
    ],
    steps: [
      'Heat a large skillet over medium-high until a drop of water skitters. Add the oil.',
      'Add the mushrooms in one spaced layer (work in two batches). Do not salt or stir for 3–4 min.',
      'When the undersides are deep golden, toss and cook 2–3 min more.',
      'Lower the heat. Add the butter, shallot and thyme, and cook 1 min.',
      'Now season with salt, pepper and lemon. Salting at the start draws water out and stalls the browning.'
    ],
    provesSkillIds: ['browning']
  },
  {
    id: 'r-roast-chicken',
    name: 'Dry-brined roast chicken with pan jus',
    cuisine: 'French',
    techniques: ['roast', 'dry brine', 'deglaze'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'medium',
    timeMinutes: 90,
    yield: '4 servings',
    protein: 'chicken',
    ingredients: [
      'Whole chicken, 1.6–1.8 kg',
      'Kosher salt, about 1% of the bird\'s weight (~16 g), the day before',
      'Neutral oil, 1 tbsp',
      'Shallot, sliced, 1; white wine or chicken stock, 150 ml',
      'Thyme and lemon (optional, in the cavity)'
    ],
    steps: [
      'The day before: pat dry, salt inside and out, and refrigerate uncovered on a rack.',
      'Heat the oven to 220 °C / 425 °F. Take the bird out 45 min ahead. Truss, tuck the wings and rub with oil.',
      'Roast breast-up in a skillet, 50–70 min, until the breast reads 68–70 °C and the thigh 80 °C or more.',
      'Rest 15 min on a rack.',
      'Jus: pour off the fat, sweat the shallot in the pan, deglaze with wine or stock, reduce by half, add the resting juices, season and strain.',
      'Carve: legs, then thighs and drumsticks, then breasts, sliced across.'
    ],
    provesSkillIds: ['roast', 'browning']
  },
  {
    id: 'r-roasted-roots',
    name: 'Roasted root vegetables with sherry vinegar and thyme',
    cuisine: 'French',
    techniques: ['roast'],
    season: ['autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 50,
    yield: '4 servings',
    vegetable: ['carrot', 'parsnip', 'potato', 'red onion'],
    ingredients: [
      'Mixed roots (carrot, parsnip, potato, red onion), 1 kg, in 2–3 cm pieces',
      'Neutral or olive oil, 2 tbsp',
      'Kosher salt, 1 tsp; black pepper',
      'Sherry vinegar, 1 tsp; thyme leaves; flaky salt'
    ],
    steps: [
      'Heat the oven to 220 °C / 425 °F with a sheet pan inside.',
      'Dry the vegetables, then toss with the oil, salt and pepper.',
      'Spread on the hot pan, cut side down and spaced (use two pans if needed).',
      'Roast 20 min untouched, flip and rotate, then roast 10–20 min more, until deep golden and tender.',
      'Toss with the vinegar, thyme and flaky salt.'
    ],
    provesSkillIds: ['roast-veg']
  },
  {
    id: 'r-reverse-sear-steak',
    name: 'Reverse-seared ribeye (Traeger and cast iron)',
    cuisine: 'American',
    techniques: ['grill', 'reverse sear', 'sear'],
    season: ['spring', 'summer', 'autumn'],
    difficulty: 'medium',
    timeMinutes: 90,
    yield: '2–3 servings',
    protein: 'beef',
    ingredients: ['Bone-in ribeye, about 4 cm thick (~700 g)', 'Kosher salt, ~7 g, the day before', 'Coarse black pepper', 'Neutral oil, 1 tsp', 'Flaky salt to finish'],
    steps: [
      'Dry-brine uncovered on a rack 12–24 h.',
      'Traeger at 110 °C / 225 °F. Cook to 46 °C internal for medium-rare, about 45–60 min.',
      'Heat cast iron until smoking (gas range on high, or Traeger at max).',
      'Pat dry, oil lightly, and sear 45–60 s per side, plus the fat edge.',
      'Rest 5 min. Slice across the grain, then add pepper and flaky salt.'
    ],
    provesSkillIds: ['grill', 'browning']
  },
  {
    id: 'r-smoked-chicken-thighs',
    name: 'Smoked chicken thighs, crisp-finished (bridge demo)',
    cuisine: 'Southern',
    techniques: ['smoke', 'dry brine'],
    season: ['spring', 'summer', 'autumn'],
    difficulty: 'easy',
    timeMinutes: 110,
    yield: '3–4 servings',
    protein: 'chicken',
    ingredients: [
      'Bone-in, skin-on chicken thighs, 6–8 (~1.2 kg)',
      'Kosher salt, 1% of weight (~12 g), the night before',
      'Rub: 1 tbsp sweet paprika, 1 tsp garlic powder, 1 tsp coarse black pepper, 1 tsp brown sugar'
    ],
    steps: [
      'Dry-brine uncovered overnight.',
      'Rub the thighs. Traeger at 120 °C / 250 °F (Super Smoke if available). Smoke from fridge-cold to 70 °C internal, 60–75 min.',
      'Raise the pit to 220 °C / 425 °F and cook to 80–85 °C internal, 15–20 min, until the skin is rendered and crisp.',
      'Rest 5 min and serve.'
    ],
    provesSkillIds: ['smoke-intro']
  }
];
