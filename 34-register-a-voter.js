// 34. Register a Voter
// Concepts: filtering
// Source: 21-Day Challenge, challenge 4
//
// Task: Return the names of people who have not registered, excluding the
// supplied name. Preserve order.
//
// Run this file:    node 34-register-a-voter.js
// Check progress:   node check.js

function registerToVote(name, unregisteredVoters) {
  // TODO: write your code here.
}

console.log(registerToVote("Alex", ["Sam", "Alex", "Taylor"])); // Expected: ["Sam", "Taylor"]
console.log(registerToVote("Jo", ["Sam"])); // Expected: ["Sam"]

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// Build a new array or use filter().
