// 33. Count a Vote
// Concepts: array indexes, increment
// Source: 21-Day Challenge, challenge 3
//
// Task: The array stores vote totals for Tim, Sally and Beth in that order.
// Add one to the named candidate's total and return the updated array.
// Assume a valid name.
//
// Run this file:    node 33-count-a-vote.js
// Check progress:   node check.js

function castVote(name, votes) {
  // TODO: write your code here.
}

console.log(castVote("Sally", [0, 2, 1])); // Expected: [0, 3, 1]
console.log(castVote("Tim", [2, 0, 0])); // Expected: [3, 0, 0]

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// Find the index associated with the candidate and increment it.
