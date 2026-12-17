#!/usr/bin/env node
"use strict";

// check.js — progress checker for the 60 JavaScript fundamentals challenges.
//
// Usage:
//   node check.js        check every challenge and count how many are complete
//   node check.js 17     check a single challenge by number
//
// It loads each challenge file in a sandbox (silencing its console.log calls),
// runs the documented examples against your function, and compares the
// returned values — not the printed formatting. Small floating-point
// differences are tolerated. No solutions are included in this file.

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const MODULES = [
  {
    title: "Module 1: Getting started",
    challenges: [
      {
        id: "01", title: "Hello World", file: "01-hello-world.js",
        expectedOutput: "Hello, World!",
      },
      {
        id: "02", title: "Introduce Yourself", file: "02-introduce-yourself.js", fn: "introduce",
        tests: [
          { args: ["Alex", 20], expected: "My name is Alex and I am 20 years old." },
          { args: ["Sam", 25], expected: "My name is Sam and I am 25 years old." },
        ],
      },
      {
        id: "03", title: "Add Two Numbers", file: "03-add-two-numbers.js", fn: "add",
        tests: [
          { args: [3, 5], expected: 8 },
          { args: [-2, 7], expected: 5 },
        ],
      },
      {
        id: "04", title: "Temperature Converter", file: "04-temperature-converter.js", fn: "toFahrenheit",
        tests: [
          { args: [0], expected: 32 },
          { args: [100], expected: 212 },
        ],
      },
      {
        id: "05", title: "Rectangle Area", file: "05-rectangle-area.js", fn: "rectangleArea",
        tests: [
          { args: [5, 4], expected: 20 },
          { args: [3, 7], expected: 21 },
        ],
      },
      {
        id: "06", title: "Shopping Tax", file: "06-shopping-tax.js", fn: "priceWithTax",
        tests: [
          { args: [100, 0.13], expected: 113 },
          { args: [50, 0.1], expected: 55 },
        ],
      },
      {
        id: "07", title: "Greeting Generator", file: "07-greeting-generator.js", fn: "greet",
        tests: [
          { args: ["Alex"], expected: "Hello, Alex!" },
          { args: ["Taylor"], expected: "Hello, Taylor!" },
        ],
      },
      {
        id: "08", title: "Count Characters", file: "08-count-characters.js", fn: "countCharacters",
        tests: [
          { args: ["hello"], expected: 5 },
          { args: ["hi there"], expected: 8 },
        ],
      },
      {
        id: "09", title: "First and Last Character", file: "09-first-and-last-character.js", fn: "firstAndLast",
        tests: [
          { args: ["hello"], expected: "ho" },
          { args: ["A"], expected: "AA" },
        ],
      },
      {
        id: "10", title: "Calculate Age", file: "10-calculate-age.js", fn: "calculateAge",
        tests: [
          { args: [2000, 2026], expected: 26 },
          { args: [1995, 2026], expected: 31 },
        ],
      },
    ],
  },
  {
    title: "Module 2: Conditions and loops",
    challenges: [
      {
        id: "11", title: "Odd or Even", file: "11-odd-or-even.js", fn: "oddOrEven",
        tests: [
          { args: [4], expected: "Even" },
          { args: [7], expected: "Odd" },
        ],
      },
      {
        id: "12", title: "Positive, Negative or Zero", file: "12-positive-negative-or-zero.js", fn: "numberSign",
        tests: [
          { args: [-8], expected: "Negative" },
          { args: [0], expected: "Zero" },
          { args: [3], expected: "Positive" },
        ],
      },
      {
        id: "13", title: "Admission Rules", file: "13-admission-rules.js", fn: "canEnter",
        tests: [
          { args: [17], expected: false },
          { args: [18], expected: true },
        ],
      },
      {
        id: "14", title: "Letter Grades", file: "14-letter-grades.js", fn: "grade",
        tests: [
          { args: [91], expected: "A" },
          { args: [80], expected: "B" },
          { args: [59], expected: "F" },
        ],
      },
      {
        id: "15", title: "Largest of Three", file: "15-largest-of-three.js", fn: "largestOfThree",
        tests: [
          { args: [3, 8, 5], expected: 8 },
          { args: [-3, -8, -5], expected: -3 },
        ],
      },
      {
        id: "16", title: "Count Up", file: "16-count-up.js", fn: "countUp",
        tests: [
          { args: [4], expected: [1, 2, 3, 4] },
          { args: [0], expected: [] },
        ],
      },
      {
        id: "17", title: "Sum to N", file: "17-sum-to-n.js", fn: "sumTo",
        tests: [
          { args: [5], expected: 15 },
          { args: [0], expected: 0 },
        ],
      },
      {
        id: "18", title: "Multiplication Table", file: "18-multiplication-table.js", fn: "multiplicationTable",
        tests: [
          { args: [3], expected: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30] },
        ],
      },
      {
        id: "19", title: "FizzBuzz", file: "19-fizzbuzz.js", fn: "fizzBuzz",
        tests: [
          { args: [5], expected: [1, 2, "Fizz", 4, "Buzz"] },
          { args: [0], expected: [] },
        ],
      },
      {
        id: "20", title: "Factorial", file: "20-factorial.js", fn: "factorial",
        tests: [
          { args: [5], expected: 120 },
          { args: [0], expected: 1 },
        ],
      },
    ],
  },
  {
    title: "Module 3: Arrays and strings",
    challenges: [
      {
        id: "21", title: "Array Total", file: "21-array-total.js", fn: "sumArray",
        tests: [
          { args: [[10, 20, 30]], expected: 60 },
          { args: [[]], expected: 0 },
        ],
      },
      {
        id: "22", title: "Average Score", file: "22-average-score.js", fn: "average",
        tests: [
          { args: [[10, 20, 30]], expected: 20 },
          { args: [[2, 3]], expected: 2.5 },
        ],
      },
      {
        id: "23", title: "Find the Maximum", file: "23-find-the-maximum.js", fn: "findLargest",
        tests: [
          { args: [[3, 7, 2, 10]], expected: 10 },
          { args: [[-5, -2, -10]], expected: -2 },
        ],
      },
      {
        id: "24", title: "Find the Minimum", file: "24-find-the-minimum.js", fn: "findSmallest",
        tests: [
          { args: [[3, 7, 2, 10]], expected: 2 },
          { args: [[-5, -2]], expected: -5 },
        ],
      },
      {
        id: "25", title: "Keep Even Numbers", file: "25-keep-even-numbers.js", fn: "onlyEven",
        tests: [
          { args: [[1, 2, 3, 4, 6]], expected: [2, 4, 6] },
          { args: [[1, 3]], expected: [] },
        ],
      },
      {
        id: "26", title: "Double Every Number", file: "26-double-every-number.js", fn: "doubleNumbers",
        tests: [
          { args: [[1, 2, 3]], expected: [2, 4, 6] },
          { args: [[]], expected: [] },
        ],
      },
      {
        id: "27", title: "Reverse a String", file: "27-reverse-a-string.js", fn: "reverseString",
        tests: [
          { args: ["hello"], expected: "olleh" },
          { args: [""], expected: "" },
        ],
      },
      {
        id: "28", title: "Palindrome Checker", file: "28-palindrome-checker.js", fn: "isPalindrome",
        tests: [
          { args: ["racecar"], expected: true },
          { args: ["hello"], expected: false },
        ],
      },
      {
        id: "29", title: "Count Vowels", file: "29-count-vowels.js", fn: "countVowels",
        tests: [
          { args: ["Hello"], expected: 2 },
          { args: ["sky"], expected: 0 },
        ],
      },
      {
        id: "30", title: "Remove Duplicates", file: "30-remove-duplicates.js", fn: "uniqueNumbers",
        tests: [
          { args: [[1, 2, 1, 3, 2]], expected: [1, 2, 3] },
          { args: [[]], expected: [] },
        ],
      },
    ],
  },
  {
    title: "Module 4: Practical programming",
    challenges: [
      {
        id: "31", title: "Divide the Work", file: "31-divide-the-work.js", fn: "doorToDoor",
        tests: [
          { args: [["Alex", "Sam"], ["North", "South", "East", "West"]], expected: 2 },
          { args: [["A"], ["North"]], expected: 1 },
        ],
      },
      {
        id: "32", title: "Interview Answers", file: "32-interview-answers.js", fn: "interviewAnswer",
        tests: [
          { args: ["economy"], expected: "Create jobs" },
          { args: ["sports"], expected: "No comment" },
        ],
      },
      {
        id: "33", title: "Count a Vote", file: "33-count-a-vote.js", fn: "castVote",
        tests: [
          { args: ["Sally", [0, 2, 1]], expected: [0, 3, 1] },
          { args: ["Tim", [2, 0, 0]], expected: [3, 0, 0] },
        ],
      },
      {
        id: "34", title: "Register a Voter", file: "34-register-a-voter.js", fn: "registerToVote",
        tests: [
          { args: ["Alex", ["Sam", "Alex", "Taylor"]], expected: ["Sam", "Taylor"] },
          { args: ["Jo", ["Sam"]], expected: ["Sam"] },
        ],
      },
      {
        id: "35", title: "Choose Voting Stations", file: "35-choose-voting-stations.js", fn: "chooseStations",
        tests: [
          {
            args: [[["Cafe", 40, "restaurant"], ["School A", 20, "school"], ["Hall", 15, "community centre"]]],
            expected: ["School A"],
          },
        ],
      },
      {
        id: "36", title: "Compare Voter Lists", file: "36-compare-voter-lists.js", fn: "voterTurnout",
        tests: [
          { args: [["A", "B"], ["A", "B"]], expected: "Verified" },
          { args: [["B", "A"], ["A", "B"]], expected: "Mismatch" },
          { args: [["A"], []], expected: false },
        ],
      },
      {
        id: "37", title: "Survey Results", file: "37-survey-results.js", fn: "termTopics",
        tests: [
          { args: [["arts funding", "smart city", "arts funding", "sports"]], expected: [1, 2, 0] },
          { args: [[]], expected: [0, 0, 0] },
        ],
      },
      {
        id: "38", title: "Smart Garbage Bins", file: "38-smart-garbage-bins.js", fn: "smartGarbage",
        tests: [
          {
            args: ["recycling", { waste: 4, recycling: 2, compost: 5 }],
            expected: { waste: 4, recycling: 3, compost: 5 },
          },
        ],
      },
      {
        id: "39", title: "Traffic Sensor", file: "39-traffic-sensor.js", fn: "carPassing",
        tests: [
          {
            args: [[{ speed: 40, time: 1000 }], 38, 2000],
            expected: [{ speed: 40, time: 1000 }, { speed: 38, time: 2000 }],
          },
        ],
      },
      {
        id: "40", title: "Air Quality Monitor", file: "40-air-quality-monitor.js", fn: "checkAir",
        tests: [
          { args: [["clean", "dirty", "dirty"], 0.5], expected: "Polluted" },
          { args: [["clean", "dirty"], 0.6], expected: "Clean" },
          { args: [["clean", "dirty"], 0.5], expected: "Polluted" },
        ],
      },
    ],
  },
  {
    title: "Module 5: Applied problem solving",
    challenges: [
      {
        id: "41", title: "Parking Lot", file: "41-parking-lot.js", fn: "whereCanIPark",
        tests: [
          { args: [[["s", "S"], ["R", "M"]], "regular"], expected: [0, 1] },
          { args: [[["s", "M"]], "small"], expected: false },
        ],
      },
      {
        id: "42", title: "Bus Arrival Times", file: "42-bus-arrival-times.js", fn: "busTimes",
        tests: [
          {
            args: [{ a: { distance: 10, speed: 5 }, b: { distance: 13, speed: 10 } }],
            expected: { a: 2, b: 1.3 },
          },
        ],
      },
      {
        id: "43", title: "Street Lights", file: "43-street-lights.js", fn: "toggleLights",
        tests: [
          {
            args: [[{ id: 1, on: true }, { id: 2, on: true }], true],
            expected: [{ id: 1, on: false }, { id: 2, on: false }],
          },
        ],
      },
      {
        id: "44", title: "Transit Ticket Pricing", file: "44-transit-ticket-pricing.js", fn: "dynamicPricing",
        tests: [
          { args: [15, 10], expected: "$3.50" },
          { args: [30, 10], expected: "$3.75" },
        ],
      },
      {
        id: "45", title: "Navigate the Grid", file: "45-navigate-the-grid.js", fn: "finalPosition",
        tests: [
          { args: [["north", "west", "north"]], expected: [-1, 2] },
          { args: [[]], expected: [0, 0] },
        ],
      },
      {
        id: "46", title: "Complementary Colours", file: "46-complementary-colours.js", fn: "festivalColours",
        tests: [
          { args: [100], expected: [250, 310] },
          { args: [300], expected: [90, 150] },
        ],
      },
      {
        id: "47", title: "Vegetable Competition", file: "47-vegetable-competition.js", fn: "judgeVegetable",
        tests: [
          {
            args: [
              [{ submitter: "A", redness: 9, plumpness: 2 }, { submitter: "B", redness: 5, plumpness: 8 }],
              "plumpness",
            ],
            expected: "B",
          },
        ],
      },
      {
        id: "48", title: "Best Raffle Odds", file: "48-best-raffle-odds.js", fn: "bestOdds",
        tests: [
          {
            args: [["red", "red", "green", "blue"], { red: 10, green: 20, blue: 10 }],
            expected: "red",
          },
        ],
      },
      {
        id: "49", title: "Festival Treats", file: "49-festival-treats.js", fn: "pumpkinSpice",
        tests: [
          { args: [9], expected: [1, 1, 1, 48] },
          { args: [0], expected: [0, 0, 0, 0] },
        ],
      },
      {
        id: "50", title: "Inflatable Volume", file: "50-inflatable-volume.js", fn: "totalVolume",
        tests: [
          { args: [[{ type: "prism", height: 2, width: 3, depth: 4 }]], expected: 24 },
          // The workbook says "approximately 4.18879", so a wider tolerance applies here.
          { args: [[{ type: "sphere", radius: 1 }]], expected: 4.1887902047863905, tolerance: 1e-3 },
        ],
      },
    ],
  },
  {
    title: "Module 6: Algorithms and stretch challenges",
    challenges: [
      {
        id: "51", title: "Bakery Recipe Match", file: "51-bakery-recipe-match.js", fn: "chooseRecipe",
        tests: [
          {
            args: [
              ["eggs", "coconut"],
              ["milk"],
              [
                { name: "Cake", ingredients: ["coconut", "flour"] },
                { name: "Pudding", ingredients: ["milk", "eggs"] },
              ],
            ],
            expected: "Pudding",
          },
        ],
      },
      {
        id: "52", title: "Sort Numbers", file: "52-sort-numbers.js", fn: "sortNumbers",
        tests: [
          { args: [[5, 2, 8, 1, 3]], expected: [1, 2, 3, 5, 8] },
          { args: [[3, -1, 3]], expected: [-1, 3, 3] },
        ],
      },
      {
        id: "53", title: "Repeating Numbers", file: "53-repeating-numbers.js", fn: "repeatNumbers",
        tests: [
          { args: [[[1, 3], [2, 2]]], expected: "111, 22" },
          { args: [[[7, 1]]], expected: "7" },
        ],
      },
      {
        id: "54", title: "Conditional Sums", file: "54-conditional-sums.js", fn: "conditionalSum",
        tests: [
          { args: [[1, 2, 3, 4, 5], "odd"], expected: 9 },
          { args: [[1, 2, 3, 4, 5], "even"], expected: 6 },
        ],
      },
      {
        id: "55", title: "Camel Case", file: "55-camel-case.js", fn: "camelCase",
        tests: [
          { args: ["hello world again"], expected: "helloWorldAgain" },
          { args: ["one"], expected: "one" },
        ],
      },
      {
        id: "56", title: "Character Frequency", file: "56-character-frequency.js", fn: "characterFrequency",
        tests: [
          { args: ["banana"], expected: { b: 1, a: 3, n: 2 } },
          { args: [""], expected: {} },
        ],
      },
      {
        id: "57", title: "Make Change", file: "57-make-change.js", fn: "makeChange",
        tests: [
          { args: [286], expected: [1, 0, 3, 1, 0, 1] },
          { args: [0], expected: [0, 0, 0, 0, 0, 0] },
        ],
      },
      {
        id: "58", title: "Anagram Checker", file: "58-anagram-checker.js", fn: "isAnagram",
        tests: [
          { args: ["listen", "silent"], expected: true },
          { args: ["apple", "pale"], expected: false },
        ],
      },
      {
        id: "59", title: "Fibonacci Sequence", file: "59-fibonacci-sequence.js", fn: "fibonacci",
        tests: [
          { args: [7], expected: [0, 1, 1, 2, 3, 5, 8] },
          { args: [1], expected: [0] },
          { args: [0], expected: [] },
        ],
      },
      {
        id: "60", title: "Chess Queen Threat", file: "60-chess-queen-threat.js", fn: "queenThreat",
        tests: [
          { args: [[0, 0], [3, 3]], expected: true },
          { args: [[0, 0], [2, 3]], expected: false },
        ],
      },
    ],
  },
];

// Fresh copy of the test arguments for every call, so functions that mutate
// their inputs (33, 38, 39, 43) can't affect later comparisons or the report.
function clone(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

function formatValue(value) {
  if (value === undefined) return "undefined";
  if (typeof value === "number" || typeof value === "boolean" || value === null) return String(value);
  try {
    const json = JSON.stringify(value);
    return json === undefined ? String(value) : json;
  } catch (err) {
    // e.g. circular structures — still report something readable.
    return String(value);
  }
}

function callString(fnName, args) {
  return `${fnName}(${args.map(formatValue).join(", ")})`;
}

// Deep equality with tolerance for floating-point numbers.
function approxEqual(actual, expected, tolerance) {
  const tol = tolerance === undefined ? 1e-9 : tolerance;
  if (typeof expected === "number" && typeof actual === "number") {
    return actual === expected || Math.abs(actual - expected) <= tol;
  }
  if (Array.isArray(expected) || Array.isArray(actual)) {
    if (!Array.isArray(expected) || !Array.isArray(actual)) return false;
    if (actual.length !== expected.length) return false;
    return expected.every((item, i) => approxEqual(actual[i], item, tol));
  }
  if (expected !== null && actual !== null && typeof expected === "object" && typeof actual === "object") {
    const expectedKeys = Object.keys(expected);
    const actualKeys = Object.keys(actual);
    if (expectedKeys.length !== actualKeys.length) return false;
    return expectedKeys.every(
      (key) =>
        Object.prototype.hasOwnProperty.call(actual, key) &&
        approxEqual(actual[key], expected[key], tol)
    );
  }
  return actual === expected;
}

// Run a challenge file in its own sandbox. Its console.log output is captured
// (not printed), and top-level code is stopped after 2 seconds in case of an
// accidental infinite loop.
function loadFile(file) {
  const source = fs.readFileSync(path.join(__dirname, file), "utf8");
  const logs = [];
  const capture = (...args) => { logs.push(args); };
  const fakeConsole = {};
  for (const method of [
    "log", "error", "warn", "info", "debug", "trace", "table", "dir",
    "group", "groupEnd", "groupCollapsed", "time", "timeEnd", "timeLog",
    "count", "countReset", "assert",
  ]) {
    fakeConsole[method] = capture;
  }
  const sandbox = { console: fakeConsole };
  // afterEvaluate keeps microtasks (promises) inside the timeout, so an
  // accidental async infinite loop can't hang the checker.
  vm.createContext(sandbox, { microtaskMode: "afterEvaluate" });
  vm.runInContext(source, sandbox, { filename: file, timeout: 2000 });
  return { sandbox, logs };
}

function checkChallenge(challenge) {
  if (!fs.existsSync(path.join(__dirname, challenge.file))) {
    return { status: "error", detail: `${challenge.file} not found` };
  }

  let loaded;
  try {
    loaded = loadFile(challenge.file);
  } catch (err) {
    return { status: "error", detail: `${challenge.file} threw while running: ${err.message}` };
  }

  // Challenge 01 prints instead of returning a value.
  if (challenge.expectedOutput !== undefined) {
    const lines = loaded.logs.map((args) => args.map(String).join(" ").trim());
    if (lines.some((line) => line === challenge.expectedOutput)) return { status: "complete" };
    if (lines.length === 0) return { status: "not-started" };
    return {
      status: "failing",
      detail: `printed ${JSON.stringify(lines[0])} — expected ${JSON.stringify(challenge.expectedOutput)}`,
    };
  }

  let fnType;
  try {
    fnType = vm.runInContext(`typeof ${challenge.fn}`, loaded.sandbox, { timeout: 1000 });
  } catch (err) {
    return { status: "error", detail: err.message };
  }
  if (fnType !== "function") {
    return { status: "error", detail: `expected a function named ${challenge.fn} in ${challenge.file}` };
  }

  const results = [];
  for (const test of challenge.tests) {
    loaded.sandbox.__args__ = clone(test.args);
    let actual;
    try {
      actual = vm.runInContext(`${challenge.fn}(...__args__)`, loaded.sandbox, { timeout: 2000 });
    } catch (err) {
      return {
        status: "failing",
        detail: `${callString(challenge.fn, test.args)} threw: ${err.message}`,
      };
    }
    results.push({ test, actual });
  }

  if (results.every((result) => result.actual === undefined)) {
    return { status: "not-started" };
  }

  const firstFail = results.find(
    (result) => !approxEqual(result.actual, result.test.expected, result.test.tolerance)
  );
  if (!firstFail) return { status: "complete" };
  return {
    status: "failing",
    detail:
      `${callString(challenge.fn, firstFail.test.args)} returned ` +
      `${formatValue(firstFail.actual)} — expected ${formatValue(firstFail.test.expected)}`,
  };
}

// --- Run the report ---

const filter = process.argv[2];
let matches = null;
if (filter) {
  if (/^\d+$/.test(filter)) {
    // A plain number matches exactly one challenge: "3" and "03" both mean 03.
    const padded = String(parseInt(filter, 10)).padStart(2, "0");
    matches = (challenge) => challenge.id === padded;
  } else {
    matches = (challenge) => challenge.file.includes(filter);
  }
}

const ICONS = {
  complete: "✅",
  failing: "❌",
  "not-started": "⬜",
  error: "💥",
};

const counts = { complete: 0, failing: 0, "not-started": 0, error: 0 };
let total = 0;
let matchedAny = false;

console.log("");
for (const mod of MODULES) {
  const chosen = matches ? mod.challenges.filter(matches) : mod.challenges;
  if (chosen.length === 0) continue;
  matchedAny = true;
  console.log(mod.title);
  for (const challenge of chosen) {
    total += 1;
    const result = checkChallenge(challenge);
    counts[result.status] += 1;
    const note = result.status === "not-started" ? " — not started" : "";
    console.log(`  ${ICONS[result.status]} ${challenge.id}. ${challenge.title}${note}`);
    if (result.detail) console.log(`       ${result.detail}`);
  }
  console.log("");
}

if (!matchedAny) {
  console.log(`No challenge matches "${filter}". Try a number from 1 to 60, e.g. node check.js 17`);
  process.exit(1);
}

const BAR_WIDTH = 30;
const filled = total === 0 ? 0 : Math.round((counts.complete / total) * BAR_WIDTH);
console.log(`${"█".repeat(filled)}${"░".repeat(BAR_WIDTH - filled)}  ${counts.complete} / ${total} complete`);

const breakdown = [];
if (counts.failing) breakdown.push(`${counts.failing} failing`);
if (counts.error) breakdown.push(`${counts.error} with errors`);
if (counts["not-started"]) breakdown.push(`${counts["not-started"]} not started`);
if (breakdown.length > 0) console.log(breakdown.join(", "));
console.log("");
