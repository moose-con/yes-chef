import type { LessonContent, Recipe } from '../types';

// MODULE 6 — Eggs: The Chef's Exam (Core)

export const M6: Record<string, LessonContent> = {
  '6.1': {
    why:
      'Eggs are the classic test of a cook. Legend says the 100 folds in a chef\'s toque stand for 100 ways to cook an egg. Boiling and poaching look simple, but they demand precise control of time and temperature, because an egg shows every mistake: the green ring, the rubbery white, the wispy poached egg. Get these right and you have the timing discipline for everything else.',
    concept: [
      'Egg white begins to set at around 62–65 °C and is firm by about 80 °C. The yolk thickens from about 65 °C and sets firm around 70 °C. Cooking an egg is choosing a point on that curve.',
      'Boiling times assume large eggs straight from the fridge, lowered into boiling water: 6 min gives a runny yolk with set white (oeuf mollet); 7 min a jammy yolk; 9–10 min a hard yolk that is still moist and bright; 12 min a fully hard yolk. Then go into ice water at once.',
      'The green-grey ring is iron sulfide. It forms when an egg is overcooked or cooled slowly. Accurate timing and an ice bath prevent it.',
      'Peeling: very fresh eggs stick. Eggs a week or more old, eggs started in boiling water (not cold) and eggs steamed all peel more cleanly.',
      'Poaching needs fresh eggs, because the whites are tighter. Strain off the loose, watery outer white through a fine strainer first, and poach at about 80–85 °C (a bare simmer) for 3–4 min. A splash of vinegar helps the white set, but it is optional if the egg is fresh and strained.'
    ],
    technique: [
      {
        heading: 'Boiled eggs by the clock',
        steps: [
          'Bring a pot of water to a rolling boil. Set up an ice bath.',
          'Lower the fridge-cold eggs in gently with a spoon. Start a timer and lower the heat to a steady simmer.',
          'Pull at your target time (6, 7, 10 or 12 min) straight into the ice bath for at least 3 min.',
          'Crack all over, then peel under a thin stream of water, starting from the wide end, where the air pocket is.'
        ]
      },
      {
        heading: 'Poached eggs',
        steps: [
          'Fill a wide pot 8 cm deep and bring it to 80–85 °C. Small bubbles should rise from the bottom without breaking hard at the surface. Add 1 tbsp of white vinegar if you like.',
          'Crack each egg into a fine-mesh strainer over a bowl and swirl 10 s to drain the watery white. Tip it into a ramekin.',
          'Stir the water gently into a slow whirlpool. Slide the egg into the center close to the surface.',
          'Poach 3–4 min. Cue: the white is fully opaque and set, and the yolk jiggles under a gentle nudge.',
          'Lift out with a slotted spoon, blot the bottom on a towel, and trim any ragged edges with a paring knife.'
        ]
      }
    ],
    proTips: [
      'The restaurant trick: poach eggs ahead, drop them into ice water, and refrigerate for up to a day. Reheat in hot (not boiling) water for 45–60 s.',
      'Steaming eggs (in a steamer basket over boiling water, same times plus about 30 s) gives the most reliable peeling.',
      'Write your stove\'s exact times on a sticky note. Altitude, egg size and pot size all shift them a little.',
      'Poach several eggs at once without a whirlpool, in water at an even, gentle 82 °C.'
    ],
    commonMistakes: [
      { mistake: 'Green ring and a chalky yolk.', fix: 'Overcooked and slow-cooled. Time it precisely and use an ice bath.' },
      { mistake: 'Shells that won\'t peel.', fix: 'The eggs were too fresh, or started in cold water. Use older eggs, start them in boiling water, or steam them.' },
      { mistake: 'Wispy, ragged poached eggs.', fix: 'Old eggs, or the loose white was not strained. Use fresh eggs and strain them.' },
      { mistake: 'Tough poached whites.', fix: 'The water was boiling. Keep it at a bare simmer, 80–85 °C.' }
    ],
    drill: 'Boil 4 eggs and pull one each at 6, 7, 10 and 12 min. Halve them and photograph them in a row. Then poach 4 eggs, two strained and two unstrained, and compare.',
    skillCheck: {
      standard: 'Your 6-minute egg has a liquid yolk and a fully set white, your 10-minute egg has no grey ring, and your poached eggs are compact and teardrop-shaped, with set whites and runny yolks.',
      pass: 'All four boil points hit, and tight poached eggs.',
      fail: 'A grey ring, undercooked whites, or wispy poached eggs.'
    },
    checklist: ['Timed boil: 6, 7, 10 and 12 min', 'Ice bath every time', 'Clean peel', 'Strained eggs for poaching', 'Poached at 80–85 °C', 'Held and reheated a poached egg'],
    relatedLessonIds: ['6.2', '4.2', '4.5', '6.5'],
    recipeIds: ['r-eggs-timing']
  },

  '6.2': {
    why:
      'A fried egg is the plainest test of pan and heat control. Pros can fry an egg to order (sunny, over easy, basted, crispy) with the white fully set and the yolk exactly how it was asked for. The skills carry straight into searing delicate fish and into the French omelet.',
    concept: [
      'Two schools. The French method uses gentle medium-low heat and butter, for a tender, pale white with no browning. The Spanish and Asian method uses very hot oil, for a puffed, lacy, crisp-edged white while the yolk stays runny.',
      'The challenge is that the thick white near the yolk sets last, while the yolk overcooks easily. Solutions: cover the pan to steam the top, baste the white with hot fat, or flip.',
      'Styles: sunny-side up (not flipped, the top set by lid or baste); over easy (flipped, the yolk fully runny); over medium (the yolk jammy); over hard (the yolk set); basted (not flipped, hot fat spooned over until the yolk is veiled white).',
      'Pan: a nonstick, or a well-seasoned carbon-steel or cast-iron pan. Crack the egg into a ramekin first, so you never break a yolk or drop a shell into hot fat.'
    ],
    technique: [
      {
        heading: 'Basted egg (French style)',
        steps: [
          'Melt 15 g of butter in a small nonstick pan over medium-low until foaming but not browning.',
          'Slide the egg in from a ramekin. Season the white with salt.',
          'Cook 2 min until the bottom white is set. Tilt the pan and spoon the foaming butter over the thick white near the yolk, about 1 min.',
          'Cue: no clear, jelly-like white remains, and the yolk is glossy with a thin veil. Slide it onto the plate.'
        ]
      },
      {
        heading: 'Crispy olive-oil egg',
        steps: [
          'Heat 3 tbsp of olive oil in a small pan over medium-high until shimmering.',
          'Slide the egg in. It will bubble and puff immediately, so stand back.',
          'Tilt the pan and spoon the hot oil over the white for 45–60 s, until the edges are brown and lacy and the white is puffed and set.',
          'Lift out, drain briefly, and season with flaky salt.'
        ]
      },
      {
        heading: 'Over easy',
        steps: [
          'Cook as for a basted egg until the white is mostly set.',
          'Slide a thin spatula fully under the egg and flip gently, lowering it close to the pan. Cook 15–20 s, then flip back onto the plate.'
        ]
      }
    ],
    proTips: [
      'Salt the white, not the yolk. Salt leaves pale spots on a yolk.',
      'Use a small pan, about 15 cm, for one or two eggs. The white stays thick instead of spreading thin and overcooking.',
      'Room-temperature eggs cook more evenly.',
      'For a diner flip, practice the wrist motion with a slice of bread in a cold pan.'
    ],
    commonMistakes: [
      { mistake: 'Runny, clear white around the yolk.', fix: 'Not basted or covered. Spoon fat over it, or cover for 30–60 s.' },
      { mistake: 'Rubbery, browned bottom (when you wanted French style).', fix: 'The heat was too high. Use medium-low and butter.' },
      { mistake: 'Broken yolk.', fix: 'Cracked straight into the pan, or flipped from too high. Use a ramekin and a low, gentle flip.' }
    ],
    drill: 'Cook four eggs in a row: basted, sunny-side up with a lid, over easy, and crispy olive oil. Plate them side by side.',
    skillCheck: {
      standard: 'Each egg matches its style: whites fully set with no clear jelly, the yolk as specified, no broken yolks, and color correct (pale for French, lacy brown for crispy).',
      pass: 'All four styles hit.',
      fail: 'Any egg with unset white, a broken yolk, or the wrong yolk.'
    },
    checklist: ['Basted', 'Sunny-side up', 'Over easy', 'Crispy olive oil', 'Cracked into a ramekin every time', 'Salted the white only'],
    relatedLessonIds: ['6.1', '6.3', '5.1'],
    recipeIds: ['r-fried-eggs-four-ways'],
    demo: 'Four eggs, four styles: basted, sunny, over easy and crispy.'
  },

  '6.3': {
    why:
      'The French omelet is the classic test of a cook. Chefs have famously hired cooks on the strength of one. It takes about 90 seconds and has nowhere to hide: it should be smooth, pale yellow with no browning, rolled into a neat cylinder, with a soft, custardy (baveuse) center. Getting it requires heat control, fast hands and pan technique all at once.',
    concept: [
      'A French omelet is three eggs cooked fast in butter while being stirred and shaken. The constant movement creates tiny, creamy curds before the bottom sets into a smooth skin. Then the omelet is rolled, not folded in half.',
      'There must be no browning at all. Browning means the heat was too high or it cooked too long. An American diner omelet is folded and lightly browned; this is a different thing.',
      'Baveuse means "slobbery". The center should still be soft and slightly runny when it is rolled, and it finishes cooking from its own heat on the plate.',
      'The pan should be a 20 cm nonstick or a very well-seasoned carbon-steel omelet pan. A pan that is too big gives a thin, dry omelet.'
    ],
    technique: [
      {
        heading: 'The French omelet',
        steps: [
          'Beat 3 eggs with a pinch of salt until completely uniform, with no streaks of white (strain them for perfection). Have 15 g of butter, a rubber spatula and a warm plate ready.',
          'Heat a 20 cm nonstick pan over medium heat. Add the butter. When it foams and the foam just begins to subside, with no browning, pour in the eggs.',
          'Immediately stir quickly with the spatula in small circles while shaking the pan back and forth with your other hand, for 20–30 s. Cue: small, creamy curds, like loose scrambled eggs, still wet on top.',
          'Stop stirring. Smooth the curds into an even layer and let the bottom set 5–10 s.',
          'Tilt the pan away from you. With the spatula, roll the near third of the omelet over toward the center.',
          'Slide the omelet to the far edge of the pan. Hold the plate against that edge and tip the pan so the omelet rolls out onto the plate seam-side down, as a neat cylinder.',
          'Rub the top with a little cold butter for shine. Optionally, garnish with chopped chives.'
        ]
      }
    ],
    proTips: [
      'Do the whole thing in under 90 seconds from pour to plate. If it takes longer, the heat is too low.',
      'Practice the roll with two eggs, a dozen times. Speed comes from repetition, not reading.',
      'Fillings (fines herbes, gruyère, sautéed mushrooms) go in just before rolling, along the center, and must be hot and small.',
      'Keep a dedicated omelet pan that never sees high heat or metal tools.'
    ],
    commonMistakes: [
      { mistake: 'Brown spots.', fix: 'Too hot, or the butter had browned. Pour when the foam just subsides, and keep the heat at medium.' },
      { mistake: 'Large, rubbery curds.', fix: 'Not stirred fast enough or long enough. Stir quickly and shake from the first second.' },
      { mistake: 'Dry center.', fix: 'Cooked too long before rolling. Roll while the top is still wet.' },
      { mistake: 'Torn, messy roll.', fix: 'The bottom skin was not set, or the pan was the wrong size. Let it set 5–10 s, and use a 20 cm pan.' }
    ],
    drill: 'Make 3 omelets in a row (a dozen eggs over a week). Photograph each and note the time from pour to plate.',
    skillCheck: {
      standard: 'Your omelet is pale yellow with no brown, smooth-skinned, rolled into a neat cylinder, and soft and custardy inside when cut. It took under 90 s from pour to plate.',
      pass: 'Pale, smooth, rolled, baveuse, and under 90 s.',
      fail: 'Any browning, large or dry curds, or a torn or folded omelet.'
    },
    checklist: ['Eggs fully beaten', 'Butter foam just subsiding', 'Stirred and shook for small curds', 'Set the bottom 5–10 s', 'Rolled onto the plate seam-side down', 'Under 90 s', 'Three attempts logged'],
    relatedLessonIds: ['6.2', '6.4', '1.2'],
    recipeIds: ['r-french-omelet']
  },

  '6.4': {
    why:
      'Most people cook scrambled eggs hot and fast, getting dry, rubbery lumps. The pro version is low and slow: small, creamy curds that hold together like a loose custard. It takes the same 5 minutes as the bad kind. It is a lesson in gentle heat and in pulling food before it looks done.',
    concept: [
      'Egg proteins tighten and squeeze out water as they heat. Fast, high heat makes big, tight curds weeping water. Low, gentle heat with constant stirring makes small, tender curds that hold their moisture.',
      'Pull the eggs early. Carryover keeps cooking them on the plate, so stop when they are slightly looser than you want.',
      'Stopping the cooking: a spoonful of crème fraîche or a cube of cold butter at the end cools the eggs and enriches them.',
      'Salt the eggs about 15 minutes before cooking. Salt partly dissolves the proteins and keeps the curds tender and moist. Salting right before cooking can make them slightly watery.'
    ],
    technique: [
      {
        heading: 'Soft-scrambled eggs',
        steps: [
          'Beat 3–4 eggs with a pinch of salt and let them sit 15 min.',
          'Put the eggs and 15 g of butter into a cold nonstick pan or small saucepan. Set it over medium-low heat.',
          'Stir constantly with a rubber spatula, scraping the bottom and sides in figure-eights. Cue: no part of the egg sits still on the bottom long enough to brown or set into a sheet.',
          'When the first curds form (2–3 min), lift the pan off the heat for 10–15 s while still stirring, then return it. Repeat. This on-off method keeps the eggs from overcooking.',
          'Cue: soft, glossy, small curds that hold together and still look a little wet. Pull them now.',
          'Off the heat, stir in 1 tbsp of crème fraîche or cold butter. Season with pepper and chives. Serve right away on warm toast.'
        ]
      }
    ],
    proTips: [
      'Use a saucepan for the creamiest curds, because the sides keep the eggs together.',
      'The whole process should take 4–6 minutes. If it takes 1 minute, the heat was too high.',
      'Warm the plate. Cold plates seize soft eggs.',
      'Add cheese (gruyère or comté) at the very end, off the heat, if you add any.'
    ],
    commonMistakes: [
      { mistake: 'Dry, rubbery curds.', fix: 'The heat was too high, or they were cooked until "done" in the pan. Use low heat, and pull them while still wet.' },
      { mistake: 'Watery plate.', fix: 'Overcooked: the proteins squeezed out their water. Pull earlier, and salt ahead.' },
      { mistake: 'Brown spots.', fix: 'The pan was too hot or not stirred. Use medium-low and constant stirring.' }
    ],
    drill: 'Make two batches side by side: one fast on high heat and one low and slow with the on-off method. Taste and compare the curd size and moisture.',
    skillCheck: {
      standard: 'Your eggs are small-curd, glossy and custardy, with no browning and no weeping on the plate after 1 minute.',
      pass: 'Creamy small curds, no browning, no weeping.',
      fail: 'Large, dry or brown curds, or water pooling.'
    },
    checklist: ['Salted 15 min ahead', 'Started in a cold pan, medium-low heat', 'Constant stirring', 'On-off heat method', 'Pulled while still wet', 'Finished with crème fraîche or butter', 'Fast vs slow comparison'],
    relatedLessonIds: ['6.3', '6.5', '10.2'],
    recipeIds: ['r-soft-scramble']
  },

  '6.5': {
    why:
      'Egg emulsions (hollandaise, béarnaise, mayonnaise, aioli) are where eggs meet sauce work. They are notorious for breaking, and that is exactly why chefs use them to test cooks. Once you understand why an emulsion holds or breaks, you can make one confidently and rescue one calmly. That turns the most feared sauce into an everyday tool.',
    concept: [
      'An emulsion is two liquids that don\'t normally mix, fat and water, held together as tiny droplets. Egg yolk supplies lecithin, an emulsifier that coats each droplet of fat so it stays suspended in the watery part (lemon juice, vinegar, water). Mustard helps too.',
      'There are two families. Cold emulsions (mayonnaise, aioli) are yolk plus oil at room temperature. Warm emulsions (hollandaise, béarnaise) are yolks cooked gently into a thick foam (a sabayon) with butter whisked in.',
      'Why emulsions break: fat added too fast (the yolk cannot coat it all), the wrong temperature (too hot scrambles the yolk, too cold sets the butter), or too much fat for the yolk.',
      'For hollandaise, the yolks thicken safely at about 60–70 °C. Above about 75 °C they scramble. Clarified butter should be warm, around 55–60 °C. Hold the finished sauce warm (about 60 °C), not hot, and use it within about 90 minutes.',
      'Béarnaise is hollandaise made with a reduction of white wine vinegar, shallot, tarragon and peppercorn instead of lemon, finished with chopped tarragon and chervil.',
      'The rescue: put a fresh yolk (or 1 tbsp of warm water) in a clean bowl, and whisk the broken sauce into it a few drops at a time. The emulsion re-forms.'
    ],
    technique: [
      {
        heading: 'Hollandaise (classic, by hand)',
        steps: [
          'Clarify 200 g of butter: melt it gently, skim off the foam, and pour the golden fat off the milky solids. Keep it warm, about 55–60 °C.',
          'Put a heatproof bowl over a pot of barely simmering water, without the bowl touching the water.',
          'In the bowl, whisk 3 yolks with 2 tbsp of water and 1 tbsp of lemon juice. Whisk constantly over the heat for 2–4 min, lifting the bowl off whenever it gets too hot. Cue: pale, tripled in volume, thick enough that the whisk leaves trails that hold (the ribbon stage).',
          'Off the heat, set the bowl on a damp towel so it doesn\'t spin. Whisk in the warm butter a few drops at first, then in a thin stream, until thick and glossy.',
          'Season with salt, a pinch of cayenne and more lemon to taste. It should be pourable but coat a spoon. Thin it with a few drops of warm water if needed.'
        ]
      },
      {
        heading: 'Mayonnaise (hand mixer or whisk)',
        steps: [
          'In a bowl, combine 1 room-temperature yolk, 1 tsp Dijon, 1 tsp lemon juice or vinegar and a pinch of salt.',
          'With the hand mixer on medium (or a whisk), add 200 ml of neutral oil drop by drop for the first 50 ml, until it thickens.',
          'Then stream in the rest slowly. Adjust with lemon and salt. For aioli, start with 1 garlic clove crushed to a paste with salt, and use half olive oil, half neutral oil.'
        ]
      },
      {
        heading: 'Rescue a broken emulsion',
        steps: [
          'Put a fresh yolk (or 1 tbsp warm water, for a slightly broken sauce) in a clean bowl.',
          'Whisk the broken sauce in, a teaspoon at a time, until it re-emulsifies. Then add the rest in a thin stream.'
        ]
      }
    ],
    proTips: [
      'The stick-blender method makes hollandaise in 2 minutes. Put the yolks, lemon and water in a tall cup, then blend while pouring in hot (about 85 °C) melted butter. You have a hand mixer, which also works for mayo. The hand method above builds the feel.',
      'Hold hollandaise in a warmed thermos for service. It stays perfect for over an hour.',
      'Extra-virgin olive oil can turn bitter when mechanically blended. Whisk it in by hand, or use half neutral oil.',
      'Food safety: hollandaise sits at a warm temperature, so make it close to serving, and discard leftovers.'
    ],
    commonMistakes: [
      { mistake: 'Scrambled yolks in the hollandaise.', fix: 'The bowl got too hot. Lift it off the heat often, and keep the water barely simmering.' },
      { mistake: 'Sauce broke and went oily.', fix: 'The butter was added too fast, or the sauce was too hot or too cold. Rescue it with a fresh yolk, drop by drop.' },
      { mistake: 'Mayonnaise won\'t thicken.', fix: 'The oil went in too fast at the start, or the yolk was cold. Use a room-temperature yolk and add the oil drop by drop at first.' },
      { mistake: 'Too thick, or gloopy.', fix: 'Thin with a few drops of warm water or lemon.' }
    ],
    drill: 'Make a hollandaise by hand. Deliberately break a small portion (add butter too fast), then rescue it. Make a mayonnaise with the hand mixer and turn half into aioli. Serve the hollandaise as eggs Benedict with your 6.1 poached eggs.',
    skillCheck: {
      standard: 'Your hollandaise is glossy, smooth, pale yellow and holds on a spoon without separating. Your mayonnaise is thick and stable. You rescued a broken sauce successfully.',
      pass: 'A stable hollandaise, stable mayo and a successful rescue.',
      fail: 'A grainy, scrambled or oily sauce, or a failed rescue.'
    },
    checklist: ['Clarified butter', 'Sabayon to ribbon stage', 'Hollandaise mounted', 'Broke and rescued a sauce', 'Mayonnaise with the hand mixer', 'Aioli', 'Eggs Benedict served'],
    relatedLessonIds: ['6.1', '2.3', '10.3', '12.1'],
    recipeIds: ['r-hollandaise-benedict']
  }
};

export const M6_RECIPES: Recipe[] = [
  {
    id: 'r-fried-eggs-four-ways',
    name: 'Fried eggs four ways on toast',
    cuisine: 'French',
    techniques: ['fry', 'baste'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'easy',
    timeMinutes: 20,
    yield: '4 eggs (2 servings)',
    protein: 'egg',
    ingredients: ['Eggs, 4, cracked one at a time into a ramekin', 'Butter, 30 g', 'Olive oil, 3 tbsp', 'Toast, 2 slices; flaky salt; pepper'],
    steps: [
      'Basted: 15 g butter foaming over medium-low. Slide in an egg, set the bottom 2 min, then spoon the butter over the thick white until no jelly remains.',
      'Sunny-side up: same pan and heat. Cover with a lid 30–60 s until the top white turns opaque.',
      'Over easy: cook until the white is mostly set, flip gently close to the pan, 15–20 s, and flip back.',
      'Crispy: 3 tbsp olive oil shimmering over medium-high. Slide in an egg and spoon the oil over it 45–60 s, until the edges are lacy and brown.',
      'Plate side by side on toast. Salt the whites only.'
    ],
    provesSkillIds: ['fry-egg']
  },
  {
    id: 'r-eggs-timing',
    name: 'Eggs by the clock: soft, jammy, hard and poached',
    cuisine: 'French',
    techniques: ['boil', 'poach'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'easy',
    timeMinutes: 25,
    yield: '8 eggs',
    protein: 'egg',
    ingredients: ['Large eggs, 8 (fresh ones for poaching)', 'Ice bath', 'White vinegar, 1 tbsp (optional)', 'Toast soldiers, flaky salt'],
    steps: [
      'Boil: lower 4 fridge-cold eggs into boiling water and simmer. Pull one each at 6, 7, 10 and 12 min into the ice bath.',
      'Peel from the wide end under running water. Halve them and compare.',
      'Poach: bring water to 80–85 °C. Strain each egg in a fine sieve, then tip it into a ramekin.',
      'Swirl the water gently, slide the egg into the center, and poach 3–4 min until the white is set and the yolk jiggles.',
      'Blot on a towel, trim, and serve on toast with flaky salt.'
    ],
    provesSkillIds: ['boil-egg', 'poach-egg']
  },
  {
    id: 'r-french-omelet',
    name: 'French omelet with fines herbes',
    cuisine: 'French',
    techniques: ['omelet'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    difficulty: 'medium',
    timeMinutes: 5,
    yield: '1 omelet',
    protein: 'egg',
    ingredients: ['Large eggs, 3', 'Salt, a pinch', 'Butter, 15 g plus a little to finish', 'Chives, parsley, tarragon and chervil, finely chopped, 1 tbsp'],
    steps: [
      'Beat the eggs with salt until completely uniform. Warm a plate.',
      'Heat a 20 cm nonstick pan over medium. Add the butter, and pour the eggs in as the foam just subsides.',
      'Stir quickly in small circles while shaking the pan, 20–30 s, until there are small, creamy curds.',
      'Smooth into an even layer and let the bottom set 5–10 s. Scatter the herbs.',
      'Tilt, roll the near third over, slide the omelet to the far edge, and roll it out onto the plate seam-side down.',
      'Rub the top with butter. Serve immediately.'
    ],
    provesSkillIds: ['french-omelet']
  },
  {
    id: 'r-soft-scramble',
    name: 'Soft-scrambled eggs with crème fraîche and chives',
    cuisine: 'French',
    techniques: ['scramble'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 20,
    yield: '1–2 servings',
    protein: 'egg',
    ingredients: ['Large eggs, 4', 'Salt, a pinch, 15 min ahead', 'Butter, 15 g', 'Crème fraîche, 1 tbsp', 'Chives, black pepper, warm toast'],
    steps: [
      'Beat the eggs with salt and rest 15 min.',
      'Put the eggs and butter in a cold saucepan over medium-low heat.',
      'Stir constantly in figure-eights. Once curds form, use the on-off heat method.',
      'Pull while the curds are still glossy and a little wet.',
      'Stir in the crème fraîche off the heat. Add pepper and chives, and serve on warm toast.'
    ],
    provesSkillIds: ['scramble']
  },
  {
    id: 'r-hollandaise-benedict',
    name: 'Hollandaise and eggs Benedict',
    cuisine: 'French',
    techniques: ['emulsion', 'poach'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    difficulty: 'hard',
    timeMinutes: 40,
    yield: '2 servings',
    protein: 'egg',
    ingredients: [
      'Butter, 200 g, clarified and kept warm (55–60 °C)',
      'Egg yolks, 3; water, 2 tbsp; lemon juice, 1 tbsp plus to taste',
      'Salt, cayenne',
      'Fresh eggs, 4, for poaching',
      'English muffins, 2, split and toasted; Canadian bacon or good ham, 4 slices'
    ],
    steps: [
      'Clarify the butter and keep it warm.',
      'Whisk the yolks, water and lemon over barely simmering water to the ribbon stage, lifting the bowl off often.',
      'Off the heat, on a damp towel, whisk in the warm butter, drop by drop, then in a thin stream.',
      'Season with salt, cayenne and lemon. Hold in a warm thermos.',
      'Poach the eggs (see 6.1). Warm the ham in a pan.',
      'Build muffin, ham and egg, and spoon the hollandaise over.'
    ],
    provesSkillIds: ['emulsion', 'poach-egg']
  }
];
