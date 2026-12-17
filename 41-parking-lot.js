// 41. Parking Lot
// Concepts: two-dimensional arrays
// Source: 21-Day Challenge, challenge 10
//
// Task: Uppercase spots are available, lowercase occupied. A regular car fits
// R; a small car fits R or S; a motorcycle fits R, S or M. Return the first
// suitable [column, row] scanning left to right, top to bottom, or false.
//
// Run this file:    node 41-parking-lot.js
// Check progress:   node check.js

function whereCanIPark(spots, vehicle) {
  // TODO: write your code here.
}

console.log(whereCanIPark([["s", "S"], ["R", "M"]], "regular")); // Expected: [0, 1]
console.log(whereCanIPark([["s", "M"]], "small")); // Expected: false

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// Use nested loops over rows and columns.
