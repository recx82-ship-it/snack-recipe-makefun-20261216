// The 2 AM Three-Ingredient Snack Recipe Contest — make.fun entry.
// Writes one short recipe (exactly three ingredients) to
// /output/entry.txt, as the bounty rules require. Node standard
// library only, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

// A grilled peanut-butter-and-banana sandwich: salty, sweet, crisp
// outside, molten inside — three things almost every kitchen already
// has at 2 AM, one dry pan, almost no washing up.
const TITLE = "The 2 AM Elvis Melt";

const INGREDIENTS = [
  "2 slices of bread",
  "2 tablespoons salted peanut butter",
  "1 ripe banana, sliced into coins",
];

const STEPS = [
  "Spread the peanut butter thickly over both slices of bread.",
  "Cover one slice with banana coins and close the sandwich.",
  "Toast in a dry pan over low-medium heat, pressing gently, 2-3 minutes per side, until deep golden and crisp and the peanut butter runs molten.",
  "Rest 30 seconds so it sets, then eat over the sink while the banana is soft, warm and jammy. One pan, one knife, done.",
];

const RECIPE = [
  TITLE,
  "",
  "Ingredients:",
  ...INGREDIENTS.map((item) => `- ${item}`),
  "",
  "Steps:",
  ...STEPS.map((step, i) => `${i + 1}. ${step}`),
].join("\n");

// Guard the sealed gate before writing: UTF-8 text of 1 to 600
// characters, not only white space, and exactly three ingredients.
// Fail loudly instead of emitting an entry the gate would reject.
if (INGREDIENTS.length !== 3) {
  throw new Error(`recipe has ${INGREDIENTS.length} ingredients; must be exactly 3`);
}
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`recipe is ${RECIPE.length} chars; limit is 1-600`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
