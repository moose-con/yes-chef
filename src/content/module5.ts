import type { LessonContent, Recipe } from '../types';

// MODULE 5 — Pan Cooking: Sear, Sauté, Flambé, Stir-fry (Core)

export const M5: Record<string, LessonContent> = {
  '5.1': {
    why:
      'The sear is the most-used move on a restaurant line. Steaks, chops, scallops, fish and duck breast all start with it. A great sear gives you a deep, even crust, a juicy interior and a pan full of fond for the sauce. It is three simple rules (dry surface, hot pan, don\'t move it) that most home cooks break every night.',
    concept: [
      'A sear is high, direct pan heat that builds a Maillard crust (3.1) quickly, before the inside overcooks. It does not "seal in juices". That is a myth; seared meat loses as much moisture as unseared. It is done purely for flavor and texture.',
      'Pan choice: stainless steel builds the best fond for pan sauces, and cast iron or carbon steel holds the most heat for a heavy crust. Nonstick should not go to searing heat, and it does not build fond.',
      'Fat choice: use a high smoke-point oil (grapeseed, canola, avocado, refined peanut) for the initial sear. Add butter only at the end for basting, or it burns.',
      'Thickness decides the method. Under about 2.5 cm, sear all the way in the pan. Over 3 cm, sear and then finish in a 200 °C oven, or reverse-sear (3.4).',
      'Basting (arroser) is the restaurant finish. In the last 1–2 minutes, add butter, thyme and crushed garlic, tilt the pan, and spoon the foaming butter over the meat continuously. It browns the top, adds flavor and evens out the cooking.'
    ],
    technique: [
      {
        heading: 'Sear scallops (the pro test)',
        steps: [
          'Buy "dry" scallops (not soaked in phosphate brine). Remove the side muscle, then dry them on paper towels in the fridge for 30 min.',
          'Heat a stainless or cast-iron pan over medium-high for 2–3 min. Add 1 tbsp of oil. It is ready when it shimmers and the first wisp of smoke appears.',
          'Salt the scallops at the last second. Lay them in clockwise, flat side down, away from you, spaced 2 cm apart.',
          'Do not touch them for 90 s–2 min. Cue: a golden-brown crust creeping up the sides, and the scallop releases with a gentle nudge.',
          'Flip in the same clockwise order. Add 15 g of butter and baste 30–60 s. Pull them while the center is still translucent (about 50 °C). They should be springy, not firm.'
        ]
      },
      {
        heading: 'Sear a thick chop or steak',
        steps: [
          'Dry and season. Sear 2–3 min per side until deeply browned, then hold the fat edge against the pan to render it.',
          'Finish in a 200 °C oven to 3–5 °C under your target, or baste in the pan if the cut is thin enough.',
          'Rest 5 min on a rack.'
        ]
      }
    ],
    proTips: [
      'Lay protein in away from you, so oil splashes away from your hand and arm.',
      'Press thin cuts (fish fillets, chops) lightly with a spatula for the first 10 s, so they do not curl and lose contact.',
      'Score fish skin and duck fat in a few shallow cuts to stop it buckling.',
      'A clockwise loading order tells you exactly which piece went in first, so you know which to flip first.',
      'Flipping often (every 30 s) is a valid alternative for thick steaks: it cooks more evenly and still browns. Learn the single flip first.'
    ],
    commonMistakes: [
      { mistake: 'Grey, steamed surface.', fix: 'Wet surface, a cool pan, or crowding. Dry the food, preheat, and leave space.' },
      { mistake: 'Stuck and torn crust.', fix: 'You moved it too soon, or the pan was not hot enough. Wait for it to release.' },
      { mistake: 'Smoking, bitter butter.', fix: 'The butter went in at the start. Sear in oil, and add butter only for the final baste.' },
      { mistake: 'Rubbery scallops.', fix: 'Overcooked. Pull them translucent in the center, at about 90 s per side.' }
    ],
    drill: 'Sear six dry scallops and photograph the crust. Then sear a 2.5 cm pork chop with a butter baste, probing it to 60 °C and resting to 63 °C.',
    skillCheck: {
      standard: 'Your scallops have an even, deep golden crust across the whole face, with a translucent center. Your chop has an even crust, a rendered fat edge, and a juicy interior on target.',
      pass: 'Even crust, on-target interior, no burnt butter.',
      fail: 'Patchy or grey crust, stuck or torn, or overcooked.'
    },
    checklist: ['Dried protein thoroughly', 'Preheated pan to shimmer', 'Laid away from you, spaced', 'Did not move until released', 'Butter-basted at the end', 'Probed and rested'],
    relatedLessonIds: ['3.1', '5.2', '3.4', '4.5'],
    recipeIds: ['r-seared-scallops']
  },

  '5.2': {
    why:
      'The pan sauce is the single most useful sauce skill you will learn. It takes 3–5 minutes, uses the fond left from searing, and turns a plain chicken breast or pork chop into a restaurant plate. Sauté and pan sauce together are the saucier station\'s bread and butter, and a weeknight superpower.',
    concept: [
      'Sauté means "to jump". It is a quick cook of smaller or thinner pieces in a little fat over medium-high heat, often with tossing. A sear is about the crust; a sauté is about cooking through quickly.',
      'The pan sauce sequence: (1) remove the protein; (2) pour off excess fat; (3) sweat aromatics (shallot, garlic) briefly; (4) deglaze with an acidic liquid (wine, cider, vinegar) and scrape up the fond; (5) reduce until syrupy; (6) add stock and reduce to nappé; (7) off the heat, mount with cold butter (monter au beurre); (8) adjust with acid, herbs, mustard or cream, and season.',
      'The rough ratio for two servings: 1 small shallot, 80–100 ml wine, 150–200 ml stock and 20–30 g of cold butter.',
      'Monter au beurre: cold butter swirled in off the heat makes a temporary emulsion. That is what makes the sauce glossy and thick. If it boils afterward, the butter splits out and the sauce goes greasy.',
      'Gelatin-rich homemade stock (2.1) reduces into a sauce with body. Thin carton stock never gets there without a lot of butter or a starch.'
    ],
    technique: [
      {
        heading: 'Pork chop with Dijon-cider pan sauce',
        steps: [
          'Sauté or sear 2 seasoned pork chops (2 cm thick) in a stainless skillet over medium-high, 3–4 min per side, to 60 °C. Rest them on a rack.',
          'Pour off all but about 1 tsp of fat. Lower the heat to medium. Add 1 brunoise shallot and stir 30–60 s until fragrant.',
          'Add 100 ml of dry hard cider (or white wine). It will boil up immediately. Scrape every bit of fond with a wooden spoon.',
          'Reduce until syrupy and about 2 tbsp remain, 1–2 min.',
          'Add 200 ml of chicken stock. Reduce by about half, until it lightly coats a spoon, 2–3 min.',
          'Off the heat, stir in 1 tsp of Dijon, then swirl in 25 g of cold butter cubes a few at a time until glossy.',
          'Add the resting juices from the chops, a few thyme leaves and salt to taste. Spoon over the chops.'
        ]
      }
    ],
    proTips: [
      'Have everything measured before the protein goes in (mise en place, 1.2). A pan sauce happens in under five minutes.',
      'If the sauce over-reduces or breaks, whisk in a tablespoon of stock or water off the heat to bring it back.',
      'For a lighter sauce, skip the butter and reduce a little more, or finish with crème fraîche.',
      'Hold the pan off the flame when you pour in wine on a gas range. Alcohol vapor can catch.'
    ],
    commonMistakes: [
      { mistake: 'Burnt fond, so the sauce is bitter.', fix: 'The heat was too high during the sear, or the fond went black. Deep brown is good, black is not, and a black fond cannot be saved.' },
      { mistake: 'Thin, watery sauce.', fix: 'Not reduced enough, or the stock was weak. Reduce to nappé, and use gelatinous stock.' },
      { mistake: 'Greasy, broken sauce.', fix: 'The butter went in over high heat, or it boiled after mounting. Take it off the heat, use cold butter, and do not boil.' },
      { mistake: 'Sharp, boozy taste.', fix: 'The wine was not reduced to syrup before the stock went in.' }
    ],
    drill: 'Make the pork chop and pan sauce. Then, on another night, make a different pan sauce on chicken (white wine, tarragon and cream) without a recipe, following only the 8-step sequence.',
    skillCheck: {
      standard: 'Your pan sauce is glossy, coats the back of a spoon (nappé), is not greasy or broken, and is balanced (salt, acid, richness). You made the second one from the sequence alone.',
      pass: 'Glossy, nappé, balanced, and done without a recipe the second time.',
      fail: 'Thin, broken, bitter or unbalanced.'
    },
    checklist: ['Protein cooked and rested', 'Fat poured off', 'Aromatics sweated', 'Deglazed and fond scraped', 'Wine reduced to syrup', 'Stock reduced to nappé', 'Mounted with cold butter off the heat', 'A second sauce done from memory'],
    relatedLessonIds: ['5.1', '1.2', '2.1', '10.3'],
    recipeIds: ['r-pork-chop-cider-sauce', 'r-mise-chicken-pan-sauce']
  },

  '5.3': {
    why:
      'Flambé is part flavor, part theater. Burning off some of the alcohol in cognac, brandy or rum leaves caramelized, rounded flavor without the raw booze bite, which is the finish on steak au poivre and bananas Foster. It is also the one move in this course where safety comes first, so it is taught as a safety procedure as much as a technique.',
    concept: [
      'Alcohol vapor ignites, not the liquid. Warm spirit at about 40% alcohol gives off enough vapor to light. Wine and beer are too weak to flambé.',
      'The flame burns some of the alcohol and caramelizes the sugars in the pan. It does not burn off all the alcohol: a typical flambé leaves well over half of it.',
      'The danger is in the pour. Never pour from the bottle near a flame, because fire can travel up the stream into the bottle. Always measure the spirit into a cup first.',
      'Flames can reach 30–60 cm. Keep hair tied back and sleeves short, clear anything above the stove, and turn the range-hood fan off, so it does not pull flame or vapor upward.',
      'The lid is your extinguisher. Sliding it over the pan cuts off oxygen and puts the flame out in a second.'
    ],
    technique: [
      {
        heading: 'Safe flambé procedure',
        steps: [
          'Set up: measure 45–60 ml of cognac or brandy into a small cup. Put the bottle away, across the room. Have the pan lid within reach, turn the hood fan off, and keep a long lighter (or long match) ready.',
          'Take the pan off the heat, ideally onto a back burner that is off, before adding the spirit.',
          'Pour the spirit from the cup into the pan, away from you. Return the pan to medium heat for 10–15 s to warm it, until you see it shimmer.',
          'Ignite at the edge of the pan with the long lighter, keeping your arm extended and your face back. On gas, an experienced cook tilts the pan edge toward the flame instead. Start with the lighter.',
          'Gently shake the pan until the flames die down on their own, 20–40 s. If it gets too big, slide the lid on.',
          'Continue the sauce (add cream, stock or butter) as the recipe says.'
        ]
      }
    ],
    proTips: [
      'Practice your first flambé with a small amount (30 ml) in an empty pan, with the lid in your hand.',
      'Warm spirit lights reliably, and cold spirit often does not. That is why you warm it in the pan first.',
      'Never lean over the pan, and never add more spirit to a lit pan.',
      'If you are not comfortable with an open flame, simmer the spirit 1–2 min instead. You lose the show, but most of the flavor stays.'
    ],
    commonMistakes: [
      { mistake: 'Pouring from the bottle near the flame.', fix: 'Always measure into a cup first, and keep the bottle away.' },
      { mistake: 'It won\'t light.', fix: 'The spirit is too cold or there is too little of it, or wine was used. Warm 45 ml of 40% spirit 10–15 s, then light.' },
      { mistake: 'Flames bigger than expected.', fix: 'Slide on the lid. Smaller pours next time, with the hood fan off.' },
      { mistake: 'Harsh, boozy sauce.', fix: 'The flame went out early, or the spirit was not cooked off. Simmer 30 s more after it goes out.' }
    ],
    drill: 'Do a dry run: practice the full procedure with 30 ml of brandy in an empty warm pan, lid in hand. Then make steak au poivre with a cognac flambé.',
    skillCheck: {
      standard: 'You followed every safety step (spirit measured into a cup, bottle away, fan off, pan off the heat to add it, long lighter, lid ready), the flame burned out on its own or was lidded calmly, and the sauce tastes rounded rather than boozy.',
      pass: 'All the safety steps, a controlled flame and a balanced sauce.',
      fail: 'Any skipped safety step, regardless of the result.'
    },
    checklist: ['Spirit measured into a cup', 'Bottle out of reach', 'Hood fan off, hair and sleeves secured', 'Lid within reach', 'Pan off the heat to add the spirit', 'Lit with a long lighter', 'Flame burned out or lidded', 'Made steak au poivre'],
    relatedLessonIds: ['5.2', '1.7', '12.1'],
    recipeIds: ['r-steak-au-poivre']
  },

  '5.4': {
    why:
      'Stir-frying is the high-speed cousin of the sauté. Cooking is over in minutes, so everything depends on mise en place and order of operations. It is the bridge from the French spine to Chinese wok cooking (12.5), and it teaches you to cook at the edge of your burner\'s power.',
    concept: [
      'Restaurant wok burners can put out 3–10 times the heat of a home burner. At home you get close by cooking in small batches, preheating the pan until smoking, and never crowding it, the same rule as 3.1.',
      'Order of operations: (1) cook the protein first, in a single layer, until just done, and remove it; (2) cook the vegetables, the densest first (carrot, broccoli), the tender last (snow peas, greens); (3) add the aromatics (garlic, ginger, scallion whites) for 15–30 s, until fragrant; (4) return the protein; (5) pour the pre-mixed sauce around the edge of the pan; (6) toss until glossy, 30–60 s.',
      'The sauce is pre-mixed and includes a little cornstarch slurry, so it thickens instantly into a glaze. Typical base: soy sauce, Shaoxing wine, oyster sauce, sugar, water or stock, and cornstarch.',
      'Cut everything small and uniform. Slice meat thin, across the grain. Freeze it 20 min first so it is firm enough to slice thin.',
      'Without a wok: use your largest stainless or cast-iron skillet. It is flat, so less of the food touches the hottest spot, so batches must be even smaller.'
    ],
    technique: [
      {
        heading: 'Chicken and broccoli stir-fry',
        steps: [
          'Mise: slice 400 g chicken thigh thin and toss it with 1 tsp each of soy sauce, Shaoxing wine and cornstarch. Cut 300 g of broccoli into small florets. Mince 2 garlic cloves and 1 tbsp of ginger, and slice 3 scallions.',
          'Mix the sauce in a cup: 2 tbsp soy, 1 tbsp oyster sauce, 1 tbsp Shaoxing wine, 1 tsp sugar, 80 ml water and 2 tsp cornstarch.',
          'Heat the pan over the highest heat until it smokes. Add 1 tbsp of oil and swirl.',
          'Add half the chicken in one layer. Leave it 1 min, then toss until just cooked, about 2 min more. Remove it. Repeat with the rest.',
          'Add another tbsp of oil and the broccoli with a splash of water. Toss 2–3 min until bright and crisp-tender.',
          'Push the broccoli aside. Add the garlic, ginger and scallion whites to the clear spot for 15 s.',
          'Return the chicken. Stir the sauce and pour it around the edge of the pan. Toss 30–60 s until glossy and coating. Finish with the scallion greens and serve over rice.'
        ]
      }
    ],
    proTips: [
      'Line up your mise in order of use next to the stove: protein, vegetables, aromatics, sauce. There is no time to look for anything.',
      'Pour the sauce around the hot edge of the pan, not into the center. It sizzles and reduces instantly.',
      'Day-old rice fries better than fresh, because it is drier. That is the same water-versus-browning rule.',
      'Chicken thigh is more forgiving than breast at high heat.'
    ],
    commonMistakes: [
      { mistake: 'Soggy, stewed stir-fry.', fix: 'Crowded pan or a cold pan. Cook in batches over maximum heat.' },
      { mistake: 'Burnt garlic.', fix: 'It went in first. Garlic goes in late, for 15–30 s only.' },
      { mistake: 'Gloopy or watery sauce.', fix: 'The cornstarch ratio was off, or the sauce went into a cold pan. Use about 2 tsp per 150 ml of liquid and add it to a hot pan.' },
      { mistake: 'Uneven cooking.', fix: 'Uneven cuts. Make them small and uniform.' }
    ],
    drill: 'Make the chicken and broccoli stir-fry. Then cook it a second time with the protein crowded into one batch, and compare the texture of the two.',
    skillCheck: {
      standard: 'Your protein is browned in spots and juicy, the vegetables are bright and crisp-tender, the garlic is fragrant (not burnt), and the sauce glazes everything without pooling.',
      pass: 'Browned protein, crisp vegetables and a glossy glaze.',
      fail: 'Stewed, soggy, burnt garlic, or a watery sauce.'
    },
    checklist: ['Full mise in order of use', 'Pan smoking hot', 'Protein in batches and removed', 'Vegetables dense to tender', 'Aromatics late', 'Pre-mixed sauce to the edge', 'Crowding comparison done'],
    relatedLessonIds: ['5.2', '1.2', '12.5', '3.1'],
    recipeIds: ['r-chicken-broccoli-stir-fry']
  }
};

export const M5_RECIPES: Recipe[] = [
  {
    id: 'r-seared-scallops',
    name: 'Seared scallops with brown butter and lemon',
    cuisine: 'French',
    techniques: ['sear', 'baste'],
    season: ['autumn', 'winter', 'spring'],
    difficulty: 'medium',
    timeMinutes: 20,
    yield: '2 servings',
    protein: 'scallops',
    ingredients: ['Dry-packed sea scallops, 6–8, side muscle removed', 'Neutral oil, 1 tbsp', 'Butter, 15 g', 'Thyme sprig; lemon; flaky salt'],
    steps: [
      'Dry the scallops on paper towels in the fridge for 30 min.',
      'Heat a stainless or cast-iron pan over medium-high until the oil shimmers.',
      'Salt the scallops and lay them in clockwise, spaced. Do not move them for 90 s–2 min, until a deep golden crust forms.',
      'Flip in the same order. Add the butter and thyme and baste 30–60 s.',
      'Pull them with translucent centers. Finish with lemon and flaky salt.'
    ],
    provesSkillIds: ['sear']
  },
  {
    id: 'r-pork-chop-cider-sauce',
    name: 'Pork chops with Dijon-cider pan sauce',
    cuisine: 'French',
    techniques: ['sauté', 'pan sauce', 'deglaze', 'monter au beurre'],
    season: ['autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 30,
    yield: '2 servings',
    protein: 'pork',
    vegetable: ['shallot'],
    ingredients: [
      'Pork chops, 2 cm thick, 2 (~250 g each), salted ahead if possible',
      'Neutral oil, 1 tbsp',
      'Shallot, brunoise, 1',
      'Dry hard cider (or white wine), 100 ml',
      'Chicken stock, 200 ml',
      'Dijon mustard, 1 tsp; cold butter, 25 g; thyme leaves'
    ],
    steps: [
      'Sear the chops over medium-high 3–4 min a side to 60 °C. Rest them on a rack.',
      'Pour off the fat, lower to medium, and sweat the shallot 30–60 s.',
      'Deglaze with the cider, scraping the fond. Reduce to about 2 tbsp.',
      'Add the stock and reduce by half, to a light nappé.',
      'Off the heat, stir in the Dijon, then swirl in the cold butter until glossy.',
      'Add the resting juices and thyme, season, and spoon over the chops.'
    ],
    provesSkillIds: ['saute', 'pan-sauce']
  },
  {
    id: 'r-steak-au-poivre',
    name: 'Steak au poivre with cognac flambé',
    cuisine: 'French',
    techniques: ['sear', 'flambé', 'pan sauce'],
    season: ['autumn', 'winter'],
    difficulty: 'medium',
    timeMinutes: 30,
    yield: '2 servings',
    protein: 'beef',
    vegetable: ['shallot'],
    ingredients: [
      'Strip or filet steaks, 2 (~250 g each, 3 cm thick)',
      'Black peppercorns, coarsely crushed, 1 tbsp',
      'Neutral oil, 1 tbsp; butter, 20 g',
      'Shallot, brunoise, 1',
      'Cognac or brandy, 45 ml, measured into a cup',
      'Beef or brown stock, 100 ml; heavy cream, 100 ml'
    ],
    steps: [
      'Salt the steaks and press the crushed pepper into both faces.',
      'Sear over medium-high 3–4 min a side to 3 °C under your target. Rest them.',
      'Pour off the fat. Add the butter and shallot over medium heat for 30 s.',
      'Safety set-up: bottle away, fan off, lid in hand. Take the pan off the heat, add the cognac, and warm it 10 s back on the heat. Light with a long lighter and let it burn out.',
      'Add the stock and reduce by half, then the cream, and simmer to nappé. Add the resting juices and season.',
      'Spoon the sauce over the steaks.'
    ],
    provesSkillIds: ['flambe', 'sear', 'pan-sauce']
  },
  {
    id: 'r-chicken-broccoli-stir-fry',
    name: 'Chicken and broccoli stir-fry with ginger-garlic sauce',
    cuisine: 'Chinese',
    techniques: ['stir-fry'],
    season: ['autumn', 'winter', 'spring'],
    difficulty: 'easy',
    timeMinutes: 30,
    yield: '2–3 servings',
    protein: 'chicken',
    vegetable: ['broccoli', 'scallion'],
    ingredients: [
      'Chicken thigh, thinly sliced, 400 g, tossed with 1 tsp each soy, Shaoxing wine and cornstarch',
      'Broccoli, small florets, 300 g',
      'Garlic, 2 cloves; ginger, 1 tbsp; scallions, 3',
      'Sauce: 2 tbsp soy, 1 tbsp oyster sauce, 1 tbsp Shaoxing wine, 1 tsp sugar, 80 ml water, 2 tsp cornstarch',
      'Neutral oil, 2–3 tbsp; steamed rice'
    ],
    steps: [
      'Mise everything in order of use. Mix the sauce.',
      'Heat the pan until smoking and add oil. Cook the chicken in two batches until just done, then remove it.',
      'Add oil, the broccoli and a splash of water. Toss 2–3 min.',
      'Clear a spot and add the garlic, ginger and scallion whites for 15 s.',
      'Return the chicken. Pour the stirred sauce around the edge and toss until glossy.',
      'Finish with the scallion greens. Serve over rice.'
    ],
    provesSkillIds: ['stir-fry']
  }
];
