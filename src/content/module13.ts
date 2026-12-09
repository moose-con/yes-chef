import type { LessonContent, Recipe } from '../types';

// MODULE 13 — The Capstone Dinner (Advanced)

export const M13: Record<string, LessonContent> = {
  '13.1': {
    why:
      'A great dinner is more than great dishes in a row. A menu has a shape: it opens light and bright, builds to a satisfying main course, and lands gently. The same three dishes can make a wonderful dinner or an exhausting one, depending on order and contrast. Chefs design menus on paper before they cook a thing. This is the planning half of your graduation.',
    concept: [
      'Pace: start light (acidic, fresh, small), build to the richest course (the main), then come down (a dessert that refreshes or satisfies without overwhelming). Portions follow the same curve: an appetizer of 60–90 g of protein and a main of 140–170 g.',
      'Contrast across courses: vary the main ingredient (no chicken in two courses), the technique (not three braises), the texture (crisp, silky, tender), the temperature (a cold or room-temperature course is a relief), the color and the richness (don\'t put cream or butter sauce in every course).',
      'Build: each course should make the next one taste better. Acid early wakes up the palate, and something sharp or palate-cleansing can sit before dessert.',
      'Season and place: cook what is at its best right now (3.3, 9.1), and let the theme or occasion guide the cuisine (the World Road, Module 12).',
      'Logistics are part of the design. Each course should have at most one à la minute element (11.3), the dessert is usually made entirely ahead, and oven and burner use must not collide. A menu that can\'t be executed is a bad menu, however good it looks on paper.',
      'The 13.1 checklist: (1) light to rich to light; (2) no repeated main ingredient; (3) no repeated technique; (4) at least one cold or room-temperature element; (5) at least one crunchy element per course; (6) at most one à la minute item per course; (7) dessert fully make-ahead; (8) equipment conflicts resolved.'
    ],
    technique: [
      {
        heading: 'Design a menu on paper',
        steps: [
          'Write the occasion, the number of guests, the season and any dietary needs.',
          'Choose the main course first. It is the peak, so decide its technique and richness.',
          'Choose the appetizer to contrast with it (lighter, acidic, a different protein or vegetarian, a different technique).',
          'Choose the dessert to land gently (fruit, custard or something chilled after a heavy main; something richer after a light one). It should be make-ahead.',
          'Optional fourth course: an amuse-bouche, a soup or a cheese course, only if it adds contrast.',
          'Run the 8-point checklist, and fix anything that fails by swapping a dish or a technique. Cue: all 8 points pass with no "well, maybe".',
          'Sort every component into make-ahead, hold-able or à la minute (11.3), and sketch each plate (11.1).',
          'Cue: you can describe the shape of the dinner (light to rich to light) in one sentence, and each plate sketch shows where the sauce, garnish and crunch go.'
        ]
      },
      {
        heading: 'Example menu (autumn, 4 guests)',
        steps: [
          'Appetizer: salade verte with Dijon vinaigrette, fermented carrots and crispy shallots. Cold, acidic and crunchy (9.2, 10.4, 11.2).',
          'Main: red-wine braised short ribs on pomme purée with glazed carrots. Rich, make-ahead braise, hold-able purée (4.3, 9.3, 9.1).',
          'Dessert: vanilla-nutmeg custard tart, made in the morning (8.4).',
          'Checklist: light, rich, light ✓; beef only once ✓; raw, braised and baked ✓; a cold salad ✓; crunch from shallots and the tart crust ✓; à la minute is only dressing the salad ✓; dessert ahead ✓; oven use for the braise is done before service ✓.'
        ]
      }
    ],
    proTips: [
      'Design the menu around the dish you are most proud of, and keep the other courses simpler.',
      'Read the menu aloud. If it sounds heavy, it eats heavy.',
      'Use the Traeger and the Instant Pot as extra "ovens" to break equipment conflicts.',
      'Test-cook any dish you haven\'t made before at least once before the dinner. Never debut a dish to guests.'
    ],
    commonMistakes: [
      { mistake: 'Rich on rich on rich (cream soup, butter-sauced main, chocolate mousse).', fix: 'Apply the pace rule. Make one course clearly the richest.' },
      { mistake: 'The same technique or ingredient twice.', fix: 'Run the contrast checklist.' },
      { mistake: 'A menu that needs three things seared at once.', fix: 'Redesign for at most one à la minute item per course.' },
      { mistake: 'Debuting untested dishes.', fix: 'Test-cook every new dish first.' }
    ],
    drill: 'Design three different three-course menus on paper: one French bistro, one from a World Road cuisine, and one built around a seasonal ingredient. Run each through the 8-point checklist and revise it until it passes.',
    skillCheck: {
      standard: 'All three menus pass all 8 checklist points, each has a component sort (make-ahead, hold-able, à la minute), and you can explain the pace and contrast logic of each in two sentences.',
      pass: 'Three menus, 8/8 each, and the logic explained.',
      fail: 'Any menu fails a checklist point you can\'t justify.'
    },
    checklist: ['Bistro menu designed', 'World Road menu designed', 'Seasonal menu designed', 'All three pass 8/8', 'Components sorted', 'Plates sketched'],
    relatedLessonIds: ['11.3', '11.1', '13.2', '10.1'],
    recipeIds: ['r-salade-verte', 'r-braised-short-ribs', 'r-pomme-puree', 'r-custard-tart'],
    demo: 'Three menus on paper, each passing the 8-point checklist.'
  },

  '13.2': {
    why:
      'This is where you turn your own ideas into a graduation menu. Given a theme ("a rainy Sunday") or what is in the fridge ("a whole chicken, root vegetables, apples"), the Capstone builder proposes a balanced 3–4 course menu with mise en place, technique checklists and a service plan. Your job is the chef\'s job: judge the draft, edit it, and own the final menu.',
    concept: [
      'Input: a free-text theme or a list of ingredients, plus constraints (number of courses, cuisine focus, time budget, dietary needs).',
      'Output: a dish for each course, drawn from the course\'s recipe library, with a "why this course" note, a mise en place list, the techniques the dish requires (each linked to its lesson), and a timing plan so the courses land on time.',
      'Two engines. When your local AI model (DeepSeek R1 via Ollama on the Mac) is reachable, it drafts the menu and the notes, which is slower but more creative. When it isn\'t, the rule-based builder assembles a menu instantly by filtering the library and applying the 13.1 rules (pace, contrast, build). Both are drafts.',
      'Edit like a chef. Run every generated menu through the 13.1 checklist. Swap any dish you haven\'t mastered yet, or one that conflicts on equipment. Adjust for your guests.',
      'The skills a menu needs are its prerequisites. If a course uses a skill you are still only practicing, either practice it before the dinner or swap the dish.'
    ],
    technique: [
      {
        heading: 'Generate, judge and finalize',
        steps: [
          'Open the Capstone builder. Enter a theme or your ingredients, and set the constraints: courses, time and dietary needs.',
          'Generate a menu (AI or rule-based), then generate a second, different one for comparison.',
          'For each menu, run the 13.1 checklist. Note any failures.',
          'Check your skill map. Is every technique in the menu at least "practicing"? Swap any course that depends on a skill you haven\'t touched.',
          'Edit: swap dishes, adjust portions, add a garnish (11.2) or a pairing (11.4).',
          'Save the final menu and print or export its mise en place list and service timeline.',
          'Cue: you can explain why each course sits where it does, and every skill on the menu shows at least "Practicing" on your skill map.'
        ]
      },
      {
        heading: 'Until the builder ships (Phase 4)',
        steps: [
          'Do the same thing by hand with the recipe library: filter by season and cuisine, pick a main, then an appetizer and dessert that contrast with it, using the 13.1 rules.',
          'Write the mise en place list and the timeline (11.3).',
          'Cue: the hand-built menu passes the same 8-point checklist as a generated one.'
        ]
      }
    ],
    proTips: [
      'Generate at least two menus. Comparing them sharpens your judgement.',
      'Constraints are your friend. "Under 3 hours of active time, no deep frying" gives a better, more realistic menu.',
      'Ask the AI for the reasoning ("why this course") and check it against your own.',
      'Keep a capstone log of menus you have considered, so ideas carry over to the next dinner party.'
    ],
    commonMistakes: [
      { mistake: 'Accepting the first draft as-is.', fix: 'Always run the checklist and edit. The chef decides.' },
      { mistake: 'Choosing dishes you haven\'t practiced.', fix: 'Check the skill map, and practice or swap.' },
      { mistake: 'Over-constraining until nothing fits.', fix: 'Relax one constraint at a time.' }
    ],
    drill: 'Generate two menus from the same theme (or from what is in your fridge). Critique both against the 13.1 checklist. Edit one into your final graduation menu, with a mise en place list and timeline.',
    skillCheck: {
      standard: 'Your final menu passes the 8-point checklist, every course\'s skills are at least "practicing" on your skill map, and the menu has a complete mise en place list and service timeline.',
      pass: 'A final menu at 8/8, skills ready, prep and timeline complete.',
      fail: 'A checklist failure, unpracticed skills, or a missing prep list or timeline.'
    },
    checklist: ['Theme or ingredients entered', 'Constraints set', 'Two menus generated', 'Both critiqued with the checklist', 'Skill map checked', 'Final menu edited and saved', 'Mise en place list', 'Service timeline'],
    relatedLessonIds: ['13.1', '13.3', '11.3', '11.4'],
    recipeIds: ['r-roast-chicken', 'r-roasted-roots', 'r-apple-tarte-fine'],
    demo: 'Two generated menus, critiqued and edited into your graduation menu.'
  },

  '13.3': {
    why:
      'This is the graduation: you cook and serve your capstone menu to guests, start to finish, on a timeline, with the kitchen calm and clean. Everything in the course comes together: mise en place, knife work, stocks and sauces, heat control, seasoning, plating and service. In a culinary school this is the final practical. When the last plate goes out, you have earned the "Yes, Chef!"',
    concept: [
      'The dinner runs in three phases: the day before (shopping, stocks, braises, doughs, desserts, pickles, mise), the day of (finishing prep, setting stations, warming plates) and service (the timeline, course by course).',
      'Service mode (in the Capstone builder) is a timed checklist that walks you through the dinner in order: every fire time, every plating step and every "clear and reset", with alarms.',
      'The roles: you are the chef de cuisine, the sous chef and every station at once. If you have a helper, make them your commis or front-of-house, with clear jobs.',
      'Debrief like a pro. Restaurant teams review every service. What went out on time? What was late? What would you change? The debrief turns one dinner into lasting skill.',
      'Graduation standard: every course served on time and at the right temperature, every dish to the standard of its lesson\'s exam, and the kitchen under control. Not perfection, but command.'
    ],
    technique: [
      {
        heading: 'Run the dinner',
        steps: [
          'Two days before: final menu, shopping list, timeline (13.2). Confirm the guests\' dietary needs.',
          'Day before: shop. Make everything that can be made ahead: stock, braise, dessert, pickles, doughs, vinaigrette, compound butter. Label everything (1.6).',
          'Day of, morning: finish the prep (mise for every course, on trays by course, in the fridge). Set the table. Plan the plates and garnishes.',
          'Two hours before: set up the stations (1.1), empty the dishwasher and sink, and preheat the oven and holding spots. Put the timeline at the stove and start service mode. Cue: when guests arrive, every task left on the timeline is cooking, plating or serving. No chopping.',
          'Service: follow the timeline. Plate each course on warm or chilled plates (11.1), wipe the rims, and send it out. Clear and reset between courses. Cue: hot food steams as it reaches the table, and your station is clear before the next course fires.',
          'After dessert: thank your guests, then break down the kitchen.',
          'Debrief the next day: for each course, planned versus actual time, what was excellent, what to fix. Save it in your notes.'
        ]
      }
    ],
    proTips: [
      'Do a full dress rehearsal of the hardest course in the week before.',
      'Cook nothing new on the day. Every dish should be one you have passed in the course.',
      'Use the calls (1.1) with your helper: "Firing the main", "Behind", "Hot".',
      'Plan your own break. Eating with your guests between courses is part of hosting.'
    ],
    commonMistakes: [
      { mistake: 'Leaving prep until the day of.', fix: 'Everything that can be made ahead is made ahead.' },
      { mistake: 'Losing the timeline in the moment.', fix: 'Use service mode alarms, and tape the timeline at eye level.' },
      { mistake: 'Skipping the debrief.', fix: 'Write it the next day while you remember. It is the most valuable part.' }
    ],
    drill: 'Cook and serve your capstone menu to at least two guests, in service mode, then write the debrief.',
    skillCheck: {
      standard: 'Every course went out within 10 minutes of its planned time and at the correct temperature, each dish met its lesson\'s exam standard, the kitchen stayed controlled and clean, and you wrote a debrief.',
      pass: 'All courses on time and to standard, the kitchen controlled, and a debrief written. Graduation.',
      fail: 'A course more than 15 min late or below its lesson\'s standard, or no debrief. Fix it and serve again.'
    },
    checklist: ['Final menu and timeline', 'Day-before prep done', 'Morning mise on trays by course', 'Stations set, sink empty', 'Service mode running', 'Appetizer on time', 'Main on time', 'Dessert on time', 'Kitchen broken down', 'Debrief written'],
    relatedLessonIds: ['13.2', '11.3', '1.1', '1.2'],
    recipeIds: ['r-roast-chicken', 'r-roasted-roots', 'r-apple-tarte-fine', 'r-salade-verte'],
    demo: 'Your graduation dinner.'
  }
};

export const M13_RECIPES: Recipe[] = [
  {
    id: 'r-apple-tarte-fine',
    name: 'Apple tarte fine (capstone dessert)',
    cuisine: 'French',
    techniques: ['lamination', 'baking', 'make-ahead'],
    season: ['autumn', 'winter'],
    difficulty: 'medium',
    timeMinutes: 60,
    yield: '4 individual tarts',
    vegetable: ['apple'],
    ingredients: [
      'Rough puff pastry (8.2), 300 g, chilled',
      'Firm apples (Pink Lady or Honeycrisp), 3, peeled, halved, cored and sliced 2 mm',
      'Butter, 30 g, melted; sugar, 40 g',
      'Apricot jam, 2 tbsp, warmed and strained (for glaze)',
      'Crème fraîche, to serve'
    ],
    steps: [
      'Roll the pastry to 3 mm and cut four 13 cm circles. Prick them all over and chill on a parchment-lined sheet pan for 30 min.',
      'Fan the apple slices in overlapping circles, leaving a 5 mm border. Brush with butter and sprinkle with sugar.',
      'Bake at 210 °C for 25–30 min, until the pastry is deep golden and crisp underneath and the apple edges are caramelized.',
      'Brush with the warm apricot glaze for shine.',
      'Make-ahead: bake in the afternoon and rewarm 5 min at 180 °C before service. Serve with crème fraîche.'
    ],
    provesSkillIds: ['lamination', 'capstone-menu']
  }
];
