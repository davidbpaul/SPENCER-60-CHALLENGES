// 51. Bakery Recipe Match
// Concepts: searching nested data
// Source: 21-Day Challenge, challenge 21
//
// Task: Each recipe has a name and exactly two ingredients. Return the name of
// the recipe that can be made using one ingredient from each bakery, in either
// order. Assume one unique match.
//
// Run this file:    node 51-bakery-recipe-match.js
// Check progress:   node check.js

function chooseRecipe(bakeryA, bakeryB, recipes) {
  // TODO: write your code here.
}

console.log(chooseRecipe(["eggs", "coconut"], ["milk"], [{name: "Cake", ingredients: ["coconut", "flour"]}, {name: "Pudding", ingredients: ["milk", "eggs"]}])); // Expected: "Pudding"

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// Use includes() to check ingredient availability in both possible orders.
