import type { LessonContent, Recipe } from '../types';

// MODULE 9 — Vegetables: The True Test of a Chef (Advanced)

export const M9: Record<string, LessonContent> = {
  '9.1': {
    why:
      'Many great chefs say vegetables, not meat, are the true test of a cook. A steak needs heat and timing, but a carrot can be raw, glazed, roasted, puréed, pickled or charred, and each is a different dish. Cooking one vegetable ten ways forces you to use every technique in this course on purpose, and it is the best training in matching a technique to an ingredient.',
    concept: [
      'Vegetable structure decides technique. Cellulose (the cell walls) needs time and moisture to soften. Pectin (the "glue" between cells) breaks down with heat and in alkaline water, and holds firm with acid and calcium. That is why vegetables cooked with tomatoes or vinegar stay firmer.',
      'Water content decides method. Watery vegetables (zucchini, tomatoes, mushrooms) need high heat and space, or a salt-and-drain step. Dense vegetables (roots, squash) need longer, gentler cooking, or a par-cook first.',
      'Sugar content decides browning. Sweet vegetables (carrots, onions, squash, beets) caramelize beautifully and want acid or bitterness to balance (10.1).',
      'Glazing is a classic French vegetable technique. Cook the vegetables in a little water with butter, a pinch of sugar and salt, uncovered. As the water evaporates, it reduces with the butter into a shiny coating. Glacer à blanc stays pale, and glacer à brun keeps going until lightly caramelized.',
      'Ten classic preparations for one carrot: raw shaved, julienne salad (1.4), blanched (4.1), glazed (à blanc), roasted (3.3), charred or grilled (3.4), braised (Vichy-style), puréed (9.3), quick-pickled (10.4), and fried chips or a carrot-juice reduction sauce.'
    ],
    technique: [
      {
        heading: 'Carottes glacées (glazed carrots)',
        steps: [
          'Cut 400 g of carrots into even 5 mm coins or batonnets.',
          'Put them in a wide pan in one layer. Add water to come halfway up, 25 g butter, 1 tsp sugar and a pinch of salt.',
          'Cover with a cartouche (parchment circle) and simmer over medium heat until the carrots are almost tender, 6–8 min.',
          'Remove the cartouche. Boil off the remaining liquid, swirling, until it reduces to a glossy glaze that coats each piece, 2–3 min. Cue: no liquid left, carrots shiny and tender. Stop here for à blanc, or keep going 1–2 min for à brun.',
          'Finish with chopped parsley or chervil.'
        ]
      },
      {
        heading: 'Run the vegetable exam',
        steps: [
          'Choose one vegetable (carrot, cauliflower, beet or squash). Buy about 2 kg.',
          'Plan ten preparations across the techniques you have learned. Write each on a card with its method and its finishing element (acid, fat, herb or crunch).',
          'Cook them over one or two sessions, and plate a small tasting of each side by side.',
          'Taste in order and note texture, flavor and what each technique brought out.'
        ]
      }
    ],
    proTips: [
      'Cut for the technique: thin for raw and quick-cooking, chunky for roasting and braising.',
      'Use the trim. Peels and ends go into stock (2.1) or a vegetable jus.',
      'Season vegetables as boldly as meat. Under-salting is the most common vegetable failure.',
      'A pro tasting plate needs contrast: something raw and crunchy next to something silky and rich.'
    ],
    commonMistakes: [
      { mistake: 'Ten preparations that all taste the same.', fix: 'Vary the technique and the finish (acid, fat, heat, herb) on purpose.' },
      { mistake: 'Glaze that won\'t form, or turns greasy.', fix: 'Too much water, or the butter split. Use water halfway up, and swirl while reducing.' },
      { mistake: 'Mushy roasted or braised vegetables.', fix: 'Cut too small, or overcooked. Size the cut to the method.' }
    ],
    drill: 'The vegetable exam: one vegetable, ten preparations, plated as a tasting. Photograph the line-up and write one line per preparation.',
    skillCheck: {
      standard: 'Ten distinct preparations of one vegetable, each correctly cooked (crisp where intended, tender where intended), seasoned, and each with a clearly different flavor and texture. You can name the technique and lesson behind each.',
      pass: 'Ten distinct, well-executed preparations, each named and explained.',
      fail: 'Fewer than ten, repeats, or poorly executed ones.'
    },
    checklist: ['Chose one vegetable', 'Planned ten cards', 'Raw preparation', 'Blanched', 'Glazed', 'Roasted', 'Charred or grilled', 'Puréed', 'Pickled', 'Tasting plate and notes'],
    relatedLessonIds: ['3.3', '4.1', '9.3', '10.4', '1.4'],
    recipeIds: ['r-carrot-ten-ways']
  },

  '9.2': {
    why:
      'A green salad is the test of restraint. Every leaf should glisten with a balanced vinaigrette: bright, seasoned, never soggy, never pooled. Pros make vinaigrette by ratio, not by recipe, and dress by hand at the last second. It is also your first emulsion without eggs, and the most flexible sauce in the kitchen.',
    concept: [
      'The classic ratio is 3 parts oil to 1 part acid. Adjust to taste: about 4:1 for sharp vinegars (sherry, red wine) and 2:1 for mild acids (lemon, rice vinegar, balsamic).',
      'An emulsifier keeps it together longer. Dijon mustard is classic; honey, a little egg yolk, miso or finely minced shallot all help. A vinaigrette is a temporary emulsion: it separates over time and is rewhisked.',
      'Salt dissolves in acid, not in oil. Season the vinegar first, then add the oil.',
      'Maceration: let minced shallot sit in the vinegar and salt for 10 minutes. It softens the harsh raw bite.',
      'Leaves must be bone-dry. Water on the leaves dilutes the dressing and stops it clinging. Use a salad spinner, then blot.',
      'Dress just before serving, in a large bowl, by hand, starting with less than you think. The goal is that every leaf glistens and nothing pools at the bottom of the bowl.'
    ],
    technique: [
      {
        heading: 'Dijon vinaigrette and salade verte',
        steps: [
          'In a bowl, combine 1 tbsp of minced shallot, 2 tbsp of red wine or sherry vinegar and a good pinch of salt. Wait 10 min.',
          'Whisk in 1 tsp of Dijon. Stream in 6 tbsp of olive oil while whisking until thick and emulsified. (Or shake it in a jar.)',
          'Taste it on a leaf, not from a spoon. Adjust the salt, acid or oil. Add pepper.',
          'Wash, spin and blot 150 g of tender lettuces (butter lettuce, frisée, little gems), torn into bite-size pieces.',
          'Put the leaves in a large bowl. Add about two-thirds of the dressing around the sides, not on top. Toss gently with your hands, lifting from the bottom, until every leaf is lightly coated. Add more only if needed.',
          'Finish with a pinch of flaky salt and fine herbs (chives, chervil). Serve immediately on cold plates.'
        ]
      }
    ],
    proTips: [
      'Dress salads in a large bowl, around twice the volume of the leaves, so you can toss without bruising.',
      'Taste the dressing on a leaf. It tastes too strong from a spoon and right on lettuce.',
      'Sturdy leaves (kale, radicchio) can be dressed 10 min ahead. Tender leaves must be dressed at the last second.',
      'Build variations from the ratio: lemon and olive oil; sherry and walnut oil; rice vinegar, sesame and soy.'
    ],
    commonMistakes: [
      { mistake: 'Dressing pooled and leaves soggy.', fix: 'Too much dressing, or wet leaves. Dry thoroughly and add less.' },
      { mistake: 'Harsh, sharp dressing.', fix: 'Too much acid for the vinegar\'s strength. Go to 4:1, and macerate the shallot.' },
      { mistake: 'Gritty salt or bland dressing.', fix: 'The salt went into the oil. Dissolve it in the acid first.' },
      { mistake: 'Wilted salad.', fix: 'Dressed too early. Dress tender leaves just before serving.' }
    ],
    drill: 'Make the Dijon vinaigrette at 3:1. Taste three versions on leaves, at 2:1, 3:1 and 4:1, and pick your house ratio. Dress a salad by hand.',
    skillCheck: {
      standard: 'Every leaf glistens with an even, light coat, nothing pools in the bowl or on the plate, and the dressing is bright, seasoned and balanced.',
      pass: 'Even coat, no pooling, balanced.',
      fail: 'Soggy, pooled, harsh or bland.'
    },
    checklist: ['Shallot macerated', 'Salt dissolved in the acid', 'Emulsified with Dijon', 'Tasted on a leaf', 'Leaves spun dry', 'Dressed by hand in a large bowl', 'Ratio comparison done'],
    relatedLessonIds: ['9.1', '6.5', '10.1'],
    recipeIds: ['r-salade-verte', 'r-card-lentil-salad']
  },

  '9.3': {
    why:
      'A silky purée is pure restaurant luxury: the bed under a braise (4.3), the swoosh on a plated main (11.1). Home mash is lumpy or gluey. Restaurant purée is smooth and glossy because of two rules: the right tool for the right vegetable, and a sieve. It is also a lesson in starch science.',
    concept: [
      'Starchy vegetables (potatoes, celeriac, parsnips) are packed with starch granules inside their cells. Gentle mashing keeps the cells intact. A blender or food processor ruptures them and releases free starch, giving a gluey, elastic paste. Never blend potatoes.',
      'Non-starchy vegetables (cauliflower, carrots, peas, squash, beets) have no gluey-starch risk, so a high-speed blender makes them silky.',
      'Potato choice: Yukon Gold is buttery and medium-starch, the best all-rounder. Russet is fluffy. Avoid waxy potatoes for purée.',
      'Start potatoes in cold salted water, so the outside doesn\'t fall apart before the center cooks. Dry them in the pot after draining for a few seconds over low heat: water is the enemy of a rich purée.',
      'The pro tools are a ricer or food mill to break the potatoes gently, and a tamis (drum sieve) or fine-mesh strainer to push them through for silkiness.',
      'Enrich in order: butter first (it coats the starch and prevents gumminess), then warm dairy. Robuchon\'s famous purée used about half as much butter as potato by weight. You don\'t need to go that far.'
    ],
    technique: [
      {
        heading: 'Pomme purée (silky potato purée)',
        steps: [
          'Peel 1 kg of Yukon Gold potatoes and cut them into even 4 cm chunks. Cover with cold water and add 15 g salt. Bring to a gentle simmer.',
          'Simmer until a knife slides in with no resistance, 15–20 min. They should be fully tender but not falling apart.',
          'Drain well. Return them to the pot over low heat for 1 min, shaking, to steam off surface water.',
          'Pass the hot potatoes through a ricer or food mill into a bowl.',
          'Fold in 120–200 g of cold butter in cubes with a spatula until absorbed. Then add 150–200 ml of hot milk gradually, until silky and spoonable.',
          'For restaurant smoothness, push it through a fine-mesh sieve or tamis with a flexible scraper. Season with salt and white pepper. Hold covered over a water bath.'
        ]
      },
      {
        heading: 'Non-starchy purée (cauliflower)',
        steps: [
          'Simmer 500 g of cauliflower florets in milk and water (half and half) with salt until very tender, 12–15 min.',
          'Blend on high in a blender with 30 g butter and just enough of the cooking liquid to move the blades, 1–2 min, until velvety.',
          'Pass through a fine sieve if you want it even smoother. Season.'
        ]
      }
    ],
    proTips: [
      'Keep the potatoes hot through every step. Cold potatoes go gluey when you work them.',
      'Season the cooking water properly. Purée needs a lot of salt to taste right.',
      'Hold purée warm in a covered bowl over barely simmering water. Rewhisk with a splash of hot milk before serving.',
      'For a swoosh plating (11.1), make the purée slightly stiffer so it holds its edges.'
    ],
    commonMistakes: [
      { mistake: 'Gluey, elastic potatoes.', fix: 'Blended or processed, or overworked. Use a ricer or food mill, and fold gently.' },
      { mistake: 'Lumpy potatoes.', fix: 'Undercooked, or mashed by hand. Cook until fully tender, then rice and sieve.' },
      { mistake: 'Watery purée.', fix: 'Not drained and dried. Steam off the water in the pot.' },
      { mistake: 'Grainy vegetable purée.', fix: 'Undercooked, or not blended long enough. Cook until very tender and blend on high 1–2 min.' }
    ],
    drill: 'Make pomme purée through a ricer and sieve. As a lesson, blend a small portion of the cooked potato in a blender and compare the texture. Make a cauliflower purée as the non-starchy version.',
    skillCheck: {
      standard: 'Your potato purée is completely smooth, glossy and spoonable, not gluey, and seasoned. Your vegetable purée is velvety with no fibers or grit.',
      pass: 'Silky, glossy, seasoned, with no glue and no grit.',
      fail: 'Lumpy, gluey, watery or grainy.'
    },
    checklist: ['Started potatoes in cold salted water', 'Cooked fully tender', 'Steam-dried', 'Riced or milled', 'Butter then hot milk', 'Passed through a sieve', 'Blended-potato comparison', 'Cauliflower purée'],
    relatedLessonIds: ['9.1', '4.3', '11.1'],
    recipeIds: ['r-pomme-puree']
  }
};

export const M9_RECIPES: Recipe[] = [
  {
    id: 'r-carrot-ten-ways',
    name: 'One carrot, ten ways (the vegetable exam)',
    cuisine: 'French',
    techniques: ['raw', 'blanch', 'glaze', 'roast', 'char', 'braise', 'purée', 'pickle', 'fry'],
    season: ['autumn', 'winter', 'spring'],
    difficulty: 'hard',
    timeMinutes: 180,
    yield: 'A tasting plate for 4',
    vegetable: ['carrot'],
    ingredients: [
      'Carrots, about 2 kg, in mixed sizes (some with tops)',
      'Butter, olive oil, neutral oil for frying',
      'Sugar, salt, cumin, honey',
      'Vinegars (rice, sherry), lemon',
      'Parsley, chervil, carrot tops'
    ],
    steps: [
      'Raw: shave thin ribbons with a peeler. Dress with lemon, oil and salt.',
      'Julienne salad: 3 mm julienne with a cumin-lemon vinaigrette (1.4).',
      'Blanched: 5 mm batons, 2–3 min in salted water, then shock (4.1).',
      'Glazed: coins cooked in water, butter, sugar and salt until glossy (glacer à blanc).',
      'Roasted: halved lengthwise, 220 °C until caramelized, finished with honey and sherry vinegar (3.3).',
      'Charred: blanched whole small carrots, then charred hard in cast iron or on the grill (3.4).',
      'Braised Vichy-style: sliced and simmered covered in a little water with butter until very soft.',
      'Purée: simmered until very tender, then blended with butter until silky (9.3).',
      'Pickled: ribbons in a hot 1:1 vinegar-water brine with salt and sugar, 30 min (10.4).',
      'Fried: paper-thin slices fried at 160 °C until crisp. Plate all ten with carrot-top pesto or chopped tops.'
    ],
    provesSkillIds: ['veg-versatility']
  },
  {
    id: 'r-salade-verte',
    name: 'Salade verte with Dijon-shallot vinaigrette',
    cuisine: 'French',
    techniques: ['vinaigrette', 'emulsion'],
    season: ['spring', 'summer', 'autumn'],
    difficulty: 'easy',
    timeMinutes: 15,
    yield: '4 servings',
    vegetable: ['lettuce', 'shallot'],
    ingredients: ['Tender lettuces (butter, frisée, little gem), 150 g', 'Shallot, minced, 1 tbsp', 'Red wine or sherry vinegar, 2 tbsp', 'Dijon, 1 tsp', 'Olive oil, 6 tbsp', 'Salt, pepper, flaky salt, chives and chervil'],
    steps: [
      'Macerate the shallot in the vinegar with salt for 10 min.',
      'Whisk in the Dijon, then stream in the oil until emulsified.',
      'Taste on a leaf and adjust.',
      'Spin and blot the leaves dry.',
      'Dress two-thirds of the dressing by hand in a large bowl, lifting from the bottom. Add more only if needed.',
      'Finish with flaky salt and herbs. Serve at once.'
    ],
    provesSkillIds: ['vinaigrette']
  },
  {
    id: 'r-pomme-puree',
    name: 'Pomme purée (silky potato purée)',
    cuisine: 'French',
    techniques: ['purée', 'simmer'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'medium',
    timeMinutes: 45,
    yield: '4–6 servings',
    vegetable: ['potato'],
    ingredients: ['Yukon Gold potatoes, 1 kg', 'Salt, 15 g for the water plus to taste', 'Cold butter, cubed, 120–200 g', 'Whole milk, hot, 150–200 ml', 'White pepper'],
    steps: [
      'Peel the potatoes, cut into 4 cm chunks, and cover with cold salted water. Simmer until a knife slides in, 15–20 min.',
      'Drain, then dry in the pot over low heat for 1 min.',
      'Rice or mill the potatoes while hot.',
      'Fold in the butter, then the hot milk gradually.',
      'Push through a fine sieve. Season. Hold over a water bath.'
    ],
    provesSkillIds: ['puree']
  }
];
