// 50. Inflatable Volume
// Concepts: helper functions, geometry
// Source: 21-Day Challenge, challenge 20
//
// Task: Sum volumes of shape objects: sphere uses radius (4/3 * pi * r^3);
// cone uses radius and height (pi * r^2 * h / 3); rectangular prism uses
// height, width and depth (h * w * d). Return a number.
// Bonus: write one helper per shape.
//
// Run this file:    node 50-inflatable-volume.js
// Check progress:   node check.js

function totalVolume(shapes) {
  // TODO: write your code here.
}

console.log(totalVolume([{type: "prism", height: 2, width: 3, depth: 4}])); // Expected: 24
console.log(totalVolume([{type: "sphere", radius: 1}])); // Expected: approximately 4.18879

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// Use Math.PI and dispatch to the relevant formula based on type.
