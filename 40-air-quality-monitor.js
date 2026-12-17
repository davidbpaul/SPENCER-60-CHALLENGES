// 40. Air Quality Monitor
// Concepts: proportions, filtering
// Source: 21-Day Challenge, challenge 12
//
// Task: Return "Polluted" if the fraction of dirty samples is at least the
// threshold; otherwise return "Clean". Assume at least one sample.
//
// Run this file:    node 40-air-quality-monitor.js
// Check progress:   node check.js

function checkAir(samples, threshold) {
  // TODO: write your code here.
}

console.log(checkAir(["clean", "dirty", "dirty"], 0.5)); // Expected: "Polluted"
console.log(checkAir(["clean", "dirty"], 0.6)); // Expected: "Clean"
console.log(checkAir(["clean", "dirty"], 0.5)); // Expected: "Polluted"

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// Divide the count of dirty samples by the total count.
