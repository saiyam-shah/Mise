# Weekly optimizer

The optimizer is implemented in optimizer.js and exposed as window.MiseOptimizer.optimizeWeek(config).

It uses a beam-search constraint optimizer to select a full 7-recipe week. It considers:
- Pantry stock coverage and quantity matching
- Ingredients approaching expiry
- Reuse of ingredients across selected meals
- New ingredient count
- Prep time and protein/fat targets
- Six-week recipe-repeat history

It refuses to silently violate the six-week repeat rule when fewer than seven eligible recipes remain.

Recipe ingredients should ideally use structured amounts, for example:

    { name: "Broccoli", amount: 300, unit: "g", store: "Walmart" }

The existing prototype recipe tuples such as ["Roma tomatoes", "4 whole", "Walmart"] are also supported when the quantity string can be parsed.

See PANTRY_SETUP.md for the initial inventory checklist.