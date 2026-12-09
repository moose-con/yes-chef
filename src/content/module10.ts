import type { LessonContent, Recipe } from '../types';

// MODULE 10 — Flavor, Seasoning & Sauces (Advanced)

export const M10: Record<string, LessonContent> = {
  '10.1': {
    why:
      'This is where cooking stops being recipe-following and becomes judgement. When a dish tastes "fine but missing something", a pro can name what is missing and fix it in seconds: a squeeze of lemon, a pinch of salt, a drop of fish sauce. Learning to taste analytically is the most valuable skill in this course, because it improves everything you cook from now on.',
    concept: [
      'The levers: salt (amplifies flavor, suppresses bitterness), acid (brightens, cuts richness, "lifts" a flat dish), fat (carries flavor, adds richness, softens harshness), heat (chili and pepper, for excitement and contrast), umami (savory depth: parmesan, anchovy, soy, fish sauce, miso, tomato paste, mushrooms), sweet (rounds out acid, bitterness and heat) and bitter (adds complexity and cuts sweetness: char, greens, coffee, citrus zest).',
      'Diagnose, then fix. Flat or dull: add salt first, then acid. Too salty: add acid or fat, or dilute (sugar alone won\'t fix it). Too sour: fat, sweet or salt. Too sweet: acid, salt or bitter. Too spicy: fat (dairy), sweet or acid. Heavy or greasy: acid, salt or something crunchy and fresh. One-note: umami, bitterness or fresh herbs.',
      'Balance isn\'t only taste. Texture (crunchy against silky), temperature (hot against cold) and aroma (fresh herbs, citrus zest, toasted spice) complete a dish.',
      'Every cuisine balances the same way with different tools. Thai: fish sauce, lime, palm sugar and chili. French: salt, wine or vinegar, butter and herbs. Italian: parmesan, lemon, olive oil and chili flakes.'
    ],
    technique: [
      {
        heading: 'The five-cup tasting (the drill)',
        steps: [
          'Make a simple, deliberately under-seasoned soup, for example a tomato soup or a blended vegetable soup with no salt.',
          'Pour 5 small cups. Leave cup 1 plain. Add a pinch of salt to cup 2, a few drops of lemon or vinegar to cup 3, a drop of fish sauce or soy (umami) to cup 4, and a tiny pinch of sugar to cup 5.',
          'Taste each against the plain cup, and write one word for each change.',
          'Now season the remaining soup in steps, tasting between each: salt, then acid, then umami, then fat (a swirl of olive oil or cream). Stop when it tastes complete.',
          'Cue: a balanced soup tastes more like tomato, not like lemon or salt. When you can taste one specific addition, you have gone a step too far.'
        ]
      },
      {
        heading: 'Fix-it practice',
        steps: [
          'Have a friend or family member over-salt, over-sour or over-spice a small portion of a dish without telling you which.',
          'Diagnose the problem by taste alone, then fix it using the lever table.',
          'Cue: after the fix you cannot taste the correction itself (no lemon, no sugar), only a dish that tastes finished.'
        ]
      }
    ],
    proTips: [
      'Taste in a steady rhythm: before seasoning, after each addition, and once more at serving temperature. Cold food needs more seasoning than hot.',
      'Add acid in drops, not splashes. The jump from "bright" to "sour" is very short.',
      'Keep a "finishing kit" by the stove: flaky salt, lemon, good olive oil, sherry vinegar, fish sauce and chili flakes.',
      'When in doubt, it usually needs salt or acid. That is true roughly 80% of the time.'
    ],
    commonMistakes: [
      { mistake: 'Adding more of the main flavor to fix a flat dish.', fix: 'It usually needs salt or acid, not more garlic or herbs.' },
      { mistake: 'Trying to fix over-salting with sugar.', fix: 'Use acid, fat or dilution.' },
      { mistake: 'Tasting from the spoon only once at the end.', fix: 'Taste at every stage.' }
    ],
    drill: 'Run the five-cup tasting and the fix-it practice. Then cook one dinner where you adjust the final dish with at least two levers before serving.',
    skillCheck: {
      standard: 'Tasting blind, you can correctly identify which of salt, acid, umami and sweet was added to each cup, and correctly diagnose and fix a deliberately unbalanced dish.',
      pass: 'All four identified, and the fix-it succeeded.',
      fail: 'Two or more misidentified, or the fix made it worse.'
    },
    checklist: ['Five-cup tasting done', 'Wrote one word per lever', 'Seasoned the soup in steps', 'Fix-it practice (blind)', 'Stocked a finishing kit', 'Adjusted a dinner with two levers'],
    relatedLessonIds: ['10.2', '9.2', '3.3', '12.6'],
    recipeIds: ['r-roasted-tomato-soup'],
    demo: 'The five-cup tasting.'
  },

  '10.2': {
    why:
      'The single most common note chefs give home cooks is: "it needs salt." Pros season constantly, in layers, from the first step to the last, and they taste at every stage. This lesson turns that into a habit you don\'t think about, so your food is seasoned through instead of salty on top and bland underneath.',
    concept: [
      'Season in layers. Salt the pasta water, the meat ahead of time, the onions as they sweat, the sauce as it reduces, and the finished plate. Each layer seasons a different component from the inside.',
      'Salt meat early. Salting 45 min to 2 days ahead (dry-brining) seasons deep into the meat and improves texture. A rough guide is about 1% of the meat\'s weight.',
      'Know your salt. Diamond Crystal kosher is light and flaky, and Morton kosher is nearly twice as salty by volume. Table salt is denser still. Pick one salt and learn it, or weigh it.',
      'Reductions concentrate salt. Season sauces and stocks at the end, after reducing.',
      'Cold mutes seasoning. Cold soups, salads and leftovers need more salt and acid than the same food hot.',
      'Finishing salt (flaky sea salt) on the plate gives bursts of salt and crunch. It is a texture, not a substitute for seasoning during cooking.'
    ],
    technique: [
      {
        heading: 'Season like a pro',
        steps: [
          'Keep a salt cellar (a small open dish) by the stove so you can pinch, not pour. Shakers are for tables.',
          'Season from about 20–30 cm above the food, so the salt falls evenly instead of in clumps.',
          'Taste with a clean spoon every time. Use a cup of tasting spoons, or wash and dry as you go. Never double-dip.',
          'Season in small steps: add, stir, wait a few seconds, taste. Salt takes a moment to dissolve and register.',
          'Taste on the actual bite. Taste the sauce with the meat it goes on, and the dressing on a leaf.',
          'Cue: properly salted food tastes more like itself, not salty. The moment you notice salt, you are one pinch past.'
        ]
      },
      {
        heading: 'The calibration drill',
        steps: [
          'Weigh 1 L of water into each of three pots and salt them to 0.5%, 1% and 2% (5, 10 and 20 g). Taste them warm.',
          'Learn what each tastes like: under-seasoned soup, seasoned soup and pasta water, and brine. Cue: 0.5% tastes flat, 1% tastes like a good broth, and 2% makes you reach for water.',
          'Weigh how much your three-finger pinch and a level teaspoon of your salt actually weigh. Write it on your salt container.'
        ]
      }
    ],
    proTips: [
      'If you add too much salt, rescue it with dilution (more liquid, more unsalted components), fat or acid. A potato in the pot does very little.',
      'Pepper is a spice, not a seasoning. Grind it fresh, and use it with intent.',
      'Weigh the salt in baking and brining, and season by taste in cooking.',
      'Under-salted food tastes flat, and correctly salted food tastes more like itself, not salty.'
    ],
    commonMistakes: [
      { mistake: 'Salting only at the end.', fix: 'Season in layers. Surface salt can\'t season the inside.' },
      { mistake: 'Over-salted reductions.', fix: 'Seasoned before reducing. Season after.' },
      { mistake: 'Switching salt brands and over-salting.', fix: 'Learn one salt, or weigh it.' },
      { mistake: 'Seasoning cold food at hot-food levels.', fix: 'Re-season at serving temperature.' }
    ],
    drill: 'Do the three-pot calibration. Then cook a pot of soup or a stew and season it in at least four layers, tasting and noting each step.',
    skillCheck: {
      standard: 'Blind, you can tell 0.5%, 1% and 2% salt water apart. Your dish is seasoned through every component (not salty on top and bland inside), and you seasoned in four or more logged layers.',
      pass: 'Calibration correct, dish seasoned through, layers logged.',
      fail: 'Calibration wrong, or a bland or over-salted dish.'
    },
    checklist: ['Salt cellar by the stove', 'Three-pot calibration', 'Weighed your pinch and teaspoon', 'Dry-brined a protein', 'Seasoned a dish in 4+ layers', 'Tasted with a clean spoon every time'],
    relatedLessonIds: ['10.1', '3.2', '7.3', '1.3'],
    recipeIds: ['r-chicken-soup-layers'],
    demo: 'The three-pot salt calibration.'
  },

  '10.3': {
    why:
      'This is where the sauce work comes together. You have the mother sauces (2.3), the pan sauce (5.2) and emulsions (6.5). Now you build a sauce without a recipe. Beurre blanc, the classic Loire Valley butter sauce, is the benchmark: reduction plus butter, held in a narrow temperature window. Compound butters are its make-ahead cousin, the restaurant\'s secret weapon.',
    concept: [
      'Beurre blanc is an emulsion of butter in a sharp reduction (white wine, white-wine vinegar and shallot). Butter is already an emulsion of fat, water and milk solids. Whisking cold butter into a small amount of warm, acidic liquid keeps it emulsified instead of melting into oil.',
      'The temperature window is about 50–60 °C. Above about 63 °C, the butterfat separates and the sauce breaks into oil. Below about 30 °C, the butter solidifies. Low heat and constant whisking keep you in the window.',
      'A tablespoon of cream added to the reduction (beurre nantais style) adds stabilizing milk proteins. Purists skip it, but it is good insurance while learning.',
      'Sauce-building framework: base (reduction, stock or a purée), body (butter, cream, an emulsion, starch or gelatin), seasoning (salt, acid) and finish (herbs, mustard, citrus, spice). Every sauce you build fits this pattern.',
      'Compound butter is softened butter mixed with aromatics, then rolled, chilled and sliced. Beurre maître d\'hôtel is parsley, lemon, salt and pepper. Others: garlic-herb, anchovy, miso, chili-lime, café de Paris. A disc on a hot steak melts into an instant sauce.'
    ],
    technique: [
      {
        heading: 'Beurre blanc',
        steps: [
          'In a small, heavy saucepan, combine 1 brunoise shallot, 80 ml dry white wine (Muscadet is classic) and 40 ml white-wine vinegar.',
          'Reduce over medium heat until about 2 tbsp of syrupy liquid remain (au sec). Add 1 tbsp of cream, optional, and bring it back to a bubble.',
          'Turn the heat to low. Whisk in 200 g of cold butter, in 1–2 cm cubes, a few at a time. Add more only as the previous cubes are almost melted in. Lift the pan off the heat if it gets steamy.',
          'Cue: the sauce is pale ivory, thick and glossy like a light cream, and it coats a spoon. It should never look oily or clear.',
          'Season with salt, white pepper and a few drops of lemon. Strain out the shallot for a refined sauce, or leave it in for a rustic one.',
          'Hold it in a warmed thermos, or in a bowl over warm (not hot) water, for up to 1 hour.'
        ]
      },
      {
        heading: 'Beurre maître d\'hôtel (compound butter)',
        steps: [
          'Beat 125 g of soft butter with 2 tbsp of finely chopped parsley, 1 tsp lemon juice and a little zest, ½ tsp flaky salt and black pepper.',
          'Spoon it onto plastic wrap, roll it into a 3 cm log and twist the ends. Chill or freeze.',
          'Slice 1 cm discs onto hot grilled steak, fish or vegetables just before serving.'
        ]
      }
    ],
    proTips: [
      'A broken beurre blanc can be rescued: whisk a tablespoon of cold cream or cold water into a clean pan, then whisk the broken sauce back in gradually off the heat.',
      'Vary it: beurre rouge (red wine), citrus beurre blanc (orange juice), or a ginger-lime version for fish.',
      'Keep three compound butters in the freezer and you always have a sauce in 10 seconds.',
      'Mount a pan sauce (5.2) with a compound butter instead of plain butter for extra flavor.'
    ],
    commonMistakes: [
      { mistake: 'Sauce broke into oil.', fix: 'It got too hot. Use low heat, lift it off often, and never boil. Rescue with cold cream.' },
      { mistake: 'Thin, watery sauce.', fix: 'Not reduced enough, or the butter was added too fast or too warm. Reduce to 2 tbsp, and use cold butter a little at a time.' },
      { mistake: 'Sauce solidified.', fix: 'It cooled below 30 °C. Rewarm very gently while whisking.' },
      { mistake: 'Flat taste.', fix: 'Not enough acid or salt. A proper reduction should taste sharp before the butter.' }
    ],
    drill: 'Make a beurre blanc and serve it on poached fish (4.2). Make two compound butters, roll them and freeze them. Then build a sauce for a weeknight dinner with no recipe, using the base, body, seasoning, finish framework, and write what you did.',
    skillCheck: {
      standard: 'Your beurre blanc is thick, glossy, ivory and emulsified, holds 10 minutes without breaking, and is balanced (sharp, rich, seasoned). You built one original sauce using the framework and can explain each component.',
      pass: 'A stable, balanced beurre blanc, and an original sauce explained.',
      fail: 'Broken or thin, or no original sauce.'
    },
    checklist: ['Reduced to about 2 tbsp', 'Whisked in cold butter on low heat', 'Held in the 50–60 °C window', 'Seasoned with lemon', 'Held 10 min without breaking', 'Two compound butters frozen', 'An original sauce from the framework'],
    relatedLessonIds: ['5.2', '6.5', '2.4', '4.2'],
    recipeIds: ['r-beurre-blanc-fish', 'r-poached-salmon']
  },

  '10.4': {
    why:
      'Fermentation adds the time dimension to flavor. Salt and a few days turn cabbage into kimchi, cucumbers into pickles and carrots into something tangy and alive. Ferments and quick pickles are now in every restaurant kitchen as the acid-and-crunch element that balances rich plates (10.1). It is also a bridge to Korean, Japanese, Eastern European and Mexican cooking.',
    concept: [
      'Lacto-fermentation: vegetables are submerged in salt brine with no oxygen. Salt-tolerant lactic acid bacteria, already on the vegetables, eat the sugars and produce lactic acid. The acid sours and preserves the food, and harmful bacteria can\'t survive it.',
      'Salt is the control. About 2–3% of the total weight of vegetables plus water is the standard for brined vegetables. Too little salt risks spoilage and mushiness. Too much stalls fermentation.',
      'Temperature: 18–24 °C is ideal. Warmer is faster and can get soft; cooler is slower and more complex. Most quick ferments are ready in 3–10 days. Taste daily from day 3, and refrigerate when you like it to slow it right down.',
      'Good signs: bubbles, cloudy brine and a clean, sour, pickle-like smell. A thin white film on the surface (kahm yeast) is harmless; skim it off. Bad signs: fuzzy or colored mold (black, pink, green), a rotten or putrid smell, or slimy vegetables. Throw those out.',
      'Quick pickles are not fermented. Vegetables go into a hot vinegar brine (about 1:1 vinegar to water, plus salt and sugar), and they are ready in 30 min to a day. They are refrigerator-only and not shelf-stable.',
      'Safety: keep vegetables under the brine, with a weight or a smaller jar on top. Use clean jars. Never improvise shelf-stable canning of low-acid foods.'
    ],
    technique: [
      {
        heading: '2% lacto-fermented carrots',
        steps: [
          'Cut 500 g of carrots into sticks that fit upright in a 1 L jar, 1 cm from the top. Add 2 garlic cloves, a dill sprig and ½ tsp of peppercorns.',
          'Weigh the carrots plus the water needed to cover them (about 400 g of water). Calculate 2% of the total (about 18 g of salt) and dissolve it in the water.',
          'Pour the brine over the carrots to cover them completely. Weigh them down with a small zip-top bag of brine or a fermentation weight. Cover loosely, or use an airlock lid.',
          'Leave at room temperature (18–24 °C), away from sun, on a plate to catch overflow. Check daily, and press the carrots under if they float.',
          'From day 3, taste. Cue: tangy, still crunchy, with a cloudy, bubbly brine. When you like it (usually 5–7 days), seal and refrigerate. It keeps for months.'
        ]
      },
      {
        heading: 'Quick-pickled red onions',
        steps: [
          'Thinly slice 1 red onion and pack it into a jar.',
          'Heat 120 ml vinegar (red wine or cider), 120 ml water, 1 tbsp sugar and 2 tsp salt until dissolved. Pour it over the onion.',
          'Cool, then refrigerate. They are ready in 30 min, and best after a day. They keep 2 weeks.'
        ]
      }
    ],
    proTips: [
      'Weigh the salt. Fermentation is a ratio, like baking.',
      'Use non-chlorinated water. Chlorine can slow fermentation, so let tap water sit out overnight or use filtered water.',
      'Label every jar with the date and salt percentage (the 1.6 Sharpie habit).',
      'Use the brine of a finished ferment to kick-start the next batch, or as the acid in a vinaigrette.'
    ],
    commonMistakes: [
      { mistake: 'Moldy top layer.', fix: 'Vegetables poking above the brine. Keep everything submerged under a weight.' },
      { mistake: 'Mushy ferment.', fix: 'Too warm, too little salt, or too long. Use 2–3% salt, 18–24 °C, and taste daily.' },
      { mistake: 'Nothing happening.', fix: 'Too cold, too much salt, or chlorinated water. Move it somewhere warmer, and check your math.' },
      { mistake: 'Treating quick pickles as shelf-stable.', fix: 'Vinegar quick pickles are refrigerator-only.' }
    ],
    drill: 'Start a jar of 2% fermented carrots and make quick-pickled red onions on the same day. Taste the ferment daily from day 3 and log it. Use both on a rich dish (tacos, a braise or a sandwich) to feel the balance.',
    skillCheck: {
      standard: 'Your ferment is tangy, crunchy and clean-smelling with active bubbles and no mold. You can explain the salt percentage, the safe and unsafe signs, and the difference between a ferment and a quick pickle.',
      pass: 'A clean, tangy ferment, and all three explained.',
      fail: 'Mold, mush or a bad smell, or the differences unclear.'
    },
    checklist: ['Weighed salt to 2%', 'Vegetables kept submerged', 'Daily log from day 3', 'Refrigerated at the right sourness', 'Quick-pickled onions', 'Used both on a rich dish', 'Jars labeled'],
    relatedLessonIds: ['10.1', '1.7', '12.4', '9.1'],
    recipeIds: ['r-ferment-carrots-pickled-onions']
  }
};

export const M10_RECIPES: Recipe[] = [
  {
    id: 'r-roasted-tomato-soup',
    name: 'Roasted tomato soup (the five-cup tasting base)',
    cuisine: 'Modern',
    techniques: ['roast', 'purée', 'flavor balance'],
    season: ['summer', 'autumn'],
    difficulty: 'easy',
    timeMinutes: 60,
    yield: '~1.2 L (4 bowls plus 5 tasting cups)',
    vegetable: ['tomato', 'onion', 'garlic'],
    ingredients: [
      'Ripe tomatoes, 1.2 kg, halved; onion, 1, quartered; garlic, 4 cloves',
      'Olive oil, 3 tbsp; water or stock, 400 ml',
      'Unsalted to start. For balancing: salt, lemon or sherry vinegar, fish sauce or soy, a pinch of sugar, cream or good olive oil'
    ],
    steps: [
      'Roast the tomatoes, onion and garlic with the oil at 220 °C for 35–40 min, until blistered and caramelized at the edges.',
      'Blend with the water or stock until smooth, then pass through a sieve. Do not salt yet.',
      'Pour 5 tasting cups and run the five-cup tasting (10.1).',
      'Season the rest in steps: salt, then acid, then umami, then fat, tasting between each.',
      'Stop when it tastes finished, and write down exactly what you added.'
    ],
    provesSkillIds: ['flavor-balance']
  },
  {
    id: 'r-chicken-soup-layers',
    name: 'Chicken and vegetable soup, seasoned in layers',
    cuisine: 'French',
    techniques: ['seasoning', 'simmer', 'dry brine'],
    season: ['autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 75,
    yield: '4 bowls',
    protein: 'chicken',
    vegetable: ['onion', 'carrot', 'celery', 'leek'],
    ingredients: [
      'Chicken thighs, boneless, 500 g, salted at 1% 1 h ahead (layer 1)',
      'Mirepoix, small dice, 300 g; leek, sliced, 1',
      'Chicken stock, 1.5 L (unsalted)',
      'Small pasta or rice, 80 g',
      'Salt, lemon, parsley, flaky salt'
    ],
    steps: [
      'Layer 1: salt the chicken ahead.',
      'Layer 2: sweat the mirepoix and leek in a little butter with a pinch of salt until soft. Taste a piece.',
      'Layer 3: add the stock and chicken. Simmer 25 min, then shred the chicken. Season the broth until it tastes like a good soup, not salty.',
      'Layer 4: cook the pasta in the soup and taste again. The pasta absorbs salt, so adjust.',
      'Layer 5: finish each bowl with parsley, a few drops of lemon and a pinch of flaky salt. Log each step in your notes.'
    ],
    provesSkillIds: ['seasoning']
  },
  {
    id: 'r-beurre-blanc-fish',
    name: 'Beurre blanc on pan-seared white fish',
    cuisine: 'French',
    techniques: ['sauce from scratch', 'emulsion', 'reduction', 'sear'],
    season: ['spring', 'summer', 'autumn'],
    difficulty: 'hard',
    timeMinutes: 30,
    yield: '2–4 servings',
    protein: 'white fish',
    vegetable: ['shallot'],
    ingredients: [
      'Shallot, brunoise, 1',
      'Dry white wine (Muscadet), 80 ml; white-wine vinegar, 40 ml',
      'Cream, 1 tbsp (optional)',
      'Cold butter, 1–2 cm cubes, 200 g',
      'Salt, white pepper, lemon',
      'White fish fillets (cod, halibut, sole), 2–4, seared or poached'
    ],
    steps: [
      'Reduce the shallot, wine and vinegar to about 2 tbsp. Add the cream (optional) and bring back to a bubble.',
      'On low heat, whisk in the cold butter a few cubes at a time until thick, glossy and ivory.',
      'Season with salt, white pepper and lemon. Strain if you like.',
      'Hold in a warm thermos.',
      'Sear or poach the fish (5.1, 4.2) and spoon the sauce around it.'
    ],
    provesSkillIds: ['sauce-from-scratch', 'emulsion']
  },
  {
    id: 'r-ferment-carrots-pickled-onions',
    name: '2% fermented garlic-dill carrots and quick-pickled red onions',
    cuisine: 'Modern',
    techniques: ['ferment', 'pickle'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'easy',
    timeMinutes: 30,
    yield: '1 L jar of carrots; 1 small jar of onions',
    vegetable: ['carrot', 'red onion'],
    ingredients: [
      'Carrots, sticks, 500 g; garlic, 2 cloves; dill sprig; peppercorns',
      'Non-chlorinated water, ~400 g; salt, 2% of carrots plus water (~18 g)',
      'Red onion, 1, thinly sliced',
      'Vinegar, 120 ml; water, 120 ml; sugar, 1 tbsp; salt, 2 tsp'
    ],
    steps: [
      'Pack the carrots and aromatics upright in a jar. Weigh the carrots and water, then dissolve 2% salt in the water.',
      'Cover the carrots with brine and weight them under it. Cover loosely.',
      'Ferment at 18–24 °C. Taste from day 3 and refrigerate when tangy (5–7 days).',
      'Onions: pack them into a jar, pour over the hot vinegar brine, cool, and refrigerate. Ready in 30 min.'
    ],
    provesSkillIds: ['ferment']
  }
];
