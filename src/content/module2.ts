import type { LessonContent, Recipe } from '../types';

// MODULE 2 — Stocks, Fonds & the Mother Sauces (Foundation)

export const M2: Record<string, LessonContent> = {
  '2.1': {
    why:
      'Stock is the backbone of classical French cooking. Sauces, braises, soups and risotto all start with it. A homemade stock has body from gelatin that no carton can match. That body is what makes a pan sauce glossy and a soup coat the spoon. Pros make it weekly, because it turns scraps into the most valuable thing in the walk-in.',
    concept: [
      'A stock is bones and aromatics simmered in water, unseasoned. It is a building block, not a finished dish. The bones give gelatin (from collagen) for body, the mirepoix gives sweetness and depth, and a sachet (parsley stems, thyme, bay leaf, peppercorns) adds aroma.',
      'There are three families. White stock is made from raw (or blanched) chicken or veal bones, and it is pale and clean. Brown stock is made from roasted bones and vegetables plus tomato paste, and it is deep, meaty and amber. Fish fumet is made from lean white-fish bones, sweated with white mirepoix and white wine, and simmered only 30–45 minutes.',
      'The classic ratio is about 1 kg of bones to 1.5 litres of cold water, with mirepoix at about 10% of the bone weight. Simmer times: chicken 3–4 hours, beef or veal 6–8 hours, fish 30–45 minutes. Simmering fish longer makes it bitter and chalky.',
      '"Fond" means two things in French: a stock (fonds de cuisine, the foundations of the kitchen) and the browned bits stuck to a pan after roasting or searing. Both are concentrated flavor. Building a fond on purpose, then dissolving it with liquid (deglazing), is a habit you will use in every module that follows.',
      'Never boil a stock. A rolling boil emulsifies fat and fine particles into the liquid and makes it cloudy and greasy. A bare simmer, with a bubble breaking the surface every second or two, keeps it clear.'
    ],
    technique: [
      {
        heading: 'Brown stock (beef, veal or chicken)',
        steps: [
          'Roast the bones in one layer on a sheet pan at 220 °C / 425 °F for 40–50 min, turning once, until deep mahogany brown. They should not be black.',
          'In the last 15 min, add a large-cut mirepoix (onion, carrot and celery at 2:1:1) and smear the bones with 1–2 tbsp of tomato paste. Roast until the paste darkens to brick red. This is called pincé.',
          'Move everything to a stockpot. Pour off the fat from the sheet pan, set it over a burner, add 250 ml of water and scrape up every brown bit. That is your fond. Pour it into the pot.',
          'Cover with cold water by 5 cm. Bring slowly to a simmer over medium heat. Starting cold pulls out more gelatin and lets proteins rise as scum.',
          'Skim the grey foam as it rises, especially in the first 30 minutes. Add the sachet. Hold at a bare simmer, uncovered, for 6–8 hours (beef or veal) or 3–4 hours (chicken). Top up with water if the bones are exposed.',
          'Strain through a fine-mesh strainer without pressing the solids. Cool fast in an ice bath (see 1.7), refrigerate overnight, then lift off the fat cap.',
          'Cue: the cold stock is set like loose jelly and wobbles when you shake the container. That is the gelatin you were after.'
        ]
      },
      {
        heading: 'White stock and fish fumet',
        steps: [
          'White stock: rinse raw chicken bones (backs, necks, wings), or blanch them (cover with cold water, boil 2 min, drain and rinse). Then follow the brown method without roasting, using onion, celery and leek for a paler color.',
          'Fish fumet: use only lean white-fish frames (halibut, cod, sole, snapper). Remove the gills and blood line, then rinse. Sweat the bones with sliced onion, leek, celery and mushroom in butter for 5 min with no color. Add white wine, cover with cold water, and simmer exactly 30 min. Strain.'
        ]
      },
      {
        heading: 'The Instant Pot shortcut',
        steps: [
          'Use the same roasted bones and mirepoix and fill to the max-fill line. Cook 2 hours on High Pressure (chicken) or 3 hours (beef), then let the pressure release naturally.',
          'The stock comes out clear because it never boils, and it is very gelatinous. It is a legitimate pro shortcut for home cooks.'
        ]
      }
    ],
    proTips: [
      'Keep a freezer bag for chicken backs, wing tips and onion and carrot trim. When it is full, make stock.',
      'Add chicken feet or a split pig\'s trotter for extra gelatin. They make a stock that sets firm.',
      'Do not salt a stock. It will be reduced later, and salt concentrates with it. Season the final dish.',
      'Freeze stock in 250 ml deli containers or ice-cube trays, so you can thaw just what a pan sauce needs.',
      'Reduce a finished brown stock by three-quarters to make glace. Spoon for spoon, it is the most flavor-dense thing in the kitchen.'
    ],
    commonMistakes: [
      { mistake: 'Cloudy, greasy stock.', fix: 'It boiled. Keep it at a bare simmer, start with cold water, and skim early.' },
      { mistake: 'Thin, watery stock that does not set.', fix: 'Too much water, too short a simmer, or bones without much collagen. Use more joints, wings or feet, or reduce it.' },
      { mistake: 'Bitter fish stock.', fix: 'Oily fish, gills left in, or simmered too long. Use lean white fish only, and simmer 30 min.' },
      { mistake: 'Burnt, acrid brown stock.', fix: 'The bones or tomato paste went from brown to black. Pull them at deep mahogany.' }
    ],
    drill:
      'Make one batch of brown stock (beef or chicken) and one quick fish fumet. Chill both overnight. Compare them cold (set or not), then warm 100 ml of each and taste them side by side. Freeze the rest in labeled 250 ml portions, because you will need them in 2.2–2.5.',
    skillCheck: {
      standard:
        'Your brown stock is clear amber (you can see the bottom of a white spoon through it), sets to a loose jelly in the fridge, and tastes deeply roasted and meaty with no bitterness. The fat was removed and it was cooled safely.',
      pass: 'Clear, set and well flavored, cooled and stored properly.',
      fail: 'Cloudy, does not set, or tastes bitter or burnt.'
    },
    checklist: [
      'Bones roasted to deep brown',
      'Pincé the tomato paste',
      'Deglazed the roasting pan (the fond)',
      'Started cold, skimmed, held at a bare simmer',
      'Strained without pressing',
      'Cooled in an ice bath within 2 hours',
      'Stock set to a jelly overnight',
      'Fish fumet made in 30 minutes'
    ],
    relatedLessonIds: ['2.2', '2.5', '2.6', '1.7', '5.2'],
    recipeIds: ['r-brown-stock']
  },

  '2.2': {
    why:
      'The roux is the classic thickener of French cooking, and the base of three of the five mother sauces. Control its color and you control both flavor and thickness. A blond roux gives a creamy béchamel, and a dark roux gives the toasty depth of a gumbo. Pros cook roux by color and smell, never by time.',
    concept: [
      'A roux is equal weights of fat and flour, cooked together. Cooking the flour coats the starch granules in fat, so they disperse in liquid without clumping. It also removes the raw-flour taste.',
      'As a roux darkens it gains flavor but loses thickening power, because the starch breaks down. A dark roux thickens roughly half as much as a blond one, so you use more of it or accept a thinner sauce.',
      'The four colors: white (2–3 min, no color, for béchamel); blond (5–8 min, straw-colored, smells like pie crust, for velouté); brown (15–20 min, peanut-butter colored, for espagnole); dark or "chocolate" (30–45 min, milk-chocolate brown, smells like roasted nuts, for gumbo).',
      'As a rule of thumb, for a medium-bodied sauce use about 60–70 g of roux (half fat, half flour) per litre of liquid. Halve it for a thin soup and add half again for a thick binding sauce.',
      'Temperature contrast prevents lumps. Add cool or room-temperature liquid to a hot roux, or hot liquid to a cooled roux. Hot into hot seizes into lumps.'
    ],
    technique: [
      {
        heading: 'Cooking a roux',
        steps: [
          'Weigh equal amounts of fat and flour (for example, 50 g butter and 50 g flour). For brown and dark roux, use oil or clarified butter, because the milk solids in whole butter burn.',
          'Melt the fat in a heavy-bottomed pan over medium heat. Add all the flour and stir it into a smooth paste with a flat-edged wooden spoon or spatula.',
          'Stir constantly, scraping the whole bottom and the corners. White: 2–3 min, until it bubbles and loosens. Blond: 5–8 min, until straw-colored and smelling of baked pie crust.',
          'Brown: lower the heat to medium-low and keep going for 15–20 min, until it is peanut-butter colored. Dark: medium-low for 30–45 min, until milk-chocolate brown and smelling of roasted nuts. Never walk away.',
          'Cue for "ready": the color is even, it smells toasty (not burnt) and it flows like wet sand.'
        ]
      },
      {
        heading: 'Thickening a liquid with roux',
        steps: [
          'Take the hot roux off the heat for a minute. Whisk in the cool or room-temperature liquid a third at a time, whisking smooth before adding more.',
          'Bring to a simmer, whisking. Starch thickens fully only near boiling point.',
          'Simmer at least 15–20 min, stirring often, to cook out any floury taste. The sauce should taste clean and the texture should be glossy, not pasty.'
        ]
      }
    ],
    proTips: [
      'Make dark roux in the oven: whisk flour into oil in a Dutch oven and bake at 180 °C / 350 °F, stirring every 15 min, for about 1.5 hours. There is far less risk of scorching.',
      'Make a big batch of blond roux, cool it, and keep it in the fridge in a jar. Whisk a spoonful into any simmering liquid for an instant thickener.',
      'Black specks mean it scorched. Throw it out and start again, because burnt roux tastes bitter all the way through the sauce.',
      'For a gluten-free option, use a cornstarch or arrowroot slurry instead, added at the end (see 5.4).'
    ],
    commonMistakes: [
      { mistake: 'Lumps when the liquid goes in.', fix: 'Hot liquid into a hot roux, or too much at once. Use the temperature contrast, add a third at a time, and whisk.' },
      { mistake: 'Raw, floury taste.', fix: 'Not simmered long enough after adding liquid. Give it a full 15–20 min.' },
      { mistake: 'Burnt dark roux.', fix: 'The heat was too high, or you stopped stirring. Use medium-low and keep stirring constantly, or use the oven method.' },
      { mistake: 'A dark roux gravy that stays thin.', fix: 'Dark roux has less thickening power. Use about 50% more, or add a little blond roux.' }
    ],
    drill:
      'Make four small roux side by side, 30 g fat and 30 g flour each: white, blond, brown and dark. Lay a spoonful of each on a white plate, photograph them and smell each one. Then thicken 250 ml of stock with the brown one and 250 ml with the dark one, and compare how thick each sauce is.',
    skillCheck: {
      standard:
        'You can produce a blond, a brown and a dark roux on demand, each an even color with no black specks. When you use one to thicken stock, the sauce comes out smooth with no lumps and no floury taste.',
      pass: 'All three colors hit, and a lump-free sauce.',
      fail: 'Scorch specks, lumps, or a pasty, floury sauce.'
    },
    checklist: ['Weighed fat and flour equally', 'White roux', 'Blond roux', 'Brown roux', 'Dark roux, no scorching', 'Thickened stock with no lumps', 'Simmered out the raw flour taste'],
    relatedLessonIds: ['2.1', '2.3', '12.7'],
    recipeIds: ['r-dark-roux']
  },

  '2.3': {
    why:
      'The mother sauces are the foundation of French sauce work. Auguste Escoffier organized hundreds of classical sauces under these five. Master the mothers and you can make most sauces, because each derivative is a mother plus one or two additions. This is also where you learn the judgement every sauce depends on: nappé, seasoning and a smooth finish.',
    concept: [
      'A roux (equal parts fat and flour, cooked) is the thickener for three of the five.',
      'Béchamel is a white roux plus milk, often with onion and clove. Velouté is a blond roux plus a light (white) stock of chicken, veal or fish. Espagnole is a brown roux plus brown stock, mirepoix and tomato.',
      'Hollandaise is egg yolk plus clarified butter and lemon. It is an emulsion, not a roux sauce, and it gets its own lesson in 6.5. Sauce tomate is tomatoes cooked down with aromatics. Escoffier\'s version used salt pork and a little roux, and modern cooks usually skip the roux.',
      'Nappé is the test for doneness. Dip a spoon, turn it over, and draw a finger across the back. If the line holds clean and does not flood back, the sauce is at nappé.',
      'Demi-glace is espagnole combined with an equal amount of brown stock and reduced by half. It is the base of most classic brown sauces, such as bordelaise and chasseur (see 2.4).'
    ],
    technique: [
      {
        heading: 'Béchamel',
        steps: [
          'Warm 500 ml of milk with half an onion studded with a clove (an oignon piqué) and a bay leaf. Steep 10 min off the heat.',
          'Melt 30 g of butter, add 30 g of flour, and cook to a white roux (2 min, no color).',
          'Take it off the heat. Whisk in the warm milk a little at a time to avoid lumps, removing the onion and bay first.',
          'Simmer 10–15 min, stirring, until it coats the back of a spoon (nappé).',
          'Season with salt, white pepper and a grating of nutmeg. For Mornay, stir in cheese off the heat (see 2.4).'
        ]
      },
      {
        heading: 'Velouté',
        steps: [
          'Cook 30 g butter and 30 g flour to a blond roux (5–7 min, straw color).',
          'Whisk in 500 ml of cool chicken stock a third at a time.',
          'Simmer gently for 20–30 min, skimming any skin. A velouté needs the longer simmer for its velvety texture.',
          'Strain through a fine-mesh strainer. Season lightly.'
        ]
      },
      {
        heading: 'Espagnole and tomate (overview)',
        steps: [
          'Espagnole: brown a small mirepoix in butter, add flour and cook to a brown roux. Add 1 tbsp tomato paste, then 1 L of brown stock and a sachet. Simmer 1.5–2 hours, skimming, until reduced by about a third. Strain.',
          'Tomate: sweat diced onion, carrot and garlic in olive oil (or rendered pork belly). Add 800 g of crushed tomatoes and a sachet. Simmer 45–60 min, then pass through a food mill. Season and balance with a pinch of sugar if the tomatoes are sharp.'
        ]
      }
    ],
    proTips: [
      'Whisk constantly when you add the liquid, and add milk warm and slowly. Then switch to a flat spoon that reaches the corners, where scorching starts.',
      'Lay plastic wrap or a butter paper directly on the surface of a held sauce so it does not form a skin.',
      'Season at the end. A sauce reduces as it simmers, and salt added early will concentrate.',
      'Pass every finished sauce through a fine-mesh strainer. It is the difference between home-smooth and restaurant-smooth.',
      'Use white pepper in white sauces, because black flecks read as dirt.'
    ],
    commonMistakes: [
      { mistake: 'Lumps.', fix: 'The milk was added too fast or too cold. Whisk hard; if they persist, strain or blend.' },
      { mistake: 'Thin sauce.', fix: 'The roux was undercooked or the simmer too short. Simmer longer, or whisk in a little extra roux.' },
      { mistake: 'Grainy cheese in Mornay.', fix: 'It was added over heat. Always add cheese off the heat.' },
      { mistake: 'Scorched bottom with a burnt taste.', fix: 'The heat was too high or the corners were not stirred. Use medium-low heat and a heavy pan. Do not scrape the scorched layer into the sauce.' }
    ],
    drill:
      'Make a blond and a brown roux. Build a béchamel and a velouté and taste them side by side. Then split the béchamel and turn half into Mornay.',
    skillCheck: {
      standard: 'The sauce reaches nappé (coats the spoon and holds a clean line), is smooth (no lumps), and is seasoned to taste.',
      pass: 'Béchamel and velouté both at nappé, smooth and seasoned.',
      fail: 'Lumpy, thin, floury, or underseasoned.'
    },
    checklist: ['Blond roux', 'Brown roux', 'Béchamel to nappé', 'Velouté', 'Mornay'],
    relatedLessonIds: ['2.2', '2.4', '6.5', '10.3'],
    recipeIds: ['r-bechamel-mornay']
  },

  '2.4': {
    why:
      'No restaurant makes 50 sauces from scratch. They make the mothers, then finish them into derivatives in minutes. Learning the family tree means that when a recipe says "sauce suprême" or "bordelaise", you already know how to build it. It is also how you will invent your own sauces later.',
    concept: [
      'Every derivative is a mother sauce plus a flavoring and a finish. The usual additions are a reduction (wine, shallot, herbs), a garnish (mushrooms, capers, herbs) and an enrichment (cream, cheese, butter, or a liaison of yolks and cream).',
      'Béchamel family: Mornay (plus gruyère and parmesan), Soubise (plus puréed sweated onion), crème (plus cream), and Nantua (plus crayfish butter).',
      'Velouté family: suprême (chicken velouté plus cream and butter), allemande (veal velouté plus a yolk-and-cream liaison and lemon), and vin blanc (fish velouté plus white wine and butter).',
      'Espagnole family, by way of demi-glace: bordelaise (red wine, shallot, bone marrow), chasseur (mushrooms, shallot, white wine, tomato), Robert (onion, white wine, Dijon) and Madeira.',
      'Hollandaise family: béarnaise (tarragon reduction), maltaise (blood orange) and mousseline (folded with whipped cream). Tomate family: créole, provençale and portugaise.',
      'A liaison is egg yolks whisked with cream. It thickens and enriches a sauce at the end. You must temper it: whisk a ladle of the hot sauce into the liaison first, then stir that back in, and never let the sauce boil afterward, or the yolks scramble.'
    ],
    technique: [
      {
        heading: 'Mornay (from béchamel)',
        steps: [
          'Bring 500 ml of béchamel to a simmer, then take it off the heat.',
          'Stir in 60 g grated gruyère and 20 g parmesan a handful at a time, until melted and smooth.',
          'Adjust the consistency with a splash of milk. Season with nutmeg and a pinch of cayenne. Use it at once, or hold it covered at the surface.'
        ]
      },
      {
        heading: 'Sauce suprême (from velouté)',
        steps: [
          'Reduce 500 ml of chicken velouté by about a quarter, until it is thicker than nappé.',
          'Whisk in 100 ml of heavy cream and simmer back to nappé.',
          'Off the heat, swirl in 20 g of cold butter. Add a few drops of lemon, season, and strain.'
        ]
      },
      {
        heading: 'Bordelaise (from demi-glace)',
        steps: [
          'Reduce 250 ml of red wine with a minced shallot, a thyme sprig and crushed peppercorns until about 3 tbsp remain.',
          'Add 250 ml of demi-glace. Simmer to nappé and strain.',
          'Finish with poached, diced bone marrow (optional, but classic) and a little cold butter.'
        ]
      }
    ],
    proTips: [
      'Keep a small notebook map of the family tree. A pro can name the derivative from the add-ins alone.',
      'Make a mother sauce on the weekend and finish it two ways in the week. It is the restaurant system at home.',
      'Reductions are where the flavor is. Take wine down until syrupy before adding the mother sauce, or the sauce tastes thin and boozy.',
      'Taste the sauce on the food it is going with. A sauce that is perfect from the spoon can be too salty on a salted steak.'
    ],
    commonMistakes: [
      { mistake: 'Scrambled specks after adding a liaison.', fix: 'It was not tempered, or the sauce boiled afterward. Temper it, then keep the sauce below a simmer.' },
      { mistake: 'A boozy, sharp sauce.', fix: 'The wine reduction was too short. Reduce until syrupy before adding the mother sauce.' },
      { mistake: 'A sauce that tastes of mother sauce plus "something".', fix: 'The flavoring was too timid. Be decisive: real gruyère, plenty of shallot, a properly reduced wine.' }
    ],
    drill:
      'From one batch of béchamel, make Mornay and Soubise. From one batch of velouté, make suprême. Taste all three, then write the family tree from memory: five mothers and at least three derivatives each.',
    skillCheck: {
      standard:
        'You can make three derivative sauces from two mothers, each at nappé, smooth and clearly tasting of its defining addition. From memory, you can write at least 12 derivatives under their correct mothers.',
      pass: 'Three derivatives at nappé, and a correct 12-sauce family tree.',
      fail: 'A sauce broke or scrambled, or the family tree has fewer than 12 correct entries.'
    },
    checklist: ['Mornay from béchamel', 'Soubise from béchamel', 'Suprême from velouté', 'Tempered a liaison', 'Wrote the family tree (12+ sauces)', 'Used one sauce on a croque-monsieur'],
    relatedLessonIds: ['2.3', '6.5', '10.3', '12.1'],
    recipeIds: ['r-croque-monsieur', 'r-bechamel-mornay']
  },

  '2.5': {
    why:
      'Consommé is the classic proof of skill in a French kitchen. It is a stock so clear you can read a coin at the bottom of the bowl, with intensified flavor. The raft technique teaches patience and heat control, and how proteins grab particles out of a liquid. It is the same science behind clarifying butter, wine and cocktails.',
    concept: [
      'Clouding in a stock comes from tiny suspended particles of protein and fat. Clarification traps them in a net of coagulating protein, called the raft.',
      'The raft is lean ground meat (matching the stock), egg whites, a fine mirepoix, a little tomato (its acid helps the proteins set) and herbs. It is mixed into cold, completely defatted stock.',
      'As the stock heats slowly, the egg and meat proteins set at around 60–70 °C. They rise to the top and form a floating crust that filters the liquid as it bubbles up through a vent.',
      'The raft also adds flavor. The meat and mirepoix double the stock\'s intensity, which is why a consommé tastes richer than the stock it started from.',
      'Stirring after the raft forms, or boiling it, breaks the raft and re-clouds everything.'
    ],
    technique: [
      {
        heading: 'Chicken consommé',
        steps: [
          'Start with 2 L of cold, completely defatted chicken stock (white or lightly browned).',
          'Mix the raft in a bowl: 300 g lean ground chicken, 3 egg whites, 150 g fine brunoise mirepoix, 1 chopped tomato, and parsley stems and thyme.',
          'Stir the raft into the cold stock in a tall, narrow pot.',
          'Over medium heat, stir gently and constantly, scraping the bottom, until the liquid is cloudy and steaming (about 50 °C). Then stop stirring for good.',
          'As the raft rises and firms, lower the heat to the barest simmer. Use a spoon to open a 4–5 cm vent (a chimney) in the raft.',
          'Simmer 60–75 min, occasionally basting the raft through the vent. Cue: the liquid bubbling through the vent is crystal clear.',
          'Ladle the consommé out through the vent (do not pour) into a strainer lined with a coffee filter or a damp, doubled cheesecloth.',
          'Blot every trace of fat from the surface with paper towels. Season with salt and taste it hot.'
        ]
      }
    ],
    proTips: [
      'The stock must be cold and fat-free when the raft goes in. Warm stock sets the proteins before they can spread through the liquid.',
      'Use a narrow, tall pot so the raft is thick and the filtering path is long.',
      'Rescue a cloudy consommé with a second, smaller raft of egg whites only, using the same slow method.',
      'Modern restaurants also use gelatin clarification: freeze gelled stock, then thaw it in a cheesecloth-lined strainer in the fridge. Clear liquid drips through. It is good to know, but learn the raft first.'
    ],
    commonMistakes: [
      { mistake: 'Raft sank or broke, and the consommé is cloudy.', fix: 'It was stirred after forming, or it boiled. Stop stirring at about 50 °C, then hold the barest simmer.' },
      { mistake: 'Fat beads on the surface.', fix: 'The stock was not fully defatted, or it needs blotting. Chill the stock and lift the fat first, and blot the finished consommé with paper towels.' },
      { mistake: 'Raft burnt onto the bottom.', fix: 'You stopped stirring before it rose. Stir and scrape the bottom until the liquid turns cloudy and steaming.' },
      { mistake: 'Bland result.', fix: 'Weak stock or too little raft. Use a stock that sets to jelly, and don\'t skimp on the meat.' }
    ],
    drill: 'Make 1 L of chicken consommé from your 2.1 stock. Serve it in a white bowl with a coin underneath.',
    skillCheck: {
      standard:
        'You can read the date on a coin under 5 cm of consommé in a white bowl. There is no fat on the surface, and it tastes more intense than the stock it started from.',
      pass: 'A coin-clear, fat-free, deeply flavored consommé.',
      fail: 'Haze, fat beads, or it tastes no better than the stock.'
    },
    checklist: ['Defatted cold stock', 'Raft mixed with lean meat, whites and mirepoix', 'Stirred until about 50 °C, then stopped', 'Vent opened', 'Barest simmer for 60+ min', 'Ladled and filtered', 'Blotted fat-free', 'Passed the coin test'],
    relatedLessonIds: ['2.1', '2.6', '6.5'],
    recipeIds: ['r-chicken-consomme']
  },

  '2.6': {
    why:
      'Stock is the French base, but every cuisine on the World Road (Module 12) has its own. Japanese dashi takes 30 minutes and no bones. Knowing the difference between a broth, a stock and a dashi, and when each one fits, is the bridge from the French spine to multi-cuisine cooking. Dashi is also the clearest lesson in umami.',
    concept: [
      'A stock is made from bones, has gelatin body, is unseasoned, and is a building block. A broth is made from meat (and often bones), is seasoned, has less body, and is a finished dish you can drink. A dashi is a quick infusion of kombu seaweed with bonito flakes or dried shiitake. It has almost no body but carries intense umami, and it is ready in minutes.',
      'Umami comes from glutamate (in kombu, tomatoes and parmesan) and from nucleotides: inosinate (in bonito, meat and fish) and guanylate (in dried shiitake). Together they are synergistic. Glutamate plus a nucleotide tastes many times more savory than either alone, which is why kombu and bonito are a pair.',
      'Ichiban dashi (first dashi) is the clear, delicate one, for clear soups. Niban dashi (second dashi) re-simmers the used ingredients for a stronger, cloudier stock for miso soup and simmered dishes. Kombu-shiitake dashi (shojin dashi) is fully plant-based.',
      'Heat is the risk with kombu. Above about 80 °C it turns slimy and releases bitter, oceanic notes. Cold-brewing or gentle heating gives the clean flavor.'
    ],
    technique: [
      {
        heading: 'Kombu-shiitake dashi (cold brew)',
        steps: [
          'Wipe 10 g of kombu with a damp cloth. Do not wash off the white powder, because that is glutamate.',
          'Put the kombu, 4 dried shiitake caps and 1 L of cold water in a jar. Refrigerate 8–12 hours (overnight).',
          'Remove the kombu and shiitake. Slice the shiitake for the soup. The dashi keeps 3 days in the fridge.'
        ]
      },
      {
        heading: 'Ichiban dashi (kombu and bonito)',
        steps: [
          'Soak 10 g of kombu in 1 L of water for 30 min.',
          'Heat slowly over medium-low. Just before it boils, when small bubbles cling to the kombu (about 80 °C), remove the kombu.',
          'Bring it to a brief boil, turn off the heat, and add 20 g of katsuobushi (bonito flakes). Let them steep 2 min, until they sink.',
          'Strain through a cloth-lined strainer and let it drip. Do not squeeze, or the dashi turns cloudy and fishy.'
        ]
      }
    ],
    proTips: [
      'Taste the dashi plain, then with a pinch of salt. Salt "switches on" umami, and the difference is dramatic.',
      'Save the used kombu and bonito for niban dashi, or simmer them with soy and mirin into a rice topping (furikake).',
      'For a quick Western broth, simmer a stock with a parmesan rind. It is the same glutamate trick.',
      'Use dashi in Western cooking too: it makes a brilliant risotto liquid or a pan sauce for fish.'
    ],
    commonMistakes: [
      { mistake: 'Slimy, bitter dashi.', fix: 'The kombu was boiled. Remove it before the boil, or cold-brew.' },
      { mistake: 'Cloudy, fishy dashi.', fix: 'The bonito was squeezed or boiled too long. Steep it off the heat and let it drip.' },
      { mistake: 'Calling a stock a broth (or the reverse) and seasoning it wrong.', fix: 'A stock stays unseasoned until it becomes a dish. A broth is seasoned to drink.' }
    ],
    drill:
      'Cold-brew a kombu-shiitake dashi and make a quick ichiban dashi. Taste each plain, then salted, next to your 2.1 stock. Use one dashi to make a simple miso soup: whisk in 3 tbsp of miso off the boil and add tofu and scallion.',
    skillCheck: {
      standard:
        'Your dashi is clear, clean and savory, with no slime and no bitterness. You can explain the difference between a broth, a stock and a dashi, and name the umami pairing that makes dashi work.',
      pass: 'A clean dashi and the explanation is correct.',
      fail: 'Slimy or bitter dashi, or the three bases are mixed up.'
    },
    checklist: ['Cold-brewed kombu-shiitake dashi', 'Made ichiban dashi', 'Tasted plain vs salted', 'Compared with stock', 'Made miso soup'],
    relatedLessonIds: ['2.1', '12.3', '10.1'],
    recipeIds: ['r-kombu-shiitake-dashi']
  }
};

export const M2_RECIPES: Recipe[] = [
  {
    id: 'r-brown-stock',
    name: 'Brown stock (fond brun)',
    cuisine: 'French',
    techniques: ['stock', 'roast', 'deglaze'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'medium',
    timeMinutes: 420,
    yield: '~3 L',
    protein: 'beef',
    vegetable: ['onion', 'carrot', 'celery'],
    ingredients: [
      'Beef or veal bones (knuckles, marrow, neck), 3 kg; or chicken backs and wings',
      'Onion, large dice, 300 g',
      'Carrot, large dice, 150 g',
      'Celery, large dice, 150 g',
      'Tomato paste, 30 g',
      'Cold water, about 4.5 L',
      'Sachet: parsley stems, 2 thyme sprigs, 1 bay leaf, 8 peppercorns'
    ],
    steps: [
      'Roast the bones at 220 °C / 425 °F, 40–50 min, turning once, until deep mahogany.',
      'Add the mirepoix and smear the bones with tomato paste. Roast 15 min more, until the paste is brick red.',
      'Move to a stockpot. Deglaze the sheet pan with 250 ml of water, scraping up the fond, and add it to the pot.',
      'Cover with cold water by 5 cm. Bring slowly to a bare simmer and skim. Add the sachet.',
      'Simmer uncovered 6–8 h (chicken: 3–4 h). Skim and top up as needed.',
      'Strain without pressing. Cool in an ice bath, refrigerate overnight, and lift off the fat. It should set to a jelly.'
    ],
    provesSkillIds: ['stock', 'fond']
  },
  {
    id: 'r-dark-roux',
    name: 'Dark roux and a smoky gumbo-style gravy',
    cuisine: 'Southern',
    techniques: ['roux'],
    season: ['autumn', 'winter'],
    difficulty: 'medium',
    timeMinutes: 60,
    yield: '~600 ml gravy',
    vegetable: ['onion', 'bell pepper', 'celery'],
    ingredients: [
      'Neutral oil, 60 g',
      'All-purpose flour, 60 g',
      'Onion, small dice, 100 g; green bell pepper, small dice, 60 g; celery, small dice, 60 g (the "holy trinity")',
      'Garlic, minced, 2 cloves',
      'Chicken or brown stock, cool, 600 ml',
      'Thyme, bay, cayenne, salt'
    ],
    steps: [
      'In a heavy pot over medium heat, whisk the oil and flour smooth. Lower to medium-low.',
      'Stir constantly with a flat wooden spoon for 30–40 min, through blond, peanut butter and finally milk-chocolate brown. It should smell of roasted nuts.',
      'Add the trinity. It stops the roux darkening and softens in the heat. Stir 5 min, then add the garlic.',
      'Whisk in the cool stock a third at a time. Add the thyme and bay.',
      'Simmer 20 min. Season with salt and cayenne. Use it as a gumbo base, or over rice and sausage.'
    ],
    provesSkillIds: ['roux']
  },
  {
    id: 'r-bechamel-mornay',
    name: 'Béchamel and Mornay',
    cuisine: 'French',
    techniques: ['roux', 'mother sauce'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'easy',
    timeMinutes: 30,
    yield: '~500 ml',
    ingredients: [
      'Whole milk, 500 ml',
      'Half an onion studded with 1 clove; 1 bay leaf',
      'Butter, 30 g; flour, 30 g',
      'Salt, white pepper, nutmeg',
      'For Mornay: gruyère, grated, 60 g; parmesan, 20 g'
    ],
    steps: [
      'Warm the milk with the studded onion and bay leaf. Steep 10 min, then remove them.',
      'Melt the butter, add the flour, and cook 2 min to a white roux with no color.',
      'Off the heat, whisk in the warm milk a little at a time until smooth.',
      'Simmer 10–15 min, stirring, until nappé (a finger line on the spoon holds).',
      'Season with salt, white pepper and nutmeg. That is béchamel.',
      'For Mornay, take it off the heat and stir in the cheeses until smooth.'
    ],
    provesSkillIds: ['roux', 'mother-sauces']
  },
  {
    id: 'r-croque-monsieur',
    name: 'Croque-monsieur with Mornay',
    cuisine: 'French',
    techniques: ['mother sauce', 'derivative sauce', 'gratiné'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'easy',
    timeMinutes: 25,
    yield: '2 sandwiches',
    protein: 'ham',
    ingredients: [
      'Pain de mie or good white sandwich bread, 4 slices',
      'Dijon mustard, 2 tsp',
      'Jambon de Paris or good cooked ham, 120 g',
      'Gruyère, grated, 80 g',
      'Mornay sauce, 200 ml (see the béchamel and Mornay recipe)',
      'Butter, 20 g'
    ],
    steps: [
      'Heat the oven broiler (grill). Butter the outsides of the bread.',
      'Spread the insides with Dijon. Layer ham and half the gruyère and close the sandwiches.',
      'Toast both sides in a pan over medium heat until golden, about 2 min a side.',
      'Move to a sheet pan. Spread the Mornay thickly over the tops and scatter the remaining gruyère.',
      'Broil 2–3 min until bubbling and spotted brown. Rest 1 min before cutting.'
    ],
    provesSkillIds: ['sauce-derivation']
  },
  {
    id: 'r-chicken-consomme',
    name: 'Chicken consommé',
    cuisine: 'French',
    techniques: ['clarification', 'stock'],
    season: ['autumn', 'winter'],
    difficulty: 'hard',
    timeMinutes: 120,
    yield: '~1.5 L',
    protein: 'chicken',
    vegetable: ['onion', 'carrot', 'celery', 'tomato'],
    ingredients: [
      'Chicken stock, cold and fully defatted, 2 L',
      'Lean ground chicken (breast), 300 g',
      'Egg whites, 3',
      'Mirepoix, fine brunoise, 150 g',
      'Tomato, chopped, 1',
      'Parsley stems, thyme, bay, 6 peppercorns',
      'Salt to finish; brunoise vegetables or chervil to garnish'
    ],
    steps: [
      'Mix the ground chicken, whites, mirepoix, tomato and herbs in a bowl. This is the raft.',
      'Stir the raft into the cold stock in a tall, narrow pot.',
      'Heat over medium, stirring and scraping the bottom gently, until cloudy and steaming (about 50 °C). Stop stirring.',
      'When the raft rises and firms, lower to the barest simmer and open a vent with a spoon.',
      'Simmer 60–75 min, basting through the vent now and then.',
      'Ladle out through the vent into a strainer lined with a coffee filter or damp cheesecloth.',
      'Blot off all fat with paper towels. Season. Serve with a few blanched brunoise vegetables.'
    ],
    provesSkillIds: ['clarification']
  },
  {
    id: 'r-kombu-shiitake-dashi',
    name: 'Kombu-shiitake dashi and a simple miso soup',
    cuisine: 'Japanese',
    techniques: ['infusion', 'flavor base'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'easy',
    timeMinutes: 15,
    yield: '1 L dashi; 4 bowls of soup',
    vegetable: ['shiitake', 'scallion'],
    ingredients: [
      'Kombu, 10 g, wiped (not washed)',
      'Dried shiitake, 4 caps',
      'Cold water, 1 L',
      'For soup: white or awase miso, 3 tbsp; silken tofu, 150 g, 1 cm cubes; scallion, thinly sliced'
    ],
    steps: [
      'Combine the kombu, shiitake and water in a jar. Refrigerate 8–12 h (start it the night before).',
      'Remove the kombu and shiitake. Slice the shiitake.',
      'Warm the dashi to just below a simmer with the sliced shiitake and tofu.',
      'Off the heat, whisk the miso into a ladle of dashi until smooth, then stir it back in. Never boil miso, because it dulls the aroma.',
      'Serve topped with scallion.'
    ],
    provesSkillIds: ['flavor-bases']
  }
];
