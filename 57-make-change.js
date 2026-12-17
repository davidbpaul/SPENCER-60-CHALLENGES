// 57. Make Change
// Concepts: greedy algorithms
//
// Task: Return the fewest Canadian coin denominations of 200, 100, 25, 10, 5
// and 1 cents, as counts in that order. Assume nonnegative integer cents;
// pennies are included for practice.
//
// Run this file:    node 57-make-change.js
// Check progress:   node check.js

function makeChange(cents) {
  // TODO: write your code here.
}

console.log(makeChange(286)); // Expected: [1, 0, 3, 1, 0, 1]
console.log(makeChange(0)); // Expected: [0, 0, 0, 0, 0, 0]

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// For each denomination, calculate how many fit and subtract their value.
