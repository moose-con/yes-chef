import type { Lesson } from '../types';

// MODULE 1 — Kitchen Foundations & Mise en Place (Foundation)
// Written to the §11 exemplar standard: answer first, then the reasoning; exact sensory cues; a pass/fail gate.

const base = { moduleId: 'm1', level: 'Foundation' as const, authored: true };

export const MODULE_1_LESSONS: Lesson[] = [
  {
    ...base,
    id: '1.1',
    number: '1.1',
    title: 'The professional kitchen',
    estMinutes: 30,
    skillIds: ['kitchen-map', 'station-discipline'],
    prereqSkillIds: [],
    objective:
      'After this you can name the roles of the kitchen brigade, map your own kitchen into stations, and use the calls a pro line runs on.',
    why:
      'A restaurant can put out 200 plates a night because every person has one job, one station and one shared language. You are one cook, so you play every role. Thinking in stations and calls is what turns a messy home cook into a calm one. Most of the difference between a home cook and a pro is not talent. It is organization under pressure.',
    concept: [
      'The brigade de cuisine, codified by Auguste Escoffier around 1900, is a chain of command. The chef de cuisine runs the kitchen. The sous chef runs the line day to day. Each station is owned by a chef de partie: the saucier (sauces and sautés), poissonnier (fish), rôtisseur (roasts and grill), entremetier (vegetables, starches and eggs), garde manger (cold food, salads and charcuterie) and pâtissier (pastry). Commis (junior cooks) support them, the plongeur washes up, and the expediter (aboyeur) calls tickets at the pass.',
      'A station is a self-contained workspace: board, knives, mise en place, tools, towels and heat. A cook works without walking away from it. The pass is where finished plates are checked before they go out.',
      'Service has a rhythm. Prep (mise) comes hours before. Then the expediter calls "Ordering!" and the cooks "fire" dishes so everything for a table lands at the pass at the same moment. After service you break down and clean. Your kitchen will follow the same arc: prep, cook, plate, clean.',
      'The calls exist for speed and safety. "Behind" means I am walking behind you. "Corner" means coming around a blind corner. "Hot" means a hot pan or tray is moving. "Sharp" means a knife is moving. "Heard" or "Yes, Chef" means I got the instruction. "86" means we are out of it. "All day" means the total count of an item on order.'
    ],
    technique: [
      {
        heading: 'Map your kitchen into stations',
        steps: [
          'Stand in your kitchen and find the work triangle: fridge (cold storage), sink (water and dish) and the gas range (heat). Your main prep station is the counter between the fridge and the stove.',
          'Name your stations: Cold prep (main board, next to the fridge). Hot line (the range, with a landing zone beside it for hot pans). Pastry (the stand-mixer corner). The pit (the Traeger, outside, with a tray and tongs staged by the door). Dish (the sink, with a "dirty" side and a "clean" side).',
          'Give each station a "home" for its tools so you can reach them without looking. Put the stand mixer and the pasta attachment in the pastry corner. Hang tongs and a side towel at the stove. Keep salt, oil and pepper within one arm\'s reach of the burner.',
          'Clear every surface that is not a station. Pros call this "keeping your station clean". Clutter is where accidents and lost minutes come from.',
          'Cue: standing at the stove, you can reach salt, oil, tongs, a dry towel and the landing zone without taking a step.'
        ]
      },
      {
        heading: 'Run your next dinner like a service',
        steps: [
          'Write a mini ticket: what is on the plate, and what time you plate.',
          'Work backward. Note when each element has to be "fired" (started) so everything lands together.',
          'Say the calls out loud, even alone: "Firing the steak", "Hot behind" to whoever is in the kitchen, and "Heard" when someone asks you for something.',
          'Plate at the pass. Use a clear spot with warm plates and a clean towel to wipe rims. Check each plate before it goes out.',
          'Cue: every element is still steaming when it reaches the plate, and the pans are already soaking, not waiting for you after dinner.'
        ]
      }
    ],
    proTips: [
      'Warm your plates. Pros keep a plate warmer, and you can put plates in a low oven (about 65 °C / 150 °F) for 5 minutes. A hot dish on a cold plate loses its heat in seconds.',
      'Keep a "landing zone" beside the stove: a trivet or sheet pan where hot pans go. A hot pan never lands on bare counter, a towel or the board.',
      'Get your family to use the calls. "Behind" and "Hot" prevent most collisions in a home kitchen, especially when you are carrying a full sheet pan.',
      'Break down as you go. A pro station looks nearly as clean at the end of service as it did at the start.'
    ],
    commonMistakes: [
      { mistake: 'Treating the whole kitchen as one big workspace and walking back and forth constantly.', fix: 'Build the station before you start. Everything for the dish should be within one or two steps.' },
      { mistake: 'Everything finishes at different times (cold sides and a hot protein).', fix: 'Write the ticket and the fire times. Work backward from the plating time.' },
      { mistake: 'Starting to cook with a sink full of dishes.', fix: 'Start with an empty sink and an empty dishwasher. That is your dish station\'s mise en place.' }
    ],
    drill:
      'Draw a floor plan of your kitchen (a phone photo of a sketch is fine) and label five stations: cold prep, hot line, pastry, pit and dish. Then cook one weeknight dinner as a "service": write a ticket with a plating time, fire each element on a schedule, use the calls out loud, and plate on warm plates.',
    skillCheck: {
      standard:
        'You can name six brigade roles and what each one does. Your kitchen has five labeled stations, each with its tools at home. One dinner hit the pass within five minutes of its ticket time, with every element hot.',
      pass: 'Roles named, stations mapped and stocked, and dinner plated on time and hot.',
      fail: 'You still had to hunt for tools mid-cook, or the elements landed more than five minutes apart.'
    },
    checklist: [
      'Named six brigade roles from memory',
      'Drew the kitchen floor plan with five stations',
      'Gave every tool a home at its station',
      'Wrote a ticket with a plating time',
      'Used the calls out loud during service',
      'Plated on warm plates within 5 minutes of ticket time'
    ],
    relatedLessonIds: ['1.2', '1.7', '11.3'],
    recipeIds: ['r-first-service'],
    demo: 'A weeknight dinner run as a service: one ticket, three elements, one plating time.'
  },

  {
    ...base,
    id: '1.2',
    number: '1.2',
    title: 'Mise en place',
    estMinutes: 45,
    skillIds: ['mise-en-place'],
    prereqSkillIds: ['kitchen-map'],
    objective:
      'After this you can read a dish, prep every component before the heat goes on, and cook it start to finish without leaving your station.',
    why:
      '"Mise en place" means "everything in its place." It is the single habit that most separates professionals from home cooks. Once the pan is hot, a sauté takes about four minutes, and there is no time to mince a shallot or hunt for the wine. Pros do all the thinking and cutting before they cook, so the cooking becomes calm and precise. Anthony Bourdain called it "the religion of all good line cooks".',
    concept: [
      'Mise en place has two halves: the physical (prepped ingredients, tools and station) and the mental (you know every step, its order and its cue before you start).',
      'Prep is organized by order of use, not by recipe list order. The first thing into the pan sits closest to the stove, and the garnish sits farthest away.',
      'Every prepped item goes in its own container. Pros use deli quarts and pints, ramekins and quarter-sheet trays. A tray of prepped ingredients can be carried to the stove in one trip, which is the whole point.',
      '"Clean as you go" is part of mise. Board scraps go into a trash bowl, the board gets wiped between tasks, and towels are folded and dry. A clean station is a fast station.'
    ],
    technique: [
      {
        heading: 'Build your station',
        steps: [
          'Read the recipe twice: once for the story, once for the logistics (what gets prepped, which tools and which pans).',
          'Clear the counter. Put a damp paper towel or thin damp cloth under the cutting board. If the board slides when you push it, it is not ready.',
          'Set out a trash bowl (for peels and scraps), two folded dry side towels, a tasting-spoon cup, a salt cellar, pepper and your cooking fat.',
          'Pull every ingredient from the fridge and pantry at once ("shopping" the kitchen). Return anything you will not use.',
          'Cue: the board does not move when you push it, and every ingredient for the dish is in view from where you stand.'
        ]
      },
      {
        heading: 'Prep in the right order',
        steps: [
          'Start with the jobs that take longest or need time to rest or come to temperature. For example, take the protein out to temper for 20–30 minutes and pat it dry.',
          'Then cut the dry, clean items (herbs, onions and aromatics) before the wet or messy ones (tomatoes, raw meat). This keeps the board clean and saves washing it.',
          'Put each prepped item in its own container, labeled if it is not obvious. Measure liquids (wine and stock) into cups now, not at the stove.',
          'Arrange the tray in order of use, from left to right, toward the stove.',
          'Pre-heat what needs pre-heating: oven, plates, a pot of salted water. Then do a final walk-through: say each step and point to its ingredient.',
          'Cue: the board is empty and the tray is full before the burner clicks on.'
        ]
      },
      {
        heading: 'Cook and close',
        steps: [
          'Carry the tray to the hot line in one trip. Cook without leaving the stove.',
          'Wipe and reset the station as soon as you plate. Containers go into the sink, the board gets cleared, and the towels get swapped if they are wet.',
          'Cue: the sizzle never stops, because you never walk away, and the station is wiped within 2 minutes of plating.'
        ]
      }
    ],
    proTips: [
      'Use quarter-sheet trays and deli containers. They stack, they are cheap, and they make the "one trip to the stove" habit automatic.',
      'Keep your side towel dry. A wet towel conducts heat straight into your hand when you grab a hot handle.',
      'Pros taste their mise. Season the shallots, taste the stock and smell the wine. Problems are caught before they reach the pan.',
      'Use a "half-sheet of the day": every component for the meal on one tray in the fridge, so you can do mise in the afternoon and cook at night.'
    ],
    commonMistakes: [
      { mistake: 'Starting the pan "while I chop the rest".', fix: 'The heat goes on last. If the board still has work on it, the burner stays off.' },
      { mistake: 'Mise in a pile on the board.', fix: 'Each component goes in its own container. Piles get mixed and slow you down.' },
      { mistake: 'Forgetting liquids and garnishes: the wine is still in the bottle and the parsley is still in the bag.', fix: 'Measure every liquid and prep every garnish during mise. The final walk-through catches what you missed.' },
      { mistake: 'Board sliding while you cut.', fix: 'Put a damp towel or non-slip mat under it, every time.' }
    ],
    drill:
      'Cook the demo recipe (chicken breast with a mushroom-shallot pan sauce) as a pure mise en place exercise. Time your prep, then time your cook. The goal is a cook phase under 15 minutes with zero trips away from the stove.',
    skillCheck: {
      standard:
        'From the moment the burner goes on until the plate is done, you do not leave the stove, open a cabinet, pick up a knife or read the recipe. Your board is clear and wiped when you plate.',
      pass: 'Uninterrupted cook, station clean at plating.',
      fail: 'Any mid-cook trip, cut or recipe check. Note what you missed, add it to your mise list, and run it again.'
    },
    checklist: [
      'Read the recipe twice',
      'Board stabilized with a damp towel',
      'Trash bowl, towels, salt and fat set up',
      'Every component prepped into its own container',
      'Liquids measured, garnish prepped',
      'Tray arranged in order of use',
      'Cooked without leaving the stove',
      'Station clean at plating'
    ],
    relatedLessonIds: ['1.1', '1.3', '1.4', '5.2'],
    recipeIds: ['r-mise-chicken-pan-sauce'],
    demo: 'Prepping a station for a sauté.'
  },

  {
    ...base,
    id: '1.3',
    number: '1.3',
    title: 'Reading & writing a recipe / recipe card',
    estMinutes: 40,
    skillIds: ['recipe-literacy'],
    prereqSkillIds: ['mise-en-place'],
    objective:
      'After this you can read a recipe like a chef, spotting the critical steps and the cues behind the times, and rewrite any home recipe as a pro recipe card.',
    why:
      'Home recipes are written to reassure, and pro recipes are written to be repeated. A pro reads a recipe for its structure: the ratio, the technique and the critical moment where it can go wrong. They cook by cues ("until the onions are translucent") rather than by clock times, because your stove, pan and onion are different from the writer\'s. Once you can read and write recipes this way, you can adapt, scale and invent.',
    concept: [
      'Every recipe has a skeleton: a ratio (a vinaigrette is 3 parts oil to 1 part acid, and a roux is equal weights of fat and flour), one or more techniques, and a critical path (the steps that cannot wait or be undone).',
      'Times are estimates and cues are the truth. "Sauté 5 minutes" means "until the edges are golden and it smells sweet". Always cook to the cue and use the time only to know roughly when to look.',
      'The wording of an ingredient line matters. "1 cup walnuts, chopped" means measure, then chop. "1 cup chopped walnuts" means chop, then measure, which is less. The prep state ("diced", "room temperature", "melted and cooled") is part of the ingredient.',
      'Weight beats volume. A cup of flour can weigh 120–160 g depending on how it is scooped. Pros write in grams because grams scale cleanly and give the same result every time.',
      'Scaling is not always linear. Ingredient quantities scale, but pan size, reduction times and oven times do not. Doubling a sauce in the same pan roughly doubles its reduction time. Salt, spice and chemical leavener should be scaled conservatively and adjusted by taste or testing.'
    ],
    technique: [
      {
        heading: 'Read like a chef',
        steps: [
          'First read: what is the dish, what is the technique, and what is the ratio underneath it?',
          'Second read: mark the critical path. Find every step where timing matters (an emulsion, a sear or a rest) and every step that can be done ahead.',
          'Turn times into cues. Next to each time, write what you will see, hear or smell when it is done.',
          'Check equipment and yield. Will it fit your pan? How many does it serve, and how many do you need?',
          'Look for hidden steps, like "1 cup stock" when your stock is frozen, or "room-temperature butter" that needs an hour.'
        ]
      },
      {
        heading: 'Write a pro recipe card',
        steps: [
          'Header: name, yield (servings and weight), active and total time, equipment.',
          'Mise en place: every ingredient in grams (volume in brackets if helpful), in order of use, with its prep state. For example: "Shallot, brunoise, 40 g (1 medium)".',
          'Method: short numbered steps, one action each, starting with a verb, ending with the cue. For example: "Sweat shallots over medium-low until translucent and soft, with no color, about 3 min."',
          'Critical control points: temperatures, ratios and the do-not-skip steps, in bold or flagged.',
          'Plating and notes: how it goes on the plate, what to change next time, and what you learned.'
        ]
      }
    ],
    proTips: [
      'Buy a digital scale (about $20) if you do not have one. It is the cheapest pro upgrade in the kitchen, and the rest of this course uses grams.',
      'Write the date and the result on every card you cook from, so it becomes a log. Pros keep recipe binders that are really lab notebooks.',
      'Learn the French verbs, because recipes use them as shorthand: suer (sweat, no color), rissoler (brown), monter au beurre (finish with butter), napper (coat), déglacer (deglaze).',
      'When you adapt a recipe, change one thing at a time so you know what made the difference.'
    ],
    commonMistakes: [
      { mistake: 'Cooking by the clock ("it said 20 minutes").', fix: 'Cook to the cue. Use the time only to know when to start checking.' },
      { mistake: 'Reading the recipe once, while cooking.', fix: 'Read it twice before mise. The surprises are always in step 7.' },
      { mistake: 'Doubling everything, including the pan-reduction and oven times.', fix: 'Scale ingredients, not physics. Use a wider pan or work in batches, and judge doneness by cue and temperature.' },
      { mistake: 'Measuring flour by scooping the cup.', fix: 'Weigh it. If you have to use volume, spoon it in and level it.' }
    ],
    drill:
      'Pick one family recipe you cook often. Rewrite it as a pro recipe card: grams, order of use, prep states, verb-first steps with cues, and flagged critical points. Then cook from the card only, and add notes afterward.',
    skillCheck: {
      standard:
        'Your card is complete enough that another cook could make the dish from it alone with the same result. Every ingredient has a weight and a prep state, every step ends in a cue, and the critical points are flagged. You cooked from it without going back to the original.',
      pass: 'Complete card, and you cooked from it successfully with notes added.',
      fail: 'Any step without a cue, any ingredient without an amount, or you had to check the original.'
    },
    checklist: [
      'Identified the ratio and technique in the recipe',
      'Marked the critical path',
      'Converted ingredients to grams',
      'Every step written verb-first, ending in a cue',
      'Critical control points flagged',
      'Cooked from the card only',
      'Added post-cook notes'
    ],
    relatedLessonIds: ['1.2', '13.1'],
    recipeIds: ['r-card-lentil-salad'],
    demo: 'Rewrite a home recipe as a pro recipe card.'
  },

  {
    ...base,
    id: '1.4',
    number: '1.4',
    title: 'Knife skills I — grip & the cuts',
    estMinutes: 45,
    skillIds: ['knife-grip', 'brunoise', 'julienne', 'dice'],
    prereqSkillIds: ['mise-en-place'],
    objective: 'After this you can hold a knife with a pinch grip and cut a uniform brunoise.',
    why:
      'Speed and safety in a pro kitchen come from a consistent grip and even cuts. Even cuts cook evenly, because a 3 mm piece and a 10 mm piece in the same pan cannot both be right. They also look professional, and they are the first thing a chef notices. In a culinary-school practical, the knife cuts are graded before anything is cooked.',
    concept: [
      'The pinch grip puts your thumb and the side of your index finger on the blade just in front of the bolster, with the other three fingers curled around the handle. It gives you control of the edge instead of the handle, so the knife goes exactly where you aim it.',
      'Your guide hand makes a "claw": fingertips tucked under, knuckles forward. The flat of the blade rides against your knuckles, which sets the thickness of every cut. Fingertips that are tucked cannot be cut.',
      'The classical cuts are just repeated sizes. Brunoise is a 3 mm cube (fine brunoise is 1.5 mm). Small dice is 6 mm, medium dice is about 1 cm, and large dice is 2 cm. Julienne (allumette) is a 3 × 3 mm matchstick, 5–6 cm long. Batonnet is a 6 × 6 mm stick, 6 cm long, and it is the stick that small dice is cut from. Chiffonade is fine ribbons of rolled leaves (basil, sage, spinach). Concassé is tomato that has been peeled, seeded and diced.',
      'Every cube starts as a plank. Planks become sticks, and sticks become cubes. Brunoise is julienne cut across, and small dice is batonnet cut across. Once you see the system, every cut is the same three moves.'
    ],
    technique: [
      {
        heading: 'Grip & motion',
        steps: [
          'Pinch grip: thumb and index finger pinch the blade at its base. Middle, ring and pinky fingers curl around the handle.',
          'Claw the guide hand: fingertips tucked, knuckles forward, thumb tucked behind the fingers.',
          'Rock the blade forward and down against your knuckles, keeping the tip on the board. Slice with a forward motion. Do not push straight down.',
          'Move the claw back a set distance after each cut. That distance is your cut size.'
        ]
      },
      {
        heading: 'Brunoise an onion',
        steps: [
          'Halve the onion through the root, peel it, and trim the top. Leave the root on, because it holds the layers together.',
          'Lay a half flat. Make vertical cuts 3 mm apart from the tip toward the root, stopping about 1 cm short of the root.',
          'Optionally, make one or two horizontal cuts parallel to the board, again stopping short of the root. Keep your guide hand flat on top.',
          'Cross-cut at 3 mm, from the tip end toward the root. The onion falls into cubes.',
          'Cue: the pieces separate cleanly as you run your fingers through them. There are no strings of layers still attached, and no crushed, wet pieces.'
        ]
      },
      {
        heading: 'Julienne, brunoise and dice from a carrot',
        steps: [
          'Square off the carrot: trim the round sides to make a flat-sided block, and keep the trim for stock.',
          'Cut the block into 5–6 cm lengths, then slice each into 3 mm planks.',
          'Stack two or three planks and cut 3 mm sticks. That is julienne.',
          'Gather the julienne and cross-cut at 3 mm. That is brunoise.',
          'For small dice, cut 6 mm planks, then 6 mm sticks (batonnet), then cut across at 6 mm.'
        ]
      },
      {
        heading: 'Chiffonade & concassé',
        steps: [
          'Chiffonade: stack 6–8 leaves, roll them tight like a cigar, and slice across in 1–2 mm ribbons with one smooth stroke each. Cut basil just before serving, because it bruises black.',
          'Concassé: score an X on the base of the tomato. Blanch it 10–15 seconds until the skin curls at the X, then shock it in ice water. Peel, quarter and seed it, then dice the flesh.'
        ]
      }
    ],
    proTips: [
      'Keep the tip down. Never lift the tip, because that is where both the danger and the loss of accuracy come from.',
      'Let the knife do the work. If you have to press down, the knife needs sharpening (see 1.5).',
      'A sharp knife is safer than a dull one. A dull knife skids off an onion skin and into your hand.',
      'Use the back (spine) of the knife to sweep cut food off the board. Scraping with the edge dulls it fast.',
      'Accuracy first, then speed. Speed comes from rhythm, not effort. Pros look fast because they never make a wasted motion.'
    ],
    commonMistakes: [
      { mistake: 'Claw hand not tucked, with fingertips leading the knife.', fix: 'Knuckles forward and fingertips behind them. The blade should only ever touch your knuckle.' },
      { mistake: 'Lifting the tip off the board with each cut (chopping).', fix: 'Keep the tip anchored and rock. Practice slowly on a cucumber until it is automatic.' },
      { mistake: 'Uneven cuts.', fix: 'Slow down, guide on your knuckles, square the vegetable first, and sharpen.' },
      { mistake: 'Cutting through the root when you make the vertical cuts in an onion.', fix: 'Stop 1 cm short of the root so the onion holds together until the final cross-cut.' },
      { mistake: 'Crushed, wet, smelly onion.', fix: 'Your knife is dull and tearing cells, which is what releases the sulfur that stings your eyes. Hone or sharpen it.' }
    ],
    drill:
      'Do 10 minutes daily for a week. Brunoise one onion and julienne-then-brunoise one carrot each day, aiming for uniform 3 mm cubes. On day 7, time yourself on one onion and compare with day 1. Use the cuts in dinner (mirepoix, soffritto or a stir-fry), so nothing is wasted.',
    skillCheck: {
      standard:
        'Your brunoise cubes are a uniform ~3 mm and fall apart in your hand, with no connected layers. Your grip is a true pinch grip, your claw is tucked, and the tip stays down the whole time.',
      pass: 'Uniform cubes, correct grip and claw throughout.',
      fail: 'Uneven or too-large cubes, strings of connected layers, or the tip leaving the board.'
    },
    checklist: ['Pinch grip set', 'Claw hand', 'Tip down', '10-minute drill done (×7 days)', 'Cubes uniform'],
    relatedLessonIds: ['1.5', '1.7', '2.1'],
    recipeIds: ['r-mirepoix-brunoise', 'r-julienne-slaw', 'r-tomato-concasse'],
    demo: 'Brunoise an onion for a mirepoix.'
  },

  {
    ...base,
    id: '1.5',
    number: '1.5',
    title: 'Knife care & sharpening',
    estMinutes: 45,
    skillIds: ['knife-care'],
    prereqSkillIds: ['knife-grip'],
    objective:
      'After this you can hone your knife before every session, sharpen it on a whetstone to a clean edge, and store and clean it so it stays sharp.',
    why:
      'Every cut in Lesson 1.4 depends on the edge. A pro sharpens their own knives and hones them every shift. A sharp edge cuts cleanly, so food looks better and keeps its juices. It also does not skid, so it is safer. Your knife set is only as good as the edge you keep on it.',
    concept: [
      'Honing and sharpening are different jobs. Honing (with a steel or ceramic rod) pushes a rolled or bent edge back into line. It removes almost no metal, and you do it every session. Sharpening (on a whetstone or sharpener) grinds new metal to form a new edge. You do it when honing no longer brings the edge back, which for a home cook is every 1–3 months.',
      'Edge angle sets the trade-off between sharpness and durability. Most German and Western knives are about 20° per side. Most Japanese knives are about 15° per side, which is sharper but more brittle. Check your set\'s maker and keep that angle.',
      'A whetstone works through a burr. Grinding one side raises a tiny lip of metal on the other side, and that burr is proof you have reached the edge. Then you switch sides and refine. A medium stone (#1000) creates the edge, and a fine stone (#3000–6000) polishes it.',
      'What dulls a knife: glass, stone or ceramic boards, the dishwasher, knives loose in a drawer, scraping food with the edge, and twisting the blade in bone.'
    ],
    technique: [
      {
        heading: 'Hone (every session)',
        steps: [
          'Hold the steel vertically, with the tip planted on a damp towel on the counter.',
          'Set the blade at your edge angle (about 20° for Western knives). An easy guide: 90° is straight out, halve it to 45°, and halve it again to about 22°.',
          'Draw the blade down and toward you from heel to tip in one light, smooth stroke. Use about the weight of the knife and no force.',
          'Alternate sides, 5–8 strokes per side. Finish with one light stroke each side.',
          'Cue: each stroke makes a quiet, even "shhk". A grinding or clicking sound means too much pressure or a changing angle.'
        ]
      },
      {
        heading: 'Sharpen on a whetstone',
        steps: [
          'Soak a water stone 10–15 minutes until it stops bubbling (splash-and-go stones just need wetting). Set it on a damp towel or holder, coarse side up.',
          'Hold the angle. Put the fingertips of your other hand on the flat of the blade near the edge to apply gentle pressure.',
          'Push the edge across the stone in sections (heel, middle, tip), keeping the angle constant. Press on the push, and go light on the return.',
          'Feel for the burr. Run a fingertip gently off the edge (never along it) on the opposite side. When you feel a slight catch along the whole length, switch sides and repeat.',
          'Switch to the fine stone and repeat with lighter pressure and fewer strokes. Finish with alternating single strokes to remove the burr, then strop it on newspaper or leather, or give it a light hone.',
          'Test: the knife should slice a sheet of printer paper cleanly without tearing, and bite into tomato skin with no pressure.'
        ]
      },
      {
        heading: 'Clean & store',
        steps: [
          'Hand wash right after use, spine toward your palm. Dry it immediately and fully.',
          'Never put knives in the dishwasher, and never leave them in a sink of water, where they are invisible and dangerous.',
          'Store them in a block, on a magnetic strip (put the spine on first and roll the blade on), or with edge guards. Never loose in a drawer.',
          'Cut only on wood or plastic boards.'
        ]
      }
    ],
    proTips: [
      'Mark the edge with a Sharpie before sharpening. Wherever the ink comes off shows exactly which part of the edge you are hitting, and whether your angle is right.',
      'Consistent angle beats perfect angle. A steady 18° makes a better edge than a wobbly 15°.',
      'If honing stops reviving the edge, it is time to sharpen. Pros hone daily and sharpen weekly, so a home cook might sharpen every month or two.',
      'Pull-through sharpeners are fine in a pinch but take off more metal. Use a stone for your best knives.'
    ],
    commonMistakes: [
      { mistake: 'Honing hard and fast like on TV.', fix: 'Use light, slow, even strokes. Force rolls the edge instead of straightening it.' },
      { mistake: 'Rocking the angle during sharpening, which rounds the edge.', fix: 'Lock your wrist and move from the shoulder. Use the Sharpie trick to check.' },
      { mistake: 'Switching sides before you feel a burr.', fix: 'The burr is the signal. No burr means you have not reached the edge yet.' },
      { mistake: 'Ruining the edge on a glass or marble board.', fix: 'Use only wood or plastic boards.' }
    ],
    drill:
      'Hone your chef\'s knife at the start of every cooking session for two weeks. Once this week, sharpen it on a whetstone (or have it professionally sharpened and watch how it is done if you do not own a stone yet), then pass the paper and tomato tests.',
    skillCheck: {
      standard:
        'Your knife slices a hanging sheet of printer paper cleanly from heel to tip, and cuts into a tomato\'s skin under its own weight. You hone at a consistent angle without looking at the steel.',
      pass: 'A clean paper slice along the full edge, and the tomato skin breaks with no pressure.',
      fail: 'The knife tears or catches the paper, or skids on the tomato skin. Sharpen again, and use the Sharpie trick to find the dull section.'
    },
    checklist: [
      'Honed before every session',
      'Learned your set\'s edge angle',
      'Raised and felt a burr',
      'Refined on the fine stone',
      'Passed the paper test',
      'Passed the tomato test',
      'Knives stored safely and never in the dishwasher'
    ],
    relatedLessonIds: ['1.4', '1.6', '1.7'],
    recipeIds: ['r-tomato-concasse'],
    demo: 'The paper test and the tomato test. Then use the edge on a tomato concassé.'
  },

  {
    ...base,
    id: '1.6',
    number: '1.6',
    title: 'Tools of the trade',
    estMinutes: 30,
    skillIds: ['tool-fluency'],
    prereqSkillIds: ['mise-en-place'],
    objective:
      'After this you know the ten tools a pro kitchen runs on, what each one is for, and which gaps in your own kit are worth filling.',
    why:
      'Pros own fewer gadgets than most home cooks, but every tool they own does a job precisely. The right tool removes guesswork. A thermometer replaces "is it done?" and a scale replaces "how full is the cup?", so your results become repeatable. Knowing your tools also means knowing what not to buy.',
    concept: [
      'The core ten: (1) a chef\'s knife, plus a paring knife and a serrated knife; (2) cutting boards, with separate ones for raw protein and produce; (3) a digital scale; (4) an instant-read probe thermometer; (5) a bench scraper; (6) tongs and a fish spatula; (7) a heavy stainless sauté pan or skillet, plus cast iron; (8) rimmed sheet pans with wire racks; (9) a fine-mesh strainer (chinois); (10) a Microplane grater.',
      'The pro extras that cost little: deli containers, quarter-sheet trays, painter\'s tape and a Sharpie for labeling, a squeeze bottle for oil, plenty of side towels, and a large stainless "kitchen spoon" for basting, tasting and plating.',
      'Your kit already covers a lot: a full knife set, standard pots and pans, a stand mixer with a pasta attachment, a hand mixer, an Instant Pot, a tortilla press, a Traeger and a gas stove. The usual gaps for a home cook are a digital scale, an instant-read thermometer, a fish spatula, a bench scraper and a fine-mesh strainer. Together they cost under about $80.',
      'Pan material matters. Stainless steel builds fond and makes pan sauces. Cast iron holds heat for searing and suits gas well. Nonstick is for eggs only, and only at moderate heat. Enameled cast iron (a Dutch oven) is for braises and stews.'
    ],
    technique: [
      {
        heading: 'Audit your kit',
        steps: [
          'Lay out every tool you own on the counter.',
          'Check each one against the core ten, and mark what is missing.',
          'Remove anything that is broken, duplicated or unused in the last year. Fewer tools means faster access.',
          'Give each kept tool a home at the station where it is used (see 1.1).',
          'Cue: you can reach every tool you kept from its station without opening more than one drawer.'
        ]
      },
      {
        heading: 'Calibrate your thermometer',
        steps: [
          'Fill a glass to the top with ice, then add water. Stir and wait 1 minute.',
          'Insert the probe into the center of the glass without touching the sides. It should read 0 °C / 32 °F.',
          'If it is off, use the reset or calibration button or nut, or note the offset on tape on the thermometer.'
        ]
      },
      {
        heading: 'Learn the bench scraper and the fish spatula',
        steps: [
          'Bench scraper: scoop a board full of cut vegetables into a pan in one sweep. It is faster and safer than the knife edge, and it keeps the edge sharp.',
          'Fish spatula: slide the thin, flexible, offset blade under a seared fillet or a fried egg in one motion. It is the most versatile turner in the kitchen.',
          'Cue: the fillet comes up whole with its crust intact, and the board clears in one sweep of the scraper with the knife edge never dragged sideways.'
        ]
      }
    ],
    proTips: [
      'Buy restaurant-supply tools over designer brands. Sheet pans, deli containers, tongs and side towels cost a fraction at a restaurant supply store, and they last.',
      'Use painter\'s tape and a Sharpie on every container: what it is and the date. This is a habit from health inspections that saves you from mystery containers.',
      'Use a wire rack in a sheet pan for everything: resting meat (so the crust stays crisp), salting proteins overnight and cooling baked goods.',
      'Your Instant Pot is a pressure cooker. It makes a rich stock in about an hour instead of 4–6. That comes up again in Module 2.'
    ],
    commonMistakes: [
      { mistake: 'Buying a one-job gadget (avocado slicer, garlic press, herb scissors).', fix: 'Ask whether a knife, a board or one of the core ten already does it. Usually it does, and better.' },
      { mistake: 'Searing in nonstick.', fix: 'Nonstick does not build fond and degrades at high heat. Use stainless or cast iron for searing.' },
      { mistake: 'Trusting an uncalibrated thermometer.', fix: 'Use the ice-water test monthly and after any drop.' }
    ],
    drill:
      'Audit your kit against the core ten and write a short shopping list of the gaps. Calibrate your thermometer in ice water. Use the bench scraper and fish spatula in one meal this week.',
    skillCheck: {
      standard:
        'Without notes, you can name the core ten and one job each does best. You own (or have ordered) a scale and a calibrated instant-read thermometer, and every tool has a home at a station.',
      pass: 'All ten named, scale and thermometer on hand and calibrated, tools at their stations.',
      fail: 'Missing a scale or thermometer, or you could not name what a tool is for.'
    },
    checklist: [
      'Audited the kit against the core ten',
      'Wrote the gap list',
      'Have a digital scale',
      'Calibrated the thermometer in ice water',
      'Used the bench scraper',
      'Used the fish spatula',
      'Every tool has a home'
    ],
    relatedLessonIds: ['1.1', '1.5', '2.1'],
    recipeIds: ['r-crispy-skin-salmon'],
    demo: 'Calibrate a thermometer and audit your kit.'
  },

  {
    ...base,
    id: '1.7',
    number: '1.7',
    title: 'Safety & sanitation',
    estMinutes: 40,
    skillIds: ['kitchen-safety'],
    prereqSkillIds: ['knife-grip'],
    objective:
      'After this you can work clean and safe like a pro: knives, burns, fire, cross-contamination, and keeping food out of the temperature danger zone.',
    why:
      'In a professional kitchen, safety rules are the law, and a single mistake can make a whole dining room sick. At home the stakes are your family, and with a smoker and big cooks, you often handle large amounts of meat for long periods. Pros are not more careful by nature. They follow a system, so safety does not depend on remembering.',
    concept: [
      'The temperature danger zone is 4–60 °C (40–140 °F). Bacteria multiply fastest there. Do not leave perishable food in it for more than 2 hours total, or 1 hour above 32 °C / 90 °F (a hot day outside by the pit).',
      'Cool cooked food in two stages: from 57 °C to 21 °C (135 °F to 70 °F) within 2 hours, then to 5 °C (41 °F) or below within 4 more hours. Big pots of stock or chili cool too slowly on their own, so split them into shallow containers or use an ice bath.',
      'Minimum safe internal temperatures: poultry 74 °C / 165 °F. Ground meat 71 °C / 160 °F. Whole cuts of beef, pork and lamb 63 °C / 145 °F with a 3-minute rest. Fish 63 °C / 145 °F. Reheated leftovers 74 °C / 165 °F.',
      'Cross-contamination happens when raw protein juices reach ready-to-eat food. In the fridge, store top to bottom by cooking temperature: ready-to-eat food on top, then seafood, then whole cuts of beef and pork, then ground meat, then poultry at the bottom. Raw proteins go on separate boards (or produce first, then protein, then wash).',
      'Fire: a grease fire is never put out with water, because water flashes to steam and throws burning oil. Smother it instead.'
    ],
    technique: [
      {
        heading: 'Knife safety',
        steps: [
          'Carry a knife point down, edge back, at your side, and call "Sharp" or "Knife".',
          'Never try to catch a falling knife. Step back and let it fall.',
          'Never leave a knife in the sink or hidden under food or towels. Wash it, dry it and put it away.',
          'Keep the board stable with a damp towel underneath, every time.',
          'Cue: at any moment you can say where every knife in the kitchen is.'
        ]
      },
      {
        heading: 'Heat & fire',
        steps: [
          'Turn pan handles inward, away from the edge of the range and away from other burners.',
          'Use a dry, folded side towel as a pot holder. A wet towel conducts heat into your hand.',
          'When a handle comes out of the oven, leave the towel draped on it, or sprinkle a pinch of flour on it, as a "this is hot" flag. This is a pro habit.',
          'Grease fire: turn off the heat, slide a lid or sheet pan over the pan, and leave it covered until it is cold. For a small flare-up, pour on baking soda or salt (never flour). Keep a Class K or B extinguisher near the kitchen, and another by the Traeger.',
          'Burns: run cool (not ice-cold) water over the burn for 20 minutes. Do not use ice or butter. Get medical care for large or blistering burns.',
          'On a gas range, tie back long hair and roll up loose sleeves.',
          'Cue: no handle sticks out past the edge of the range, and the towel on your shoulder is dry to the touch.'
        ]
      },
      {
        heading: 'Sanitation flow',
        steps: [
          'Wash your hands for 20 seconds with soap before cooking, after touching raw protein, eggs or your face, and after taking out trash.',
          'Work in a clean-to-dirty order: ready-to-eat food first, raw produce next, raw protein last. Then clean the board and knife.',
          'Sanitize surfaces after raw protein. Wash with hot soapy water, then use a sanitizer (about 1 tablespoon of unscented bleach per gallon of water, or a food-safe sanitizer) and let it air dry.',
          'Thaw in the fridge, under cold running water, or in the microwave if you are cooking right away. Never thaw on the counter.',
          'Label and date leftovers. Most cooked food keeps 3–4 days in the fridge. Follow "First In, First Out" (FIFO).'
        ]
      }
    ],
    proTips: [
      'Use a probe thermometer for every protein, every time. Color and "juices run clear" are unreliable.',
      'Keep a sanitizer bucket or spray and a dedicated "raw" towel at the protein station, and swap it often.',
      'Use the 2-hour clock on BBQ days. Note when the meat comes off the pit. Leftovers should be wrapped and in the fridge within 2 hours, or 1 hour in summer heat.',
      'Washing raw chicken only splashes bacteria across the sink. Pat it dry with paper towels instead, and throw them straight away.'
    ],
    commonMistakes: [
      { mistake: 'Cooling a big pot of stock on the counter overnight.', fix: 'Use an ice bath or shallow containers, and get it into the fridge within 2 hours.' },
      { mistake: 'Using the same tongs for raw and cooked meat.', fix: 'Use two pairs, or wash between. The same goes for the platter the raw meat sat on.' },
      { mistake: 'Throwing water on a grease fire.', fix: 'Heat off, then a lid or baking soda. Never water or flour.' },
      { mistake: 'Grabbing a hot handle with a wet towel.', fix: 'Keep a dry towel folded at your station, and swap it when it gets damp.' }
    ],
    drill:
      'Do a one-hour kitchen safety audit. Reorganize the fridge into the correct top-to-bottom order. Check the fridge with your thermometer (it should be ≤ 4 °C / 40 °F). Find or buy a fire extinguisher for the kitchen and one for the pit. Set up a sanitizer spray. Practice the grease-fire response dry: grab the lid and turn the burner off, three times.',
    skillCheck: {
      standard:
        'Your fridge is stored in the correct order and reads ≤ 4 °C / 40 °F. An extinguisher is within reach of the range and the Traeger. You can state the danger zone, the 2-hour rule, the two-stage cooling rule and the safe internal temperatures for poultry, ground meat and whole cuts without notes.',
      pass: 'Fridge correct and cold, extinguishers in place, all the numbers from memory.',
      fail: 'Any number missed, or raw protein stored above ready-to-eat food.'
    },
    checklist: [
      'Fridge reorganized in the correct top-to-bottom order',
      'Fridge temperature checked (≤ 4 °C / 40 °F)',
      'Extinguisher by the range',
      'Extinguisher by the Traeger',
      'Sanitizer set up',
      'Grease-fire response rehearsed',
      'Danger zone and safe temps memorized'
    ],
    relatedLessonIds: ['1.1', '1.4', '3.5'],
    recipeIds: ['r-batch-chili'],
    demo: 'A one-hour kitchen safety audit.'
  }
];
