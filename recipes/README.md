# Mise recipe library

The live app loads its **100-recipe catalogue** from `recipes-data.js` in the repository root. The planner uses these recipes directly; the Markdown files in this folder are the original V1 examples.

- Every catalogue recipe makes **3 servings**: your dinner, your next-day lunch, and your roommate's dinner.
- The catalogue combines 10 meal formats with 10 flavor profiles to provide 100 planner choices.
- Ingredient quantities are for the full 3-serving recipe.
- Nutrition values are **rough estimates**, not verified label-based calculations. Confirm them against the exact brands and quantities before relying on them for precise tracking.
- Recipes avoid meat, eggs, tofu, mushrooms, spinach, cauliflower, lentils/dal, and peanut butter. No paneer is used in this catalogue.
- The optimizer filters exclusions and applies the six-week no-repeat rule.

The catalogue is a practical first pass. Taste, ingredient availability, nutrition estimates, and cooking steps should be tested in the app before treating it as a validated recipe database.
