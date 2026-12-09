// Equipment the onboarding asks about. `owned` = Greg's locked kit (§2, §13.5) — pre-filled.
export const EQUIPMENT: { id: string; name: string; owned: boolean }[] = [
  { id: 'gas-stove', name: 'Gas stove', owned: true },
  { id: 'knife-set', name: 'Full chef knife set', owned: true },
  { id: 'pots-pans', name: 'Standard pots & pans', owned: true },
  { id: 'stand-mixer', name: 'Stand mixer', owned: true },
  { id: 'hand-mixer', name: 'Hand mixer', owned: true },
  { id: 'instant-pot', name: 'Instant Pot', owned: true },
  { id: 'pasta-attachment', name: 'Pasta-machine attachment (stand mixer)', owned: true },
  { id: 'tortilla-press', name: 'Tortilla press', owned: true },
  { id: 'traeger', name: 'Traeger smoker', owned: true },
  { id: 'sous-vide', name: 'Sous-vide circulator', owned: false },
  { id: 'scale', name: 'Digital kitchen scale', owned: false },
  { id: 'thermometer', name: 'Instant-read thermometer', owned: false },
  { id: 'whetstone', name: 'Whetstone', owned: false },
  { id: 'wok', name: 'Carbon-steel wok', owned: false }
];

export const EQUIPMENT_NAME: Record<string, string> = Object.fromEntries(EQUIPMENT.map((e) => [e.id, e.name]));
