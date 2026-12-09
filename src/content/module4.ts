import type { LessonContent, Recipe } from '../types';

// MODULE 4 — Wet Heat: Poach, Braise, Stew, Blanch (Core)

export const M4: Record<string, LessonContent> = {
  '4.1': {
    why:
      'Blanching is the quiet workhorse of a restaurant kitchen. It is how green vegetables stay vivid on the plate, how prep gets done hours ahead, and how tomatoes and peaches lose their skins in seconds. Pros blanch and shock almost every green vegetable they serve, then finish it in butter at the last minute.',
    concept: [
      'Blanching means a short cook in a large amount of well-salted boiling water. Shocking means plunging the vegetable straight into ice water to stop the cooking instantly.',
      'Green color comes from chlorophyll. A brief cook makes green vegetables brighter, because heat drives out air from the surface cells and the pigment shows through. Overcooking, or cooking with acid, turns chlorophyll olive-drab. So: short, uncovered (letting volatile acids escape), with no lemon until serving.',
      'A large pot matters. Use at least 4 L of water per 500 g of vegetables, so the water returns to a boil almost immediately. A small pot drops below a boil, and the vegetables stew and dull.',
      'Salt the water well (about 1–2%, or 10–20 g per litre) so the vegetables are seasoned from within.',
      'Uses: setting color and doing prep ahead, par-cooking for a later sauté or roast, loosening skins (tomatoes, peaches, almonds), removing bitterness or harshness (blanching bacon or bitter greens), and blanching herbs before making a bright herb oil (11.2).'
    ],
    technique: [
      {
        heading: 'Blanch and shock green beans',
        steps: [
          'Bring 4–5 L of water to a rolling boil and add 50–60 g of salt. Set a bowl of ice water (half ice, half water) right next to the stove.',
          'Trim 500 g of green beans (haricots verts if you can find them).',
          'Add the beans and keep the heat high. Do not cover.',
          'Cook 2–4 min, tasting a bean from 2 min. Cue: vivid green, and the bite is tender with a slight snap. No raw, grassy taste remains.',
          'Lift them out with a spider or strainer straight into the ice bath. Stir 1–2 min, just until cold to the touch.',
          'Drain right away and dry on a towel. Leaving them in the ice water makes them waterlogged. Hold them in the fridge for up to a day.',
          'To serve, toss in a hot pan with butter, a splash of water and a pinch of salt for 1–2 min, until glossy and hot. Add lemon at the very end.'
        ]
      },
      {
        heading: 'Peel tomatoes and peaches',
        steps: [
          'Score an X on the base. Blanch 10–20 s (ripe) or 30 s (firm), until the skin curls at the X.',
          'Shock in ice water, then slip the skins off with your fingers (see the concassé in 1.4).'
        ]
      }
    ],
    proTips: [
      'Blanch in batches, with one vegetable at a time in the same water, from mildest to strongest: beans before broccoli before brassicas.',
      'Restaurant line cooks blanch at the start of the day and reheat to order. It is the secret behind how a 10-minute plate can have perfect vegetables.',
      'Asparagus: snap off the woody ends, peel the bottom third of thick spears, and blanch 2–3 min.',
      'Season the ice bath lightly too, so the shock does not wash out the seasoning.'
    ],
    commonMistakes: [
      { mistake: 'Olive-drab vegetables.', fix: 'They were overcooked, covered, or had acid added too early. Cook short and uncovered, and add lemon only at serving.' },
      { mistake: 'Dull color and a long cook.', fix: 'The pot was too small and the boil was lost. Use more water and smaller batches.' },
      { mistake: 'Soggy, waterlogged vegetables.', fix: 'Left in the ice bath too long. Pull them as soon as they are cold, then dry them.' },
      { mistake: 'Bland vegetables.', fix: 'The water was underseasoned. Salt it noticeably.' }
    ],
    drill: 'Blanch 500 g of green beans. Pull five beans at 1, 2, 3, 4 and 6 min, and shock them all. Line them up and taste them in order, then pick your perfect time. Finish the batch in butter.',
    skillCheck: {
      standard: 'Your beans are vivid green, evenly crisp-tender with a slight snap, seasoned through, and glossy when finished, not waterlogged.',
      pass: 'Vivid, crisp-tender, seasoned.',
      fail: 'Drab, mushy, raw-tasting, or bland.'
    },
    checklist: ['Large pot, well salted', 'Ice bath ready before starting', 'Timed tasting (1–6 min)', 'Shocked and drained promptly', 'Finished in butter', 'Peeled a tomato by blanching'],
    relatedLessonIds: ['1.4', '4.2', '9.1', '11.2'],
    recipeIds: ['r-haricots-verts']
  },

  '4.2': {
    why:
      'Poaching is the gentlest heat in the kitchen, and the hardest to rush. Done right, fish is silky and moist, chicken stays tender, and fruit turns translucent. The pro skill is holding a liquid at a precise "shiver": hot enough to cook, cool enough never to toughen. It is temperature control in its purest form.',
    concept: [
      'Poaching happens at 71–82 °C (160–180 °F). The surface trembles (in French, frémir) with tiny bubbles on the bottom of the pot that barely break. A simmer is 85–95 °C and a boil is 100 °C. Both toughen delicate proteins and break them apart.',
      'Deep poaching means the food is fully submerged in a flavorful liquid, usually a court-bouillon (water, wine or vinegar, aromatics and salt simmered 20–30 min first) or stock. Shallow poaching means the food is half-submerged in a little wine and stock, covered with parchment. The liquid (the cuisson) is then reduced into the sauce, as in a classic sole with beurre blanc (10.3).',
      'Whole fish and large pieces go into cool liquid and heat together, so the outside does not overcook before the inside is done. Portions go into liquid that is already at poaching temperature.',
      'Salmon doneness: around 50 °C is silky, translucent and medium-rare (the restaurant standard), and 55–60 °C is opaque and just flaking. The USDA guidance is 63 °C. Chicken breast: 65–70 °C.',
      'Fruit poaching uses a sugar syrup or wine. Pears are done when a knife slides through like butter, and they keep improving as they cool in the liquid.'
    ],
    technique: [
      {
        heading: 'Poached salmon in court-bouillon',
        steps: [
          'Make the court-bouillon: in a wide pan, simmer 1.5 L of water, 200 ml of dry white wine, 1 sliced onion, 1 sliced carrot, a celery stick, parsley stems, a bay leaf, 8 peppercorns and 15 g of salt for 20 min.',
          'Lower the heat and bring the liquid down to 75–80 °C. Check with a thermometer: it should be steaming, with only a few tiny bubbles on the bottom.',
          'Slip in 4 skinless salmon portions (about 150 g each, 3 cm thick) at room temperature. They should be submerged.',
          'Hold at 75 °C, adjusting the burner as you go, for 8–12 min, until the center reads 50 °C for silky or 55 °C for just-opaque. Cue: the flesh has turned pale coral and flakes gently under light pressure at the edges.',
          'Lift out with a fish spatula and drain on a towel. Serve warm with a beurre blanc or herb mayonnaise, or chilled with cucumber and dill.'
        ]
      }
    ],
    proTips: [
      'Clip a thermometer to the pot. It is the only reliable way to hold 75 °C on a gas burner. Lower heat and a pot that is slightly off-center on the flame both help.',
      'Poaching liquid is flavor. Reduce the cuisson of a shallow poach and finish it with butter. That is a sauce in 3 minutes.',
      'For poached chicken breast, start it in cold stock, bring it to 75 °C, then turn off the heat, cover, and let it finish in the residual heat for 15–20 min. It comes out reliably silky.',
      'Room-temperature fish cooks more evenly than fridge-cold fish. Take it out 15 min ahead.'
    ],
    commonMistakes: [
      { mistake: 'Dry, chalky fish leaking white albumin.', fix: 'The liquid was too hot or the fish was cooked too long. Hold 75–80 °C and pull at your target.' },
      { mistake: 'Bland fish.', fix: 'The poaching liquid had no salt or aromatics. Season the court-bouillon properly and taste it.' },
      { mistake: 'Fish falling apart.', fix: 'The liquid was boiling, or the fish was handled roughly. Keep it at a shiver, and use a wide fish spatula.' }
    ],
    drill: 'Make a court-bouillon and poach two salmon portions, one pulled at 50 °C and one at 60 °C. Taste them side by side and choose your house standard. Save and reduce some of the liquid to make a quick sauce.',
    skillCheck: {
      standard:
        'You held the liquid at 71–82 °C the whole time (log it). The salmon reached your chosen temperature within 2 °C, is moist and intact, shows no white albumin beads, and is seasoned through.',
      pass: 'On temperature, moist, intact, seasoned.',
      fail: 'The liquid boiled, the fish is dry or beaded with albumin, or it broke apart.'
    },
    checklist: ['Court-bouillon made and seasoned', 'Thermometer clipped on', 'Held 71–82 °C', 'Pulled at the target core temperature', 'No albumin beads', 'Compared 50 °C vs 60 °C', 'Made a sauce from the cuisson'],
    relatedLessonIds: ['4.1', '4.3', '6.1', '10.3', '4.5'],
    recipeIds: ['r-poached-salmon', 'r-poached-pears']
  },

  '4.3': {
    why:
      'Braising is the soul of bistro cooking: coq au vin, boeuf bourguignon, short ribs. It turns cheap, tough cuts into the most luxurious thing on the menu. It is also the most forgiving technique, and it tastes better the next day, which makes it perfect for a home cook and for dinner parties.',
    concept: [
      'Tough cuts (chuck, short rib, shank, shoulder, oxtail, chicken thighs) are full of collagen, the connective tissue that makes them chewy. Held for hours at around 70–90 °C (inside the meat), collagen melts into gelatin, which makes the meat tender and the sauce lush and sticky.',
      'A braise is a large cut, browned, then cooked low and slow, covered, in liquid that comes only one-third to halfway up the meat. The exposed top roasts while the bottom simmers.',
      'The oven is better than the stovetop. At 150–160 °C (300–325 °F) heat surrounds the pot evenly, with no scorching on the bottom and no boiling. The liquid should barely bubble.',
      'Flavor is built in layers: sear the meat deeply (3.1), brown the aromatics, cook out the tomato paste, deglaze the fond with wine, then add stock and herbs.',
      'Done is "fork-tender". A fork slides in and twists with no resistance, and the meat yields but has not turned to stringy mush. Usually 2.5–4 hours.',
      'Braises improve overnight. The flavors meld, the fat sets on top for easy removal, and the meat reabsorbs liquid.'
    ],
    technique: [
      {
        heading: 'Red-wine braised short ribs',
        steps: [
          'Season 1.5–2 kg of bone-in short ribs with salt (about 1%) a day ahead if possible. Pat them dry.',
          'Heat the oven to 150 °C / 300 °F. Heat a Dutch oven over medium-high with a little oil. Sear the ribs in batches, about 3 min per side, until deep brown on all sides. Set aside.',
          'Pour off all but 2 tbsp of fat. Add a diced mirepoix (2:1:1) and cook 8 min until browned at the edges. Add 3 crushed garlic cloves and 2 tbsp of tomato paste, and cook until brick red (pincé).',
          'Deglaze with 500 ml of red wine, scraping the fond. Reduce by half.',
          'Return the ribs, bone side up. Add brown stock to come halfway up the meat (about 500 ml), plus thyme and bay. Bring to a bare simmer.',
          'Cover and braise in the oven 3–3.5 hours. Check at 2 hours; the liquid should just tremble. Cue: a fork slides into the meat and twists freely, and the bones slip out.',
          'Lift out the ribs. Strain the liquid, skim the fat (or chill overnight and lift it off), then reduce to nappé. Glaze the ribs with the sauce.'
        ]
      },
      {
        heading: 'Instant Pot version',
        steps: [
          'Sear and build the base on Sauté. Pressure cook on High for 45–50 min with a natural release. Then reduce the sauce on Sauté.',
          'The trade-off: it is faster, but the exposed top does not roast, so the flavor is less deep. It is a good weeknight option.'
        ]
      }
    ],
    proTips: [
      'Braise a day ahead. Chill everything in the pot, lift off the fat cap, then reheat gently. That is how restaurants serve braises, and it tastes better.',
      'Lay a cartouche (a circle of parchment) directly on the surface under the lid. It reduces evaporation and keeps the exposed meat moist.',
      'Reduce the sauce separately and taste it. A great braise is half meat and half sauce.',
      'Add a splash of vinegar or a little gremolata (lemon zest, parsley and garlic) at the end to lift the richness (see 10.1).'
    ],
    commonMistakes: [
      { mistake: 'Tough meat after 3 hours.', fix: 'It is not done yet, because collagen needs time. Keep going and check every 30 min.' },
      { mistake: 'Dry, stringy meat.', fix: 'The liquid boiled, or the lean cut was wrong. Keep the oven at 150 °C with a gentle tremble, and use collagen-rich cuts.' },
      { mistake: 'Greasy, thin sauce.', fix: 'It was not skimmed or reduced. Skim or chill to remove the fat, then reduce to nappé.' },
      { mistake: 'Flat flavor.', fix: 'A weak sear or a skipped fond. Brown deeply and deglaze every bit.' }
    ],
    drill: 'Braise short ribs (or a chuck roast) a day ahead. Chill them, remove the fat, reheat and reduce the sauce. Serve them on 9.3\'s purée if you have done it, or plain mashed potatoes.',
    skillCheck: {
      standard: 'The meat is fork-tender but holds its shape, the sauce is glossy, coats a spoon and is not greasy, and the flavor is deep from a proper sear and fond.',
      pass: 'Fork-tender, glossy sauce at nappé, defatted.',
      fail: 'Tough or stringy meat, or a greasy, thin sauce.'
    },
    checklist: ['Seasoned ahead', 'Deep sear in batches', 'Mirepoix browned and pincé', 'Deglazed with wine', 'Liquid halfway up', 'Oven braise at 150 °C', 'Fork-tender check', 'Defatted and reduced the sauce'],
    relatedLessonIds: ['3.1', '4.4', '2.1', '5.1', '3.5'],
    recipeIds: ['r-braised-short-ribs']
  },

  '4.4': {
    why:
      'A stew is a braise cut into pieces, a one-pot meal that feeds a crowd and holds beautifully. Pros care about three things home cooks often skip: browning in batches, thickening on purpose, and adding vegetables in stages so every component is cooked exactly right instead of everything turning to mush.',
    concept: [
      'Stew versus braise: a stew uses bite-size pieces (3–4 cm) fully submerged in liquid, while a braise uses larger cuts partly submerged. The science is the same: collagen turns to gelatin over time at a gentle simmer.',
      'Browning in batches matters even more with small pieces. Crowded cubes steam grey (3.1), and the stew loses its depth.',
      'There are three ways to thicken. Singer: dust the browned meat with flour and cook it briefly before adding liquid. Roux: whisk one in at the end (2.2). Reduction: lift out the solids and boil the liquid down.',
      'Stage the vegetables. Aromatics go in at the start for flavor, and they will melt away. Garnish vegetables (carrots, pearl onions, mushrooms, potatoes) are added in the last 30–60 min, or cooked separately and folded in, so they hold their shape.',
      'Bistro classics: boeuf bourguignon (Burgundy wine, lardons, mushrooms, pearl onions), carbonnade flamande (beer and onions), navarin d\'agneau (spring lamb with turnips).'
    ],
    technique: [
      {
        heading: 'Boeuf bourguignon',
        steps: [
          'Cut 1.2 kg of beef chuck into 4 cm cubes, dry them well, and salt them. Render 150 g of lardons in a Dutch oven until crisp, then remove them and keep the fat.',
          'Brown the beef in 3–4 batches in the hot fat, 2 min per side, until deep brown on at least two faces. Do not crowd.',
          'In the same pot, brown 1 diced onion and 1 diced carrot. Add 2 garlic cloves and 1 tbsp of tomato paste, and cook 1 min.',
          'Return the beef. Sprinkle with 2 tbsp of flour (singer) and stir 2 min.',
          'Add 750 ml of red Burgundy (or pinot noir) and scrape up the fond. Add brown stock just to cover, plus a bouquet garni. Bring to a bare simmer, cover, and oven-braise at 160 °C / 325 °F for 2.5–3 hours, until the beef is tender.',
          'Meanwhile, brown 250 g of quartered mushrooms in butter. Glaze 200 g of pearl onions: cook them in butter, a pinch of sugar and a splash of water until tender and golden.',
          'Remove the bouquet. Skim the fat. Fold in the mushrooms, onions and lardons, and simmer 10 min. The sauce should coat a spoon. Taste and season. Finish with parsley.'
        ]
      }
    ],
    proTips: [
      'Cut your own stew meat from a whole chuck roast. Pre-cut "stew meat" is often a mix of cuts that cook at different rates.',
      'Use a wine you would drink. Cooking concentrates its faults as well as its flavor.',
      'Cooking garnishes separately is the restaurant method. It keeps them distinct and well browned instead of washed-out.',
      'A stew tastes even better made a day ahead, like a braise.'
    ],
    commonMistakes: [
      { mistake: 'Grey, boiled meat with a weak broth.', fix: 'Crowded browning. Use small batches and give them time.' },
      { mistake: 'Mushy, disintegrated vegetables.', fix: 'All added at the start. Stage them, or cook them separately.' },
      { mistake: 'Thin, watery stew.', fix: 'No thickening plan. Use singer, a roux, or reduction.' },
      { mistake: 'Tough cubes.', fix: 'Not cooked long enough, or too lean a cut. Use chuck and cook until tender.' }
    ],
    drill: 'Make boeuf bourguignon with the garnish cooked separately. Taste a piece of carrot cooked in the stew from the start next to a separately glazed one.',
    skillCheck: {
      standard: 'The beef cubes are tender and hold their shape, the garnish vegetables are distinct and well cooked, the sauce coats a spoon, and the flavor is deep and balanced.',
      pass: 'Tender beef, distinct garnish, glossy sauce.',
      fail: 'Tough or shredded meat, mushy vegetables, or a thin or greasy sauce.'
    },
    checklist: ['Cut and dried chuck', 'Browned in batches', 'Thickened with singer', 'Deglazed with wine', 'Oven-braised to tender', 'Garnish cooked separately', 'Skimmed and seasoned'],
    relatedLessonIds: ['4.3', '3.1', '2.2', '13.1'],
    recipeIds: ['r-boeuf-bourguignon']
  },

  '4.5': {
    why:
      'Sous-vide is the modern pro\'s precision tool. Food is sealed in a bag and cooked in water held at exactly the target temperature, so it is impossible to overcook and is perfect edge to edge. Many restaurants use it for consistency. It is listed as "nice to have" for your kit: the principles are worth knowing even without a circulator.',
    concept: [
      'Set the water to the final core temperature you want, for example 56 °C for medium-rare steak. The food can never go above it, so the only question is time: long enough for the center to reach temperature (based on thickness) and, for poultry and pork, to pasteurize.',
      'Pasteurization depends on temperature and time together. Chicken held at 63 °C for about 25–30 min (once the core is at temperature) is as safe as chicken flash-cooked to 74 °C, but far juicier.',
      'Time sets texture. Tender cuts are done in 1–3 hours. Long cooks, such as 24–72 hours for short ribs at 57–62 °C, break down collagen while staying pink.',
      'There is no browning in the water, so finish with a very hot, very fast sear (5.1). Pat the food bone-dry and sear 30–60 s per side.',
      'Safety: never hold food below 54.4 °C (130 °F) for more than 4 hours. Chill cooked bags in ice water if you are not serving them right away.',
      'Without a circulator: some newer Instant Pot models have a Sous Vide program. Otherwise, the poaching lesson (4.2) teaches the same thermometer-held principle by hand.'
    ],
    technique: [
      {
        heading: 'Sous-vide chicken breast',
        steps: [
          'Set the circulator to 63 °C / 145 °F (or 65 °C for a firmer texture).',
          'Season 2 boneless breasts with salt, pepper and a thyme sprig. Seal them in a zip-top bag with the water-displacement method: lower the open bag into the water so the pressure pushes the air out, then seal.',
          'Cook 1.5–3 hours for breasts 2.5–3 cm thick.',
          'Remove, pat completely dry, and sear in a smoking-hot pan with oil for 45 s per side, until golden. Or give the skin a longer sear if it is skin-on.',
          'Slice. Cue: uniformly white-pink and very juicy, with no grey band.'
        ]
      },
      {
        heading: 'The 63 °C egg',
        steps: [
          'Lower whole eggs in their shells into a 63 °C bath for 45–60 min.',
          'Crack into a bowl. The white is barely set and custardy, and the yolk is thick and fudgy. Serve on toast, rice or ramen.'
        ]
      }
    ],
    proTips: [
      'Chill the bag in ice water for 5 min before searing. The cool surface lets you sear longer without overcooking beneath it.',
      'Do not put raw garlic in long cooks. It can taste harsh and acrid. Use garlic powder or roasted garlic.',
      'Weigh bags down, or clip them to the side of the container, so they stay fully submerged.',
      'Batch-cook and chill: sous-vide is a great make-ahead tool for dinner parties (11.3).'
    ],
    commonMistakes: [
      { mistake: 'Grey, unappetizing exterior.', fix: 'It was not seared, or seared too gently. Dry it completely and sear in a smoking-hot pan.' },
      { mistake: 'Floating bags and uneven cooking.', fix: 'Air was left in the bag. Use water displacement and weigh the bag down.' },
      { mistake: 'Mushy texture.', fix: 'It was held far too long for a tender cut. Respect the time ranges.' }
    ],
    drill: 'If you have a circulator, or an Instant Pot with a Sous Vide program: cook two chicken breasts at 63 °C and 65 °C, sear both, and compare. If not, read the lesson, then do 4.2\'s poaching drill at 65 °C with a clipped thermometer as the hand-held version.',
    skillCheck: {
      standard: 'Your breast is uniformly cooked edge to edge, juicy, safely held per the time table, and has a golden seared surface. You can explain the temperature-time pasteurization idea.',
      pass: 'Edge-to-edge, juicy, golden sear, explained.',
      fail: 'A grey band, a pale exterior, or no explanation of the safety rule.'
    },
    checklist: ['Set the bath to the target temperature', 'Bag sealed by water displacement', 'Cooked for the proper time', 'Dried and seared hard', 'Explained pasteurization (temperature × time)'],
    relatedLessonIds: ['4.2', '5.1', '6.1', '1.7'],
    recipeIds: ['r-sous-vide-chicken']
  }
};

export const M4_RECIPES: Recipe[] = [
  {
    id: 'r-poached-pears',
    name: 'Pears poached in red wine',
    cuisine: 'French',
    techniques: ['poach', 'make-ahead'],
    season: ['autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 60,
    yield: '4 servings',
    vegetable: ['pear'],
    ingredients: [
      'Firm-ripe pears (Bosc or Conference), 4, peeled with stems on, a thin slice cut off the base so they stand',
      'Red wine (a fruity one), 750 ml',
      'Sugar, 150 g; strip of orange zest; 1 cinnamon stick; 2 star anise; 4 black peppercorns',
      'Crème fraîche or vanilla mascarpone, to serve'
    ],
    steps: [
      'Bring the wine, sugar, zest and spices to a simmer in a pot just big enough for the pears, stirring until the sugar dissolves.',
      'Lower the pears in, lying on their sides, and cover with a cartouche (a parchment circle). Hold at a poach (about 80 °C, the surface just trembling), turning them every 10 min.',
      'Poach 20–35 min, until a paring knife slides into the thickest part with no resistance. Cue: they look translucent and evenly ruby.',
      'Cool them in the liquid, then refrigerate overnight. The color deepens and the flavor goes all the way through.',
      'To serve, lift out the pears and reduce 300 ml of the liquid by half, to a syrup that coats a spoon. Stand each pear in a shallow bowl with syrup and a spoon of crème fraîche.'
    ],
    provesSkillIds: ['poach']
  },
  {
    id: 'r-haricots-verts',
    name: 'Blanched haricots verts with brown butter and almonds',
    cuisine: 'French',
    techniques: ['blanch', 'shock', 'sauté'],
    season: ['spring', 'summer', 'autumn'],
    difficulty: 'easy',
    timeMinutes: 20,
    yield: '4 servings',
    vegetable: ['green beans'],
    ingredients: [
      'Haricots verts or thin green beans, trimmed, 500 g',
      'Water 4–5 L with 50–60 g salt; a large ice bath',
      'Butter, 30 g',
      'Sliced almonds, 30 g',
      'Lemon, a few drops; flaky salt'
    ],
    steps: [
      'Bring the salted water to a rolling boil and set the ice bath beside it.',
      'Blanch the beans 2–4 min until vivid and crisp-tender, tasting from 2 min.',
      'Shock in the ice water until just cold, then drain and dry.',
      'Melt the butter in a wide pan over medium heat. Add the almonds and cook until the butter is nut-brown and smells of hazelnut, 2–3 min.',
      'Add the beans and toss until hot and glossy, 1–2 min. Finish with lemon and flaky salt.'
    ],
    provesSkillIds: ['blanch-shock']
  },
  {
    id: 'r-poached-salmon',
    name: 'Salmon poached in court-bouillon',
    cuisine: 'French',
    techniques: ['poach'],
    season: ['spring', 'summer'],
    difficulty: 'medium',
    timeMinutes: 45,
    yield: '4 servings',
    protein: 'salmon',
    vegetable: ['onion', 'carrot', 'celery'],
    ingredients: [
      'Salmon portions, skinless, 4 × ~150 g, 3 cm thick, at room temperature',
      'Water, 1.5 L; dry white wine, 200 ml',
      'Onion, carrot and celery, sliced; parsley stems, bay leaf, 8 peppercorns',
      'Salt, 15 g',
      'To serve: beurre blanc (10.3) or crème fraîche with dill and lemon'
    ],
    steps: [
      'Simmer all the court-bouillon ingredients 20 min in a wide pan.',
      'Lower to 75–80 °C, with only a few tiny bubbles on the bottom. Clip on a thermometer.',
      'Add the salmon, submerged. Hold at 75 °C for 8–12 min, until the core reads 50–55 °C.',
      'Lift out with a fish spatula and drain on a towel. Serve with the sauce.'
    ],
    provesSkillIds: ['poach']
  },
  {
    id: 'r-braised-short-ribs',
    name: 'Red-wine braised short ribs',
    cuisine: 'French',
    techniques: ['braise', 'sear', 'deglaze'],
    season: ['autumn', 'winter'],
    difficulty: 'medium',
    timeMinutes: 240,
    yield: '4–6 servings',
    protein: 'beef',
    vegetable: ['onion', 'carrot', 'celery'],
    ingredients: [
      'Bone-in beef short ribs, 1.5–2 kg',
      'Kosher salt, ~1% of the meat weight',
      'Neutral oil, 2 tbsp',
      'Mirepoix, medium dice, 400 g (2:1:1)',
      'Garlic, 3 cloves; tomato paste, 2 tbsp',
      'Red wine, 500 ml; brown stock, ~500 ml',
      'Thyme, 4 sprigs; bay leaf, 2'
    ],
    steps: [
      'Salt the ribs (ideally the day before) and pat dry. Heat the oven to 150 °C / 300 °F.',
      'Sear in batches in a Dutch oven until deep brown on all sides. Set aside.',
      'Brown the mirepoix, add the garlic and tomato paste, and cook until brick red.',
      'Deglaze with the wine and reduce by half.',
      'Return the ribs, bone side up. Add stock halfway up the meat, plus herbs. Bring to a bare simmer.',
      'Cover and braise 3–3.5 h until fork-tender.',
      'Strain, defat and reduce the sauce to nappé. Glaze the ribs and serve.'
    ],
    provesSkillIds: ['braise']
  },
  {
    id: 'r-boeuf-bourguignon',
    name: 'Boeuf bourguignon',
    cuisine: 'French',
    techniques: ['stew', 'braise', 'glaze'],
    season: ['autumn', 'winter'],
    difficulty: 'medium',
    timeMinutes: 210,
    yield: '6 servings',
    protein: 'beef',
    vegetable: ['mushroom', 'pearl onion', 'onion', 'carrot'],
    ingredients: [
      'Beef chuck, 4 cm cubes, 1.2 kg',
      'Lardons (or thick bacon), 150 g',
      'Onion and carrot, diced, 1 each; garlic, 2 cloves; tomato paste, 1 tbsp',
      'Flour, 2 tbsp',
      'Red Burgundy or pinot noir, 750 ml; brown stock to cover',
      'Bouquet garni (thyme, bay, parsley stems)',
      'Mushrooms, quartered, 250 g; pearl onions, peeled, 200 g; butter, 40 g; sugar, a pinch',
      'Parsley, chopped'
    ],
    steps: [
      'Render the lardons until crisp, then remove them.',
      'Dry and salt the beef. Brown it in batches in the lardon fat.',
      'Brown the onion and carrot, then add the garlic and tomato paste.',
      'Return the beef, sprinkle with flour and stir 2 min (singer).',
      'Add the wine, scrape the fond, add stock to cover and the bouquet. Oven at 160 °C / 325 °F, covered, 2.5–3 h.',
      'Separately brown the mushrooms in butter, and glaze the pearl onions with butter, sugar and a splash of water.',
      'Remove the bouquet. Skim and fold in the garnish and lardons. Simmer 10 min to nappé, season, and finish with parsley.'
    ],
    provesSkillIds: ['stew']
  },
  {
    id: 'r-sous-vide-chicken',
    name: 'Sous-vide chicken breast with a hard sear',
    cuisine: 'Modern',
    techniques: ['sous-vide', 'sear'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'easy',
    timeMinutes: 150,
    yield: '2 servings',
    protein: 'chicken',
    ingredients: ['Boneless chicken breasts, 2', 'Salt and pepper', 'Thyme, 2 sprigs', 'Neutral oil, 1 tbsp', 'Zip-top bag; circulator or Sous Vide program'],
    steps: [
      'Heat the water bath to 63 °C / 145 °F.',
      'Season the breasts, add the thyme, and seal by water displacement.',
      'Cook 1.5–3 h (2.5–3 cm thick).',
      'Optional: chill in ice water 5 min.',
      'Pat bone-dry. Sear in a smoking-hot pan with oil, 45 s per side.',
      'Slice and serve.'
    ],
    provesSkillIds: ['sous-vide']
  }
];
