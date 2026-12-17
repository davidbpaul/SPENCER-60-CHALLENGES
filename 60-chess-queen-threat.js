// 60. Chess Queen Threat
// Concepts: coordinates, logic
//
// Task: Each queen is represented by [column, row] on an 8x8 chessboard.
// Return true if two distinct queens share a row, column or diagonal.
//
// Run this file:    node 60-chess-queen-threat.js
// Check progress:   node check.js

function queenThreat(a, b) {
  // TODO: write your code here.
}

console.log(queenThreat([0, 0], [3, 3])); // Expected: true
console.log(queenThreat([0, 0], [2, 3])); // Expected: false

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// On a diagonal, the absolute differences in x and y are equal.
