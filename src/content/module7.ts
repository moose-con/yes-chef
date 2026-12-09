import type { LessonContent, Recipe } from '../types';

// MODULE 7 — Pasta & Grains (Core)

export const M7: Record<string, LessonContent> = {
  '7.1': {
    why:
      'In Italy, the choice between dried and fresh pasta, and which shape, is as deliberate as choosing the sauce. Neither is "better". They are different ingredients with different jobs. Pairing correctly is the first step to cooking Italian food the way Italians do, and it changes how every sauce you make lands on the plate.',
    concept: [
      'Dried pasta is durum-wheat semolina and water, extruded through a die and dried slowly. It is firm, with a clean "al dente" bite that holds up to robust, oil-based and tomato sauces. It is the backbone of southern Italian cooking.',
      'Bronze-die dried pasta has a rough, chalky surface that grips sauce and releases starch, which helps emulsify the sauce (7.3). Teflon-die pasta is smooth and shiny, so sauces slide off. Pay the extra euro for bronze-cut.',
      'Fresh egg pasta is soft wheat flour ("00") and eggs, rolled into sheets. It is tender, rich and porous, and drinks up butter, cream and delicate ragùs. It is the tradition of northern Italy, especially Emilia-Romagna: tagliatelle, lasagne and filled pastas.',
      'Shape follows sauce. Long and thin (spaghetti, linguine) suits oil-based, light tomato and seafood sauces. Long and wide (tagliatelle, pappardelle) suits rich meat ragùs and butter sauces. Tubes, especially ridged ones (rigatoni, penne), suit chunky sauces and baked dishes, because the sauce gets inside. Twists and curls (fusilli, trofie, gemelli) suit pesto and sauces that cling. Small shapes (orzo, ditalini) go in soups.',
      'Rule of thumb: the chunkier the sauce, the bigger or more hollow the shape. The more delicate the sauce, the thinner the pasta.'
    ],
    technique: [
      {
        heading: 'Read a pasta box like a pro',
        steps: [
          'Check the ingredients. Dried should be only "durum wheat semolina" and water. Egg pasta lists eggs.',
          'Look for "bronze-die" (trafilata al bronzo) and a matte, slightly rough surface.',
          'Note the cooking time, then plan to pull 1–2 minutes early to finish in the sauce (7.3).',
          'Cue: bronze-die pasta looks matte and feels slightly rough, like fine sandpaper. Teflon-die pasta is shiny and smooth.'
        ]
      },
      {
        heading: 'Pairing exercise',
        steps: [
          'For each of five sauces (aglio e olio, ragù bolognese, pesto, a chunky sausage sauce, butter and parmesan), write the pasta shape you would choose, dried or fresh, and why.',
          'Check yourself against the rules above.',
          'Cue: when you cook it with the right shape, the sauce clings to every piece and nothing is left pooled in the bowl.'
        ]
      }
    ],
    proTips: [
      'Tagliatelle al ragù, not spaghetti bolognese. In Bologna the rich meat sauce goes on fresh egg ribbons.',
      'Buy two or three quality dried shapes and learn them well, rather than ten cheap ones.',
      'Dried pasta is not a compromise. Many top Italian restaurants serve dried for their seafood and tomato dishes.',
      'Weight per person: 80–100 g of dried as a primo (first course), 100–120 g as a main. Fresh: 100–130 g.'
    ],
    commonMistakes: [
      { mistake: 'Delicate butter sauce on thick rigatoni, or chunky ragù on angel hair.', fix: 'Match the weight of the shape to the weight of the sauce.' },
      { mistake: 'Smooth, cheap pasta that doesn\'t hold sauce.', fix: 'Use bronze-die pasta.' },
      { mistake: 'Assuming fresh is always better.', fix: 'Choose by the sauce, not by effort.' }
    ],
    drill: 'Do the five-sauce pairing exercise on paper. Then cook the same simple tomato sauce with spaghetti and with rigatoni, taste both, and note how differently the sauce lands.',
    skillCheck: {
      standard: 'You correctly pair all five sauces with a shape and a type, and can explain each choice in one sentence.',
      pass: 'All five pairings defended correctly.',
      fail: 'Two or more mismatches, or no reasoning given.'
    },
    checklist: ['Read a pasta label', 'Bought one bronze-die pasta', 'Five-sauce pairing exercise', 'Wrote a one-sentence reason for each', 'Cooked one sauce with two shapes', 'Spaghetti vs rigatoni tasting notes'],
    relatedLessonIds: ['7.2', '7.3', '12.2'],
    recipeIds: ['r-pomodoro-two-shapes'],
    demo: 'The pairing exercise and a two-shape tasting.'
  },

  '7.2': {
    why:
      'Fresh egg pasta is one of the most rewarding things you can make by hand: four ingredients, a rolling machine, and an hour later, silky tagliatelle that no store can match. You own the stand-mixer pasta attachment, so this is a core lesson. It teaches dough feel, gluten and resting, which you will use again in baking (Module 8).',
    concept: [
      'The base ratio is 100 g of "00" flour to 1 large egg (about 55 g) per serving. "00" is finely milled soft wheat, which makes silky pasta. Some cooks swap in 20–30% semolina for more bite. Extra yolks make richer, more golden pasta.',
      'Kneading develops gluten, the stretchy protein network, so the dough can be rolled thin without tearing. Resting (30 min or more, wrapped) relaxes that gluten and lets the flour fully hydrate. An unrested dough fights back and shrinks.',
      'Hydration is the variable. Eggs vary in size, so judge by feel: the dough should be firm, smooth and dry to the touch, like soft modeling clay. Sticky dough jams the rollers, and dry, crumbly dough cracks.',
      'Lamination on the rollers: passing the dough through the widest setting several times, folding it in thirds each time, finishes the kneading and gives a smooth, even sheet.',
      'Thickness on a KitchenAid-style roller: setting 5–6 for tagliatelle and fettuccine, 6–7 for filled pasta like ravioli, and 7–8 for very fine sheets. You should just see your hand through a sheet at 6.'
    ],
    technique: [
      {
        heading: 'Make the dough',
        steps: [
          'Weigh 300 g of "00" flour onto a clean counter and make a wide well. Crack 3 large eggs into it (plus 1 extra yolk for richness, optional).',
          'Beat the eggs with a fork, gradually pulling flour in from the inner wall of the well, until a shaggy mass forms. Use a bench scraper to bring it together.',
          'Knead 8–10 min, pushing with the heel of your hand, folding and turning, until smooth, elastic and silky. Cue: it springs back slowly when poked.',
          'Too sticky? Dust in a little flour. Too dry and cracking? Wet your hands and keep kneading.',
          'Wrap it tightly and rest 30 min at room temperature (or up to a day in the fridge, brought back to room temperature).',
          'Stand-mixer option: mix with the flat beater 1 min, then knead with the dough hook 2–3 min, then finish 2 min by hand to feel the texture.'
        ]
      },
      {
        heading: 'Roll and cut tagliatelle',
        steps: [
          'Fit the roller attachment, set to 1, with the mixer on speed 2. Cut the dough in four, keep three wrapped, and flatten one into a rectangle.',
          'Pass it through setting 1, fold it in thirds, and pass again, 3–4 times, until smooth with straight edges.',
          'Pass once each through settings 2, 3, 4 and 5 (and 6 for thinner). Support the sheet with your palm and dust with semolina if it gets tacky.',
          'Let the sheet dry 5–10 min, until it feels like leather, not tacky. Then cut with the fettuccine cutter, or fold loosely and slice into 7–8 mm ribbons by hand.',
          'Toss the ribbons in semolina and coil them into loose nests.',
          'Cook in well-salted boiling water for 1.5–3 min, until tender with a slight bite, and finish in the sauce (7.3).'
        ]
      }
    ],
    proTips: [
      'Dust with semolina, not flour. It doesn\'t get absorbed, so the pasta doesn\'t turn gummy.',
      'Fresh pasta cooks in a couple of minutes. Have the sauce ready and waiting.',
      'Freeze nests on a tray, then bag them. Cook from frozen, adding about 1 minute.',
      'Keep the sheets you aren\'t working with covered, or they dry and crack.'
    ],
    commonMistakes: [
      { mistake: 'Dough sticks to the rollers.', fix: 'Too wet, or the sheet is too tacky. Dust with semolina, and let the sheets dry a little.' },
      { mistake: 'Dough tears or crumbles.', fix: 'Too dry, under-kneaded, or not rested. Knead fully, rest 30 min, and laminate at setting 1.' },
      { mistake: 'Dough shrinks back.', fix: 'Not rested enough. Rest it longer.' },
      { mistake: 'Gummy, clumped ribbons.', fix: 'Cut while too wet, or not dusted. Dry the sheet to leathery and toss the ribbons in semolina.' }
    ],
    drill: 'Make a 3-egg batch, roll it and cut tagliatelle. Cook one nest plain with butter and parmesan to taste the pasta itself. Freeze the rest.',
    skillCheck: {
      standard: 'Your dough is smooth and silky, your sheets are even with clean edges at setting 5–6, your ribbons are uniform and separate, and the cooked pasta is tender with a slight bite.',
      pass: 'Silky dough, even sheets, separate ribbons, good bite.',
      fail: 'Torn or uneven sheets, clumped ribbons, or gummy pasta.'
    },
    checklist: ['Weighed flour and eggs', 'Kneaded to smooth and elastic', 'Rested 30 min', 'Laminated at setting 1', 'Rolled to setting 5–6', 'Dried and cut ribbons', 'Nests in semolina', 'Cooked and tasted'],
    relatedLessonIds: ['7.1', '7.3', '8.1', '12.2'],
    recipeIds: ['r-tagliatelle']
  },

  '7.3': {
    why:
      'Most home pasta is cooked fine and then sauced badly: drained, dumped in a bowl and topped with sauce. Italian cooks finish the pasta in the sauce with starchy cooking water, so it becomes one silky, clinging dish. That last two minutes is the whole difference between home pasta and restaurant pasta.',
    concept: [
      'Salt the water to about 1%, or 10 g per litre. Pasta absorbs it, so this is your only chance to season the pasta itself. The water should taste pleasantly seasoned, like a good soup, not like the sea.',
      'Oil in the water does nothing useful except coat the pasta so the sauce slides off. Stir in the first minute instead, so it doesn\'t stick.',
      'You don\'t need a huge pot. Less water (about 3 L per 500 g) is starchier, and starchy water is the secret ingredient.',
      'Al dente means "to the tooth". It is cooked through but with a firm center, and a tiny white dot is still visible when you bite a piece in half.',
      'Mantecare: pasta pulled 1–2 minutes early finishes in the sauce with a splash of pasta water over heat, tossed vigorously. The starch emulsifies the fat and water into a glossy sauce that coats every strand.'
    ],
    technique: [
      {
        heading: 'Spaghetti aglio, olio e peperoncino',
        steps: [
          'Bring 3 L of water to a boil and add 30 g of salt. Add 250 g of bronze-die spaghetti and stir for the first minute.',
          'Meanwhile, in a wide pan, warm 80 ml of olive oil over medium-low with 4 thinly sliced garlic cloves and ½–1 tsp of chili flakes. Cook gently until the garlic is pale gold, not brown, about 3–4 min. Then turn off the heat.',
          'Taste the pasta 2 min before the package time. Pull it when it still has a firm white core.',
          'Scoop out a mug of pasta water, then move the pasta with tongs straight into the garlic oil. A little water clinging to it is good.',
          'Add 80 ml of pasta water, turn the heat to high, and toss and stir vigorously for 1–2 min. Cue: the oil and water turn into a cloudy, glossy sauce that clings, with no oil pooling.',
          'Off the heat, add chopped parsley and a final drizzle of oil. Adjust with more pasta water if it tightens. Serve immediately.'
        ]
      }
    ],
    proTips: [
      'Always save a mug of pasta water before draining. Use it to loosen or emulsify any sauce.',
      'Never rinse cooked pasta (except for cold pasta salads). You wash off the starch that binds the sauce.',
      'Use tongs for long pasta and a spider for short. Moving pasta directly to the sauce keeps it hot and starchy.',
      'The sauce waits for the pasta, never the other way around.'
    ],
    commonMistakes: [
      { mistake: 'Bland pasta.', fix: 'The water was underseasoned. Use about 10 g of salt per litre.' },
      { mistake: 'Mushy pasta.', fix: 'Cooked to package time before going into the sauce. Pull 1–2 min early.' },
      { mistake: 'Oily or watery sauce at the bottom of the bowl.', fix: 'Not emulsified. Toss hard with pasta water over high heat.' },
      { mistake: 'Burnt garlic.', fix: 'The oil was too hot. Start the garlic in cool oil over medium-low and stop at pale gold.' }
    ],
    drill: 'Make aglio e olio twice: once drained and topped (the home way), once finished in the pan with pasta water. Taste them side by side.',
    skillCheck: {
      standard: 'Your pasta is al dente (a faint firm center), seasoned through, and coated in a glossy, emulsified sauce with no oil or water pooling on the plate.',
      pass: 'Al dente, seasoned, emulsified.',
      fail: 'Mushy, bland, or a broken, pooling sauce.'
    },
    checklist: ['Salted water to 1%', 'Stirred in the first minute', 'Pulled 1–2 min early', 'Saved pasta water', 'Finished in the pan with water', 'Glossy emulsion', 'Comparison done'],
    relatedLessonIds: ['7.1', '7.2', '12.2', '6.5'],
    recipeIds: ['r-aglio-olio']
  },

  '7.4': {
    why:
      'Risotto is the Italian lesson in starch and patience. The creamy texture comes entirely from the rice itself, released by toasting, gradual liquid and a vigorous finish, with no cream. It teaches the mantecatura, the beaten-in butter-and-cheese finish, and the all\'onda ("wave") consistency every Italian chef judges by.',
    concept: [
      'Risotto rice (Carnaroli, the chef\'s favorite and the most forgiving; Arborio, the most common; Vialone Nano, best for very fluid risotto) has short, plump grains rich in amylopectin starch. The surface starch dissolves into the liquid to make the creamy sauce, while the core stays firm.',
      'Tostatura means toasting the dry rice in fat for 2–3 minutes until the grains are hot and the edges translucent. This seals the outer starch so the grains stay distinct and absorb liquid evenly.',
      'Add hot stock gradually, a ladle at a time, stirring often (not necessarily constantly). The agitation rubs starch off the grains. Cold stock shocks the rice and stalls the cooking.',
      'Timing: about 16–18 minutes from the first ladle. Taste from 14 minutes. Done is tender with a faint bite at the center, never chalky and never mushy.',
      'Mantecatura: off the heat, beat in cold butter cubes and grated parmesan vigorously. This emulsifies the starchy liquid into a glossy sauce. Rest it 1–2 minutes, covered.',
      'All\'onda: spooned onto a plate, it spreads in a gentle wave and settles flat. It should never stand in a stiff mound.'
    ],
    technique: [
      {
        heading: 'Risotto alla parmigiana',
        steps: [
          'Keep 1.2 L of chicken stock (2.1) at a bare simmer in a pot beside the risotto.',
          'In a wide, heavy pan, sweat 1 brunoise shallot in 20 g of butter and 1 tbsp of olive oil over medium heat, 2–3 min, with no color.',
          'Add 300 g of Carnaroli. Toast 2–3 min, stirring, until the grains are hot to the touch and their edges look translucent.',
          'Add 100 ml of dry white wine. Stir until it is almost fully absorbed.',
          'Add a ladle of hot stock and stir until mostly absorbed, then add the next. Keep it at a lively simmer. The rice should always be just covered by a loose, bubbling liquid.',
          'From 14 min, taste. At about 16–18 min, when the rice is tender with a faint bite, add a final half-ladle so it is slightly soupy.',
          'Off the heat, add 50 g of cold butter cubes and 60 g of finely grated parmesan. Beat vigorously with a wooden spoon for 30–60 s until glossy and creamy. Season.',
          'Cover and rest 1 min. Serve on warm flat plates, and tap the plate so it spreads all\'onda.'
        ]
      }
    ],
    proTips: [
      'Restaurant method: par-cook risotto for 10–12 min, spread it on a sheet pan to cool, and refrigerate. Finish to order in 6–7 min with hot stock and the mantecatura.',
      'Instant Pot option: after toasting and adding the wine, add all the stock (about 2.5× the rice volume) and cook 6 min on High, quick release, then do the mantecatura. It is very good, though less nuanced.',
      'Fold in add-ins (sautéed mushrooms, peas, saffron for alla milanese) near the end or during the mantecatura.',
      'Season carefully. Parmesan and reduced stock are both salty.'
    ],
    commonMistakes: [
      { mistake: 'Gluey, stodgy risotto.', fix: 'Overcooked or under-liquid, or rested too long. Pull it slightly soupy and serve at once.' },
      { mistake: 'Chalky centers.', fix: 'Undercooked, or the stock was cold. Keep the stock simmering and taste from 14 min.' },
      { mistake: 'Soupy and separated.', fix: 'No mantecatura, or not beaten hard enough. Beat the cold butter and cheese in vigorously, off the heat.' },
      { mistake: 'Mushy grains.', fix: 'Not toasted, or the wrong rice. Toast it properly and use Carnaroli or Arborio.' }
    ],
    drill: 'Make risotto alla parmigiana with your homemade stock. Plate it and tap the plate to check the wave. Note the time to done on your stove.',
    skillCheck: {
      standard: 'Each grain is distinct and tender with a faint bite, the risotto flows all\'onda when the plate is tapped, it is glossy from the mantecatura, and it is seasoned.',
      pass: 'Distinct grains, all\'onda, glossy, seasoned.',
      fail: 'Gluey, chalky, soupy and separated, or a stiff mound.'
    },
    checklist: ['Stock kept simmering', 'Shallot sweated', 'Rice toasted (tostatura)', 'Wine absorbed', 'Stock added a ladle at a time', 'Tasted from 14 min', 'Mantecatura off the heat', 'All\'onda on the plate'],
    relatedLessonIds: ['7.3', '2.1', '2.6', '12.2'],
    recipeIds: ['r-risotto-parmigiana']
  }
};

export const M7_RECIPES: Recipe[] = [
  {
    id: 'r-pomodoro-two-shapes',
    name: 'Sugo di pomodoro on two shapes (spaghetti vs rigatoni)',
    cuisine: 'Italian',
    techniques: ['pasta choice', 'cook pasta', 'tomato sauce'],
    season: ['summer', 'autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 40,
    yield: '4 small tasting portions',
    vegetable: ['tomato', 'garlic', 'basil'],
    ingredients: ['Whole peeled tomatoes, 800 g can, crushed by hand', 'Olive oil, 4 tbsp; garlic, 2 cloves, smashed', 'Basil, a few leaves; salt', 'Bronze-die spaghetti, 150 g, and rigatoni, 150 g', 'Parmigiano to finish'],
    steps: [
      'Warm the oil and garlic gently until the garlic is pale gold, then add the tomatoes and a pinch of salt.',
      'Simmer 20–25 min, until the oil glistens on the surface and the sauce is thick enough to hold a line drawn with a spoon. Add the basil and remove the garlic.',
      'Cook the two shapes in separate pots of 1% salted water, pulling each 1–2 min early.',
      'Finish each in half the sauce with a splash of pasta water, tossing 1 min until glossy.',
      'Taste side by side and note which shape carries the sauce better, and why.'
    ],
    provesSkillIds: ['pasta-choice']
  },
  {
    id: 'r-tagliatelle',
    name: 'Fresh egg tagliatelle with butter and parmesan',
    cuisine: 'Italian',
    techniques: ['fresh pasta', 'knead', 'roll'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    difficulty: 'medium',
    timeMinutes: 90,
    yield: '3 servings',
    protein: 'egg',
    ingredients: [
      '"00" flour, 300 g (or 240 g "00" plus 60 g semolina)',
      'Large eggs, 3 (plus 1 yolk, optional)',
      'Semolina, for dusting',
      'To serve: butter, 60 g; parmigiano-reggiano, grated, 50 g; pasta water; black pepper'
    ],
    steps: [
      'Make a well, beat in the eggs, gather the dough, and knead 8–10 min until silky.',
      'Wrap and rest 30 min.',
      'Roll quarters on the attachment: setting 1 with folds 3–4 times, then through to setting 5–6.',
      'Dry the sheets 5–10 min, cut into tagliatelle, toss in semolina and make nests.',
      'Cook in salted boiling water 1.5–3 min.',
      'Toss in a pan with the butter and a ladle of pasta water until glossy. Off the heat, add the parmesan and pepper.'
    ],
    provesSkillIds: ['fresh-pasta']
  },
  {
    id: 'r-aglio-olio',
    name: 'Spaghetti aglio, olio e peperoncino',
    cuisine: 'Italian',
    techniques: ['cook pasta', 'emulsion'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 20,
    yield: '2 servings',
    vegetable: ['garlic', 'parsley'],
    ingredients: ['Bronze-die spaghetti, 250 g', 'Salt, 30 g for 3 L water', 'Extra-virgin olive oil, 80 ml plus a drizzle', 'Garlic, 4 cloves, thinly sliced', 'Chili flakes, ½–1 tsp', 'Parsley, chopped, a handful'],
    steps: [
      'Boil the salted water and cook the spaghetti, stirring at first.',
      'Warm the oil, garlic and chili gently until the garlic is pale gold, then turn off the heat.',
      'Pull the pasta 2 min early. Save a mug of water and move the pasta into the pan.',
      'Add 80 ml of pasta water and toss over high heat 1–2 min until emulsified and glossy.',
      'Off the heat, add the parsley and a drizzle of oil. Serve immediately.'
    ],
    provesSkillIds: ['cook-pasta']
  },
  {
    id: 'r-risotto-parmigiana',
    name: 'Risotto alla parmigiana',
    cuisine: 'Italian',
    techniques: ['risotto', 'mantecatura'],
    season: ['autumn', 'winter', 'spring'],
    difficulty: 'medium',
    timeMinutes: 35,
    yield: '4 servings as a primo',
    vegetable: ['shallot'],
    ingredients: [
      'Carnaroli rice, 300 g',
      'Chicken stock, 1.2 L, kept at a simmer',
      'Shallot, brunoise, 1',
      'Butter, 20 g for the shallot plus 50 g cold, cubed; olive oil, 1 tbsp',
      'Dry white wine, 100 ml',
      'Parmigiano-reggiano, finely grated, 60 g; salt'
    ],
    steps: [
      'Sweat the shallot in the butter and oil, with no color.',
      'Toast the rice 2–3 min until hot and translucent at the edges.',
      'Add the wine and stir until absorbed.',
      'Add hot stock a ladle at a time, stirring often, for 16–18 min, tasting from 14.',
      'Finish slightly soupy. Off the heat, beat in the cold butter and parmesan.',
      'Rest 1 min covered, then serve all\'onda on warm plates.'
    ],
    provesSkillIds: ['risotto']
  }
];
