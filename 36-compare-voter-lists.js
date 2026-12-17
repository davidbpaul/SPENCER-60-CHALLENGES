// 36. Compare Voter Lists
// Concepts: array comparison
// Source: 21-Day Challenge, challenge 6
//
// Task: Return false for different lengths, "Mismatch" for equal lengths with
// any differing item, or "Verified" if the arrays match in order.
//
// Run this file:    node 36-compare-voter-lists.js
// Check progress:   node check.js

function voterTurnout(signatures, ids) {
  // TODO: write your code here.
}

console.log(voterTurnout(["A", "B"], ["A", "B"])); // Expected: "Verified"
console.log(voterTurnout(["B", "A"], ["A", "B"])); // Expected: "Mismatch"
console.log(voterTurnout(["A"], [])); // Expected: false

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// Compare corresponding indexes after checking lengths.
