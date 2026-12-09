import type { LessonContent, Recipe } from '../types';

// MODULE 12 — The World Road (Advanced)
// Each branch: a few signature techniques + one signature dish, built on the French spine.

export const M12: Record<string, LessonContent> = {
  '12.1': {
    why:
      'Before branching out, you consolidate the spine. A bistro plate is several Module 1–11 skills on one plate under real timing pressure: a seared steak (5.1), an emulsion sauce (6.5), a vegetable (4.1), double-fried potatoes and a clean plate (11.1). Steak frites with béarnaise is the bistro classic, and it proves you can run the French kitchen end to end.',
    concept: [
      'A bistro plate is honest, generous and technically precise: one protein, one sauce, one starch, one green, no fuss. Every element has to be right because there is nowhere to hide.',
      'Frites are fried twice. First at 150–160 °C for 5–6 min to cook them through (the blanch), then rest, then at 180–190 °C for 2–3 min to crisp and brown. The first fry gelatinizes the starch inside, and the second dries and crisps the outside. A single fry gives limp or raw fries.',
      'Rinse cut potatoes in cold water to remove surface starch (it makes them stick and brown unevenly), then dry them thoroughly. Water and hot oil are dangerous together.',
      'Deep-frying safety: use a heavy, deep pot filled no more than a third full with oil, clip on a thermometer, lower food in gently with a spider, keep a lid and a sheet pan within reach, and never use water on an oil fire (1.7). Let the oil cool completely before moving it.',
      'Béarnaise is hollandaise (6.5) made with a reduction of white-wine vinegar, white wine, shallot, tarragon stems and crushed peppercorns, finished with chopped tarragon and chervil.',
      'Timing (11.3): fries are blanched ahead (hold-able), béarnaise is held in a thermos, and the steak and the second fry are à la minute.'
    ],
    technique: [
      {
        heading: 'Frites (double-fried)',
        steps: [
          'Cut 800 g of russet potatoes into 1 cm batons. Rinse in cold water until it runs clear, then dry them completely on towels.',
          'Heat 2 L of neutral oil in a heavy, deep pot (no more than a third full) to 155 °C.',
          'Fry in batches for 5–6 min, until cooked through and soft but pale. Drain on a rack. Rest at least 20 min (or refrigerate up to a day).',
          'At service, heat the oil to 185 °C. Fry in batches 2–3 min until deep golden and crisp. Drain and salt immediately.'
        ]
      },
      {
        heading: 'Béarnaise',
        steps: [
          'Reduce 60 ml white-wine vinegar, 60 ml white wine, 1 minced shallot, tarragon stems and 5 crushed peppercorns to about 2 tbsp. Strain.',
          'Use this reduction in place of the lemon and water in the 6.5 hollandaise method: 3 yolks plus the reduction, whisked to a ribbon, then 200 g of warm clarified butter.',
          'Finish with 1 tbsp of chopped tarragon and chervil. Hold it in a thermos.'
        ]
      },
      {
        heading: 'Assemble and plate',
        steps: [
          'Sear the steak (5.1) and rest it. While it rests, do the second fry.',
          'Plate: steak at 6 o\'clock (sliced or whole), frites piled at 10, a watercress salad or blanched beans at 2, béarnaise in a ramekin or beside the steak. Wipe the rim.'
        ]
      }
    ],
    proTips: [
      'Refrigerate the blanched fries overnight. The drier surface gives an even crispier second fry.',
      'Strain and save frying oil once or twice for more frying. Discard it when it darkens or smells off.',
      'Season fries in a large bowl the second they leave the oil, so the salt sticks.',
      'Run this plate as a timed service rehearsal using your 11.3 timeline.'
    ],
    commonMistakes: [
      { mistake: 'Limp, greasy fries.', fix: 'They were fried once, the oil was too cool, or the pot was crowded. Fry twice at 155 °C then 185 °C, in small batches.' },
      { mistake: 'Dark outside, raw inside.', fix: 'They went straight into hot oil. The first fry at 155 °C cooks the inside.' },
      { mistake: 'Spattering, dangerous oil.', fix: 'Wet potatoes, or an overfull pot. Dry them thoroughly and fill the pot a third full at most.' },
      { mistake: 'Béarnaise broke.', fix: 'See 6.5: control the heat, add the butter slowly, and rescue with a fresh yolk.' }
    ],
    drill: 'Cook steak frites with béarnaise for two, from a written timeline. Plate using the bistro clock.',
    skillCheck: {
      standard: 'The steak is on target with an even crust, the frites are crisp outside and fluffy inside, the béarnaise is stable and tarragon-bright, the plate is clean and balanced, and it went out on your planned time.',
      pass: 'Every element right, and on time.',
      fail: 'Any one element failed (limp fries, broken sauce, steak off target), or more than 10 min late.'
    },
    checklist: ['Fries rinsed and dried', 'First fry at 155 °C', 'Béarnaise reduction', 'Béarnaise held in a thermos', 'Steak seared and rested', 'Second fry at 185 °C', 'Plated on the clock', 'Served on the timeline'],
    relatedLessonIds: ['5.1', '6.5', '11.1', '11.3', '1.7'],
    recipeIds: ['r-steak-frites-bearnaise', 'r-steak-au-poivre']
  },

  '12.2': {
    why:
      'Italian cooking is about restraint: a handful of excellent ingredients and perfect technique. Carbonara has five ingredients and no cream, and it is one of the most demanding dishes in this course. The sauce is an egg emulsion made by residual heat and pasta water alone (6.5 meets 7.3). Get it silky instead of scrambled, and you understand Italian cooking.',
    concept: [
      'Less is more. An Italian dish rarely has more than five or six ingredients. Quality and technique carry it, and adding more usually makes it worse.',
      'Ingredients are specific. Guanciale (cured pork cheek) renders a sweeter, more silky fat than bacon or pancetta. Pecorino Romano gives the sharp, salty bite (often cut with some parmigiano). Use plenty of black pepper, freshly cracked and toasted in the fat.',
      'Carbonara\'s sauce is egg yolk (plus a whole egg), cheese and fat, emulsified with starchy pasta water. Egg yolk thickens at about 65–70 °C and scrambles above about 75 °C. The pan must be off the heat when the eggs go in.',
      'Mantecare (7.3): the pasta finishes in the pan with the fat and pasta water. The vigorous tossing builds the emulsion.',
      'The building blocks of Italian cooking: soffritto (a slowly cooked onion, carrot and celery base, the Italian mirepoix), battuto (a pounded or chopped fat-and-aromatic base), gremolata (11.2), and pasta water as an ingredient.'
    ],
    technique: [
      {
        heading: 'Spaghetti alla carbonara',
        steps: [
          'Cut 150 g of guanciale into 1 cm × 5 mm strips. Grate 60 g pecorino and 20 g parmigiano finely. Whisk with 4 yolks and 1 whole egg, plus lots of black pepper, into a thick paste.',
          'Put 250 g spaghetti or rigatoni into 3 L of boiling water lightly salted at about 0.7% (the cheese and guanciale are salty).',
          'Meanwhile, render the guanciale in a wide pan over medium-low, starting cold, for 8–10 min, until the fat is translucent and the edges are crisp but the centers are still chewy. Add 1 tsp of cracked pepper for the last 30 s.',
          'Turn off the heat under the guanciale. Pull the pasta 1 min early and move it into the pan with a ladle of pasta water. Toss to coat it in fat.',
          'Let the pan cool for 30–60 s, so it is hot but not sizzling. Add the egg-cheese mixture and toss and stir vigorously, adding splashes of pasta water. Cue: a glossy, creamy sauce that coats every strand, with no curds and no runny egg.',
          'If it is too thin, return it to the lowest heat for a few seconds while tossing. If it is too thick, add water. Serve immediately with more pecorino and pepper.'
        ]
      }
    ],
    proTips: [
      'Temper the egg mixture with a spoonful of pasta water before adding it. It makes scrambling less likely.',
      'Use a bowl instead of the pan if you are nervous: toss the pasta, fat and eggs in a warmed bowl. It is gentler heat.',
      'There is no cream, garlic or peas in a Roman carbonara. Learn the original first.',
      'This sauce waits for nothing. Plates warm, diners seated, then toss.'
    ],
    commonMistakes: [
      { mistake: 'Scrambled egg bits.', fix: 'The pan was too hot. Take it off the heat, cool it 30–60 s, and toss constantly.' },
      { mistake: 'Runny, raw-egg sauce.', fix: 'Too much water, or too cool. Toss over the lowest heat for a few seconds.' },
      { mistake: 'Too salty.', fix: 'The pasta water was salted at full strength. Use about 0.7%, because the cheese and pork bring salt.' },
      { mistake: 'Chewy, fatty pork.', fix: 'Not rendered. Start it cold and render slowly until translucent and crisp-edged.' }
    ],
    drill: 'Make carbonara for two. Then cook a second Italian dish from your earlier lessons (aglio e olio, or tagliatelle with butter and parmesan) and compare the restraint in each.',
    skillCheck: {
      standard: 'Your carbonara is glossy and creamy with no scrambled bits and no runny egg, the guanciale is crisp-edged and rendered, the seasoning is balanced (not over-salty) and the pasta is al dente.',
      pass: 'Silky emulsion, rendered pork, balanced, al dente.',
      fail: 'Scrambled, runny, too salty, or limp pork.'
    },
    checklist: ['Guanciale rendered from cold', 'Egg-cheese paste with pepper', 'Pasta water at about 0.7% salt', 'Pan off the heat and cooled', 'Tossed with pasta water', 'No scrambling', 'Served immediately'],
    relatedLessonIds: ['7.3', '6.5', '7.2', '7.4'],
    recipeIds: ['r-carbonara', 'r-tagliatelle', 'r-aglio-olio']
  },

  '12.3': {
    why:
      'Japanese cooking is the art of subtraction: pristine ingredients, precise knife work, clean umami from dashi (2.6) and perfectly cooked rice. Tempura is the technique showcase. A batter so light it shatters, fried at exact temperatures, teaches how gluten, cold and minimal mixing create crispness, the opposite of bread (8.3).',
    concept: [
      'Rice is the center of the Japanese meal. For short-grain rice: rinse it until the water runs nearly clear (removing surface starch, so it isn\'t gummy), soak 30 min, cook with about 1.1–1.2 parts water to 1 part rice by volume, rest 10–15 min covered, then fluff gently with a paddle.',
      'Tempura batter: low-protein flour (cake flour, or half all-purpose and half cornstarch), ice-cold water (or sparkling water), and optionally an egg yolk. Mix minimally with chopsticks: lumps are good, because overmixing develops gluten and makes a heavy, bready coating.',
      'Frying temperature: 170–180 °C. Vegetables go in at 170 °C and shrimp at 180 °C. Fry a few pieces at a time, so the oil temperature doesn\'t crash. Lift them out when the batter is pale gold and crisp. Tempura is not browned.',
      'Tentsuyu dipping sauce is dashi, soy and mirin at about 4:1:1, warmed, with grated daikon and ginger.',
      'Knife work: Japanese knives are thin and hard. They are used with push and pull slicing cuts, not rocking. Precise cuts are part of the flavor.'
    ],
    technique: [
      {
        heading: 'Vegetable and shrimp tempura',
        steps: [
          'Prep: peel and devein 8 large shrimp, leaving the tails on. Make 4 shallow cuts on the belly and press them flat so they stay straight. Slice sweet potato and kabocha 5 mm thick, and halve shiitake. Pat everything dry and dust it lightly with flour.',
          'Heat 1.5 L of oil (no more than a third of a deep pot) to 170 °C, with a thermometer clipped on.',
          'Make the batter only now: in a bowl set over ice, lightly beat 1 egg yolk with 200 ml of ice water. Add 120 g cake flour (or 60 g flour and 60 g cornstarch). Stir 5–10 times with chopsticks. Lumps and dry streaks are fine.',
          'Dip the vegetables and fry 4–5 pieces at a time for 1.5–3 min, until crisp and pale gold. Drain on a rack.',
          'Raise the oil to 180 °C. Dip the shrimp by the tail and fry 1.5–2 min.',
          'Serve immediately with warm tentsuyu (dashi, soy and mirin at 4:1:1), grated daikon and ginger, and steamed rice.'
        ]
      },
      {
        heading: 'Japanese rice (pot method)',
        steps: [
          'Rinse 300 g of short-grain rice, swirling and draining 4–5 times until the water is nearly clear. Soak 30 min, then drain.',
          'Cook in a heavy pot with 360 ml water. Bring to a boil, then cover, lower to the minimum, and cook 12–13 min. Turn off the heat and rest it 10–15 min with the lid on.',
          'Fluff with a paddle using a cutting motion.'
        ]
      }
    ],
    proTips: [
      'Keep the batter cold. Set the bowl in a larger bowl of ice. Warm batter turns heavy.',
      'Make batter in small batches as you go. It thickens and develops gluten as it sits.',
      'Skim stray bits of batter (tenkasu) from the oil between batches, and save them for udon or rice bowls.',
      'Serve tempura within a minute or two of frying. It doesn\'t hold.'
    ],
    commonMistakes: [
      { mistake: 'Heavy, bready coating.', fix: 'Overmixed or warm batter. Mix minimally with ice water and low-protein flour.' },
      { mistake: 'Greasy tempura.', fix: 'The oil was too cool, or the pot crowded. Hold 170–180 °C and fry a few at a time.' },
      { mistake: 'Batter slides off.', fix: 'Wet ingredients. Pat them dry and dust with flour before battering.' },
      { mistake: 'Gummy rice.', fix: 'Not rinsed, or too much water. Rinse until clear and use 1.1–1.2× water.' }
    ],
    drill: 'Make dashi (2.6), tentsuyu, a pot of rice and a vegetable and shrimp tempura. Fry one piece in overmixed batter as a comparison.',
    skillCheck: {
      standard: 'Your tempura is light, lacy, crisp and pale gold with no greasiness, the shrimp are straight and juicy, the rice is glossy with distinct grains, and the tentsuyu is balanced.',
      pass: 'Light, crisp, non-greasy tempura and good rice.',
      fail: 'Heavy, greasy or soggy tempura, or gummy rice.'
    },
    checklist: ['Rice rinsed, soaked and rested', 'Ingredients dried and dusted', 'Oil at 170 then 180 °C', 'Cold, lumpy batter mixed last', 'Fried in small batches', 'Tentsuyu at 4:1:1', 'Overmixed comparison'],
    relatedLessonIds: ['2.6', '1.4', '12.1', '1.7'],
    recipeIds: ['r-tempura', 'r-kombu-shiitake-dashi']
  },

  '12.4': {
    why:
      'Mexican cooking is one of the world\'s great cuisines, built on corn transformed by nixtamalization into masa. A fresh, hot tortilla from your own press is a revelation compared to the store-bought kind, and you own the tortilla press, so this is a core lesson. Add salsas built from charred tomatoes and toasted dried chiles, and you have the foundation of the cuisine.',
    concept: [
      'Masa is corn that has been nixtamalized: cooked and soaked in an alkaline solution (cal, or calcium hydroxide), then ground. This ancient process loosens the hulls, makes the nutrients available and lets the dough hold together. Masa harina is dried masa, reconstituted with water. Maseca is common; brands like Bob\'s Red Mill and Masienda have more flavor.',
      'Hydration is everything. The dough should feel like soft modeling clay: moist, smooth and not sticky. When you press a ball, the edges should not crack. If they crack, add water.',
      'Cook on a dry, hot comal or cast-iron pan (about 200–230 °C surface). The classic flip sequence: about 30 s on the first side, flip and cook 45–60 s, then flip back. It should puff (inflar), which means a perfectly hydrated tortilla.',
      'Stack hot tortillas in a towel or tortilla warmer. They steam each other soft and pliable.',
      'Salsa families: fresh or raw (pico de gallo), cooked or roasted (charred tomatoes, chiles, onion and garlic on the comal, blended), and dried-chile salsas (dried chiles toasted briefly, rehydrated, blended). Toasting dried chiles takes seconds. Burnt chiles are bitter.'
    ],
    technique: [
      {
        heading: 'Corn tortillas',
        steps: [
          'Mix 250 g masa harina, ½ tsp salt and about 330–360 ml of warm water. Knead 1–2 min into a soft dough. Cover and rest 15–30 min.',
          'Test: press a small ball flat between your palms. If the edges crack, knead in a tablespoon of water and test again.',
          'Divide into 30–35 g balls (about 14) and keep them covered with a damp towel.',
          'Heat a cast-iron pan or comal over medium-high for 5 min.',
          'Line the press with two pieces cut from a zip-top bag. Press a ball to about 2 mm, about 13–14 cm across. Peel off the top plastic, flip the tortilla onto your palm, and peel off the second sheet.',
          'Lay it on the comal: 30 s until the edges lift, flip, 45–60 s until spotted, flip back, and press gently with a towel. It should puff. Stack in a towel-lined basket.'
        ]
      },
      {
        heading: 'Salsa roja asada',
        steps: [
          'Char 4 plum tomatoes, ½ onion, 2 unpeeled garlic cloves and 1–2 serranos or jalapeños on the dry comal, turning, until blackened in spots and soft, 10–15 min. Peel the garlic.',
          'Toast 2 dried guajillo chiles (stemmed and seeded) on the comal 10–20 s per side, just until fragrant and pliable, and soak them in hot water for 15 min.',
          'Blend everything with a pinch of salt and a squeeze of lime to a coarse sauce. Taste and adjust the salt, lime and heat (10.1).'
        ]
      }
    ],
    proTips: [
      'Weigh the dough balls for even tortillas, the 1.3 habit.',
      'If the tortillas are stiff, the dough is too dry or the comal too cool. If they stick to the plastic, it is too wet.',
      'Frying the blended salsa in a little hot oil for 5 min (sazonar) deepens and thickens it, the Mexican kitchen\'s finishing technique.',
      'Make extra masa for sopes, gorditas or tamales.'
    ],
    commonMistakes: [
      { mistake: 'Cracked edges when pressed.', fix: 'The dough is too dry. Add water a tablespoon at a time.' },
      { mistake: 'Tortillas stick to the press plastic.', fix: 'Too wet. Knead in a little more masa harina.' },
      { mistake: 'Stiff, cracker-like tortillas.', fix: 'Overcooked, or the comal was too cool. Use higher heat and shorter times, then stack them in a towel.' },
      { mistake: 'Bitter salsa.', fix: 'Burnt dried chiles. Toast them for seconds only, until fragrant.' }
    ],
    drill: 'Make a dozen tortillas and the salsa roja. Serve tacos with your 3.5 smoked chicken or a simple seared protein, topped with the quick-pickled onions from 10.4.',
    skillCheck: {
      standard: 'Your tortillas are even (about 2 mm), pliable and spotted, and most of them puff on the comal. The salsa is smoky, balanced and not bitter.',
      pass: 'Pliable, puffing tortillas and a balanced salsa.',
      fail: 'Cracked, stiff or sticky tortillas, or a bitter or flat salsa.'
    },
    checklist: ['Masa hydrated to soft clay', 'Crack test passed', 'Weighed balls', 'Pressed between plastic', 'Flip sequence on the comal', 'Most tortillas puffed', 'Charred salsa roja', 'Toasted chiles without burning'],
    relatedLessonIds: ['10.4', '10.1', '3.5', '12.7'],
    recipeIds: ['r-tortillas-salsa-roja', 'r-ferment-carrots-pickled-onions']
  },

  '12.5': {
    why:
      'Chinese wok cooking takes the stir-fry (5.4) to its full depth: velveted proteins, balanced sauces and the elusive smoky "wok hei". Kung pao chicken from Sichuan shows the cuisine\'s logic in one dish: numbing Sichuan peppercorn and dried-chile heat (málà), a sweet-sour-savory sauce, and a crunch of peanuts, all in four minutes.',
    concept: [
      'Velveting: marinate thinly sliced or cubed protein in cornstarch, a little egg white or water, Shaoxing wine and soy. The coating protects the meat from the fierce heat and keeps it silky. Restaurants then blanch it briefly in oil or water. At home, the marinade alone makes a big difference.',
      'Wok hei is the "breath of the wok": smoky, charred aromas from oil and sauce hitting a scorching pan. Home burners struggle to reach it. Small batches, a smoking-hot pan and tossing all help.',
      'Sauce balance: Chinese sauces layer salty (light soy), color and depth (dark soy), sweet (sugar), sour (Chinkiang black vinegar), umami (oyster sauce) and aroma (Shaoxing wine, sesame oil), thickened with cornstarch. Mix it ahead in a bowl.',
      'Aromatics (ginger, garlic and scallion) are the base of most dishes. Málà is the Sichuan signature: Sichuan peppercorns (numbing) plus dried chiles (heat), toasted in oil.',
      'Cut against the grain into uniform pieces, so everything cooks in the same 2 minutes.'
    ],
    technique: [
      {
        heading: 'Kung pao chicken',
        steps: [
          'Velvet: cut 450 g of chicken thigh into 1.5 cm cubes. Toss with 1 tbsp light soy, 1 tbsp Shaoxing wine and 2 tsp cornstarch. Rest 15–30 min.',
          'Sauce: in a cup, mix 1 tbsp Chinkiang vinegar, 1 tbsp light soy, 1 tsp dark soy, 1 tbsp sugar, 1 tsp Shaoxing wine, 1 tsp cornstarch and 3 tbsp water.',
          'Mise: 8–10 dried red chiles, snipped into 2 cm pieces with the seeds shaken out; 1 tsp Sichuan peppercorns; 3 sliced garlic cloves; 1 tbsp ginger cut into matchsticks; 4 scallions in 2 cm pieces; 60 g roasted peanuts.',
          'Heat the pan until smoking and add 2 tbsp of oil. Add the chiles and peppercorns and stir 10–15 s, until the chiles darken to deep red and smell toasty. Do not let them blacken.',
          'Add the chicken in one layer. Leave it 1 min, then stir-fry 2–3 min until just cooked through.',
          'Add the garlic, ginger and scallion whites and toss 20 s.',
          'Stir the sauce and pour it around the edge. Toss 30 s until glossy. Add the peanuts and scallion greens, and serve with rice.'
        ]
      }
    ],
    proTips: [
      'Toast and grind the Sichuan peppercorns for a stronger numbing tingle, or use them whole for a gentler hum.',
      'Chinkiang black vinegar is irreplaceable here. It is malty and rich, not sharp like Western vinegar.',
      'Cook the protein in two batches if your burner is weak.',
      'Restaurant oil-velveting: blanch the marinated chicken in 130 °C oil for 30–45 s, then drain. You get silky meat and a cleaner stir-fry.'
    ],
    commonMistakes: [
      { mistake: 'Burnt, bitter chiles.', fix: 'Too long in the hot oil. Use 10–15 s, until dark red, then add the chicken right away.' },
      { mistake: 'Dry, stringy chicken.', fix: 'Breast meat, no velveting, or overcooked. Use velveted thigh and cook just through.' },
      { mistake: 'Gloopy sauce.', fix: 'Too much cornstarch. Use about 1 tsp for this volume.' },
      { mistake: 'Soggy peanuts.', fix: 'Added too early. Add them at the end.' }
    ],
    drill: 'Make kung pao chicken. Make it a second time without velveting, and compare the texture of the chicken.',
    skillCheck: {
      standard: 'Your chicken is silky and juicy, the chiles are toasted (not burnt), the sauce is a glossy glaze balancing salty, sweet, sour and numbing heat, and the peanuts are crunchy.',
      pass: 'Silky chicken, balanced málà glaze, crunch.',
      fail: 'Burnt chiles, dry chicken, or an unbalanced or gloopy sauce.'
    },
    checklist: ['Velveted the chicken', 'Pre-mixed a balanced sauce', 'Chiles and peppercorns toasted 10–15 s', 'Smoking-hot pan', 'Protein just cooked', 'Glossy glaze', 'Velveted vs not comparison'],
    relatedLessonIds: ['5.4', '10.1', '1.2', '12.6'],
    recipeIds: ['r-kung-pao-chicken', 'r-chicken-broccoli-stir-fry']
  },

  '12.6': {
    why:
      'Indian cooking is the world\'s masterclass in spice. The difference between a flat, dusty curry and a vivid, layered one is technique, not the spice list: when and how each spice meets hot fat. Blooming whole spices, browning onions deeply (bhuna) and finishing with garam masala are skills that transform every spiced dish you cook, from chili to tagine.',
    concept: [
      'Spices are fat-soluble, so their flavor unlocks in hot oil or ghee. Raw spices stirred into liquid taste dusty and harsh.',
      'Tadka (tempering): whole spices (cumin seeds, mustard seeds, cinnamon, cardamom, cloves, bay) sizzle in hot fat at the start or end of a dish. Cues: cumin darkens a shade and smells nutty, and mustard seeds pop. Seconds matter.',
      'Bhuna: frying the masala base of onions, then ginger-garlic, then tomatoes slowly until the onions are deep golden brown (15–20 min) and the fat separates from the paste at the edges. That is the signal the base is done. Rushing it is the most common cause of a flat curry.',
      'Ground spices burn fast. Add them to the base over lower heat with a splash of water, and cook 30–60 s.',
      'Layering: whole spices at the start, ground spices in the middle, garam masala and fresh herbs at the end for aroma.',
      'Souring and richness: tomatoes, yogurt, tamarind and lemon bring acid, and cream, cashew paste or coconut milk bring richness. Balance them with the 10.1 levers.',
      'Your Instant Pot is common in Indian home kitchens. Dals and chickpeas cook in a fraction of the time.'
    ],
    technique: [
      {
        heading: 'Home-style chicken curry',
        steps: [
          'Heat 3 tbsp of ghee or oil in a heavy pot over medium. Add 1 tsp cumin seeds, 4 green cardamom pods (lightly crushed), 4 cloves, a 5 cm cinnamon stick and 2 bay leaves. Sizzle 20–30 s until the cumin darkens a shade and smells nutty.',
          'Add 2 large onions, finely chopped. Cook, stirring often, 15–20 min, until deep golden brown (bhuna). Splash in water if they catch.',
          'Add 1 tbsp each of grated ginger and garlic, and cook 1–2 min until the raw smell is gone.',
          'Lower the heat. Add 1 tsp turmeric, 1–2 tsp Kashmiri chili, 2 tsp ground coriander and 1 tsp ground cumin, with a splash of water. Stir 30–60 s.',
          'Add 2 chopped tomatoes and 1 tsp salt. Cook 8–10 min, mashing, until jammy and the oil separates at the edges.',
          'Add 800 g of bone-in chicken thighs (or boneless in chunks) and coat them in the masala for 3–4 min. Add 300 ml of water and 2 tbsp of whisked yogurt off the heat, stirring.',
          'Simmer gently, partly covered, 25–30 min, until the chicken is tender and the gravy has thickened.',
          'Finish with 1 tsp garam masala and chopped cilantro. Taste and adjust the salt and acid (a squeeze of lemon). Serve with basmati rice.'
        ]
      }
    ],
    proTips: [
      'Buy whole spices and grind small amounts. Ground spices lose aroma in months.',
      'Kashmiri chili gives color with gentle heat. Use cayenne sparingly for heat.',
      'Add yogurt off the heat, or temper it first, or it curdles.',
      'A finishing tadka (whole spices sizzled in ghee and poured over the top just before serving) adds a final burst of aroma, especially on dal.'
    ],
    commonMistakes: [
      { mistake: 'Flat, one-dimensional curry.', fix: 'Rushed onions. Brown them deeply, 15–20 min, and cook until the oil separates.' },
      { mistake: 'Bitter, burnt spice taste.', fix: 'Ground spices on high heat. Lower the heat and add a splash of water.' },
      { mistake: 'Dusty, raw spice flavor.', fix: 'Spices added to liquid, not fat. Bloom them in fat.' },
      { mistake: 'Curdled sauce.', fix: 'Yogurt added to a boiling pot. Add it off the heat, whisked.' }
    ],
    drill: 'Make the chicken curry. In a small side pan, make a quick dal in the Instant Pot (red lentils, turmeric, water; 6 min on High) and finish it with a tadka of cumin, mustard seed, garlic and chili in ghee.',
    skillCheck: {
      standard: 'Your curry has a deep, layered flavor with no raw-spice or burnt notes, a glossy gravy where the oil has separated, tender chicken, and balanced salt and acid. Your tadka sizzled correctly.',
      pass: 'Layered, balanced curry and a correct tadka.',
      fail: 'Flat, bitter or dusty, or a curdled sauce.'
    },
    checklist: ['Whole spices bloomed', 'Onions browned deeply (bhuna)', 'Ground spices on low heat with water', 'Tomatoes cooked until the oil separated', 'Yogurt added off the heat', 'Garam masala at the end', 'Instant Pot dal with tadka'],
    relatedLessonIds: ['10.1', '3.1', '4.4', '12.5'],
    recipeIds: ['r-chicken-curry']
  },

  '12.7': {
    why:
      'This bridge lesson closes the World Road where you started cooking: at the pit. Southern and BBQ cooking is a full cuisine, and everything in this course explains why your pit cooking works. Your Bull & Bear recipes stay in the Pit Book. This lesson connects them to the classical principles so you can troubleshoot and innovate at the smoker like a trained chef.',
    concept: [
      'BBQ is classical technique in other clothes. Dry rubs and brining are seasoning in layers (10.2). Bark is Maillard browning plus smoke (3.1). Pork shoulder and brisket are braising-level collagen breakdown (4.3), cooked in smoke instead of liquid. Mops and glazes are reductions and pan sauces (5.2). Resting is carryover (3.2).',
      'Southern sides are Module 9 and 10 skills: braised collard greens (a braise with smoked pork and vinegar), slaw (a vinaigrette or mayonnaise emulsion, 9.2 and 6.5), pickles (10.4) and cornbread (baking science, 8.1).',
      'Balance is why sauces work. Carolina vinegar sauce cuts fatty pork (acid), Kansas City sauce is sweet and tangy, and Alabama white sauce is a mayonnaise emulsion. It is the 10.1 flavor matrix, regional style.',
      'Small, lean items (pork tenderloin, chicken, sausages, fish) are the quick end of the pit: smoke for flavor, cook to target temperature, glaze at the end. They are the dishes in this course\'s demo.'
    ],
    technique: [
      {
        heading: 'Smoked pork tenderloin with a mustard glaze (bridge demo)',
        steps: [
          'Trim the silver skin from 2 pork tenderloins (about 500 g each). Dry-brine them at 1% salt for 2–12 h, uncovered.',
          'Rub with black pepper, paprika, garlic powder and a little brown sugar. Smoke on the Traeger at 110 °C / 225 °F until 55 °C internal, about 60–80 min.',
          'Meanwhile, simmer the glaze: 3 tbsp Dijon, 2 tbsp cider vinegar, 2 tbsp honey and a pinch of cayenne, reduced 2 min until syrupy.',
          'Raise the pit to 200 °C (or sear on cast iron). Brush on the glaze and cook to 60–61 °C, 5–10 min, until the glaze is tacky and caramelized.',
          'Rest 5–10 min to 63 °C (carryover), then slice 1.5 cm thick. Cue: rosy and juicy, a faint smoke ring, a sticky glaze.'
        ]
      },
      {
        heading: 'Connect the course to your pit (written exercise)',
        steps: [
          'Pick one of your own Pit Book cooks. For each step, write which lesson in this course explains it: seasoning, bark, stall, collagen, rest, sauce.',
          'Write one change you would test next time, based on a principle from this course.'
        ]
      }
    ],
    proTips: [
      'Pork tenderloin is lean and unforgiving. Probe it, and pull it on time.',
      'Glaze at the end. Sugar burns over long cooks (3.1).',
      'Serve smoked meats with something acidic and crunchy, like pickles or vinegar slaw. That is 10.1 in action.',
      'Keep your pit log alongside your Pit Book. The habit of recording a cook (1.3) is what makes pitmasters consistent.'
    ],
    commonMistakes: [
      { mistake: 'Dry tenderloin.', fix: 'Overcooked. Pull at 60–61 °C and rest to 63 °C.' },
      { mistake: 'Burnt, bitter glaze.', fix: 'Glazed too early or too hot. Glaze only in the final 5–10 min.' },
      { mistake: 'One-note plate (all rich, smoky meat).', fix: 'Add acid and crunch: pickles, slaw or a vinegar sauce.' }
    ],
    drill: 'Smoke the glazed tenderloin and serve it with a vinegar slaw and your 10.4 pickles. Complete the written exercise for one of your own Pit Book cooks.',
    skillCheck: {
      standard: 'The tenderloin rested to 63 °C, with clean smoke, a tacky, unburnt glaze and a juicy, rosy slice. Your written exercise correctly maps at least five pit steps to lessons in this course.',
      pass: 'On target, clean smoke, good glaze, and five-plus correct mappings.',
      fail: 'Dry or overcooked, a burnt glaze, or the mapping incomplete.'
    },
    checklist: ['Silver skin trimmed', 'Dry-brined', 'Smoked to 55 °C', 'Glaze reduced', 'Glazed hot at the end', 'Rested to 63 °C', 'Served with acid and crunch', 'Pit-to-course mapping written'],
    relatedLessonIds: ['3.5', '3.1', '4.3', '10.2', '10.4'],
    recipeIds: ['r-smoked-pork-tenderloin']
  }
};

export const M12_RECIPES: Recipe[] = [
  {
    id: 'r-steak-frites-bearnaise',
    name: 'Steak frites with béarnaise',
    cuisine: 'French',
    techniques: ['sear', 'deep fry', 'emulsion'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'hard',
    timeMinutes: 90,
    yield: '2 servings',
    protein: 'beef',
    vegetable: ['potato', 'shallot', 'tarragon'],
    ingredients: [
      'Strip or ribeye steaks, 2 (~250 g each)',
      'Russet potatoes, 800 g, 1 cm batons; neutral oil for frying, ~2 L',
      'Béarnaise: white-wine vinegar 60 ml, white wine 60 ml, shallot 1, tarragon stems, 5 peppercorns; egg yolks 3; clarified butter 200 g; chopped tarragon and chervil 1 tbsp',
      'Salt; watercress or blanched green beans'
    ],
    steps: [
      'Rinse and dry the potatoes. First fry at 155 °C for 5–6 min, then rest on a rack.',
      'Make the béarnaise reduction, then the emulsion (6.5 method). Finish with herbs and hold in a thermos.',
      'Sear the steaks to target and rest them.',
      'Second fry at 185 °C for 2–3 min, then salt immediately.',
      'Plate on the clock: steak, frites, greens and béarnaise. Wipe the rims.'
    ],
    provesSkillIds: ['cuisine-french']
  },
  {
    id: 'r-carbonara',
    name: 'Spaghetti alla carbonara',
    cuisine: 'Italian',
    techniques: ['cook pasta', 'emulsion', 'render'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'medium',
    timeMinutes: 25,
    yield: '2 servings',
    protein: 'pork',
    ingredients: ['Spaghetti or rigatoni, 250 g', 'Guanciale, 150 g, in strips', 'Egg yolks, 4; whole egg, 1', 'Pecorino Romano, 60 g, and parmigiano, 20 g, finely grated', 'Black pepper, freshly cracked, lots', 'Salt for the water (~0.7%)'],
    steps: [
      'Whisk the yolks, egg, cheeses and pepper into a paste.',
      'Cook the pasta in lightly salted water.',
      'Render the guanciale from cold until translucent and crisp-edged. Toast the pepper in the fat, then turn off the heat.',
      'Add the pasta (1 min early) with a ladle of water and toss.',
      'Cool the pan 30–60 s. Add the egg paste and toss vigorously with splashes of water until creamy.',
      'Serve at once with more pecorino and pepper.'
    ],
    provesSkillIds: ['cuisine-italian']
  },
  {
    id: 'r-tempura',
    name: 'Vegetable and shrimp tempura with tentsuyu and rice',
    cuisine: 'Japanese',
    techniques: ['deep fry', 'batter', 'rice'],
    season: ['autumn', 'winter', 'spring'],
    difficulty: 'hard',
    timeMinutes: 75,
    yield: '3–4 servings',
    protein: 'shrimp',
    vegetable: ['sweet potato', 'kabocha', 'shiitake'],
    ingredients: [
      'Large shrimp, 8, peeled, tails on, scored flat',
      'Sweet potato, kabocha (5 mm slices), shiitake',
      'Batter: egg yolk 1, ice water 200 ml, cake flour 120 g (or 60 g flour plus 60 g cornstarch)',
      'Oil for frying, ~1.5 L',
      'Tentsuyu: dashi 200 ml, soy 50 ml, mirin 50 ml; grated daikon and ginger',
      'Short-grain rice, 300 g, rinsed and soaked'
    ],
    steps: [
      'Cook the rice: 360 ml water, boil, then covered on minimum 12–13 min, rest 10–15 min.',
      'Warm the tentsuyu ingredients together.',
      'Heat the oil to 170 °C. Dry and flour-dust all the ingredients.',
      'Mix the batter last, over ice, lumpy.',
      'Fry the vegetables at 170 °C, 4–5 pieces at a time. Raise to 180 °C for the shrimp.',
      'Drain on a rack and serve immediately with tentsuyu, daikon, ginger and rice.'
    ],
    provesSkillIds: ['cuisine-japanese']
  },
  {
    id: 'r-tortillas-salsa-roja',
    name: 'Fresh corn tortillas and salsa roja asada',
    cuisine: 'Mexican',
    techniques: ['masa', 'press', 'char', 'toast chiles'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    difficulty: 'medium',
    timeMinutes: 60,
    yield: '~14 tortillas; ~400 ml salsa',
    vegetable: ['tomato', 'onion', 'chile'],
    ingredients: [
      'Masa harina, 250 g; salt, ½ tsp; warm water, ~330–360 ml',
      'Plum tomatoes, 4; onion, ½; garlic, 2 cloves (unpeeled); serrano or jalapeño, 1–2',
      'Dried guajillo chiles, 2, stemmed and seeded',
      'Lime, salt'
    ],
    steps: [
      'Mix and knead the masa to soft clay, and rest 15–30 min. Do the crack test.',
      'Form 30–35 g balls and press to 2 mm between plastic.',
      'Cook on a hot comal: 30 s, flip, 45–60 s, flip, and press until it puffs. Stack in a towel.',
      'Salsa: char the tomatoes, onion, garlic and chiles on the comal. Toast the guajillos 10–20 s per side and soak them.',
      'Blend with salt and lime. Optionally fry the salsa in a little oil for 5 min (sazonar).'
    ],
    provesSkillIds: ['cuisine-mexican']
  },
  {
    id: 'r-kung-pao-chicken',
    name: 'Kung pao chicken',
    cuisine: 'Chinese',
    techniques: ['velvet', 'stir-fry', 'mala'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'medium',
    timeMinutes: 40,
    yield: '2–3 servings',
    protein: 'chicken',
    vegetable: ['scallion', 'chile'],
    ingredients: [
      'Chicken thigh, 1.5 cm cubes, 450 g; light soy 1 tbsp; Shaoxing wine 1 tbsp; cornstarch 2 tsp',
      'Sauce: Chinkiang vinegar 1 tbsp, light soy 1 tbsp, dark soy 1 tsp, sugar 1 tbsp, Shaoxing 1 tsp, cornstarch 1 tsp, water 3 tbsp',
      'Dried red chiles, 8–10; Sichuan peppercorns, 1 tsp',
      'Garlic, 3 cloves; ginger, 1 tbsp; scallions, 4',
      'Roasted peanuts, 60 g; neutral oil, 2 tbsp; steamed rice'
    ],
    steps: [
      'Velvet the chicken 15–30 min. Mix the sauce.',
      'Smoking-hot pan, add oil. Toast the chiles and peppercorns 10–15 s.',
      'Add the chicken and stir-fry 3–4 min until just cooked.',
      'Add the garlic, ginger and scallion whites for 20 s.',
      'Pour in the sauce around the edge and toss until glossy. Add the peanuts and scallion greens.'
    ],
    provesSkillIds: ['cuisine-chinese']
  },
  {
    id: 'r-chicken-curry',
    name: 'Home-style chicken curry, and a dal with tadka',
    cuisine: 'Indian',
    techniques: ['tadka', 'bhuna', 'simmer'],
    season: ['autumn', 'winter', 'spring'],
    difficulty: 'medium',
    timeMinutes: 75,
    yield: '4 servings',
    protein: 'chicken',
    vegetable: ['onion', 'tomato'],
    ingredients: [
      'Ghee or oil, 3 tbsp',
      'Whole spices: cumin seeds 1 tsp, green cardamom 4, cloves 4, cinnamon 5 cm, bay leaves 2',
      'Onions, 2 large, finely chopped; ginger and garlic, grated, 1 tbsp each',
      'Ground: turmeric 1 tsp, Kashmiri chili 1–2 tsp, coriander 2 tsp, cumin 1 tsp',
      'Tomatoes, 2, chopped; salt 1 tsp',
      'Chicken thighs, 800 g; water, 300 ml; yogurt, 2 tbsp',
      'Garam masala, 1 tsp; cilantro; lemon',
      'Dal: red lentils 200 g, turmeric, water 600 ml; tadka of ghee, cumin, mustard seeds, garlic and dried chili'
    ],
    steps: [
      'Bloom the whole spices in ghee 20–30 s.',
      'Brown the onions deeply, 15–20 min (bhuna). Add the ginger and garlic.',
      'Lower the heat and add the ground spices with a splash of water, 30–60 s.',
      'Add the tomatoes and salt and cook until the oil separates.',
      'Coat the chicken in the masala, add the water, and stir in the yogurt off the heat. Simmer 25–30 min.',
      'Finish with garam masala, cilantro and lemon.',
      'Dal: Instant Pot, 6 min on High with a natural release. Pour a sizzling tadka over the top.'
    ],
    provesSkillIds: ['cuisine-indian']
  },
  {
    id: 'r-smoked-pork-tenderloin',
    name: 'Smoked pork tenderloin with a mustard-honey glaze (bridge demo)',
    cuisine: 'Southern',
    techniques: ['smoke', 'glaze', 'dry brine'],
    season: ['spring', 'summer', 'autumn'],
    difficulty: 'easy',
    timeMinutes: 110,
    yield: '4–6 servings',
    protein: 'pork',
    ingredients: [
      'Pork tenderloins, 2 (~500 g each), silver skin trimmed',
      'Kosher salt, 1% of weight',
      'Rub: black pepper, paprika, garlic powder, a little brown sugar',
      'Glaze: Dijon 3 tbsp, cider vinegar 2 tbsp, honey 2 tbsp, a pinch of cayenne'
    ],
    steps: [
      'Dry-brine 2–12 h uncovered, then rub.',
      'Smoke at 110 °C / 225 °F to 55 °C internal, 60–80 min.',
      'Reduce the glaze 2 min until syrupy.',
      'Raise to 200 °C, glaze, and cook to 60–61 °C.',
      'Rest to 63 °C. Slice and serve with slaw and pickles.'
    ],
    provesSkillIds: ['cuisine-southern', 'smoke-intro']
  }
];
