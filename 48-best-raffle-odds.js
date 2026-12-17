// 48. Best Raffle Odds
// Concepts: frequency counts, ratios
// Source: 21-Day Challenge, challenge 18
//
// Task: Tickets are red, green or blue. Each total entry count is positive and
// includes the player's tickets. Return the colour with the highest
// player-ticket count divided by total entries. Assume a unique winner.
// Bonus: extract a countTickets helper.
//
// Run this file:    node 48-best-raffle-odds.js
// Check progress:   node check.js

function bestOdds(tickets, raffleEntries) {
  // TODO: write your code here.
}

console.log(bestOdds(["red", "red", "green", "blue"], {red: 10, green: 20, blue: 10})); // Expected: "red"

// ---------------------------------------------------------------------------
// Hint (try it on your own first):
// Count the tickets by colour before calculating ratios.
