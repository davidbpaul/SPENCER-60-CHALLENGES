# JavaScript fundamentals: 60 coding challenges

One file per challenge, from the workbook. The function outlines are already
written — open a file, replace the `// TODO` with your code, and run it.
No solutions are included anywhere in this repo.

## Quick start

```sh
node 01-hello-world.js   # run one challenge; compare with its Expected comments
node check.js            # check all 60 and count how many are complete
node check.js 17         # check a single challenge by number
```

`npm run check` also works if you prefer.

## How it works

- Every challenge is one small function with example calls underneath. The
  `// Expected:` comments show the result each call should produce.
- The workbook hint is at the bottom of each file. Try it on your own before
  reading it.
- `check.js` runs the documented examples against your function and compares
  **values, not formatting**. Node prints arrays as `[ 1, 2, 3 ]` with extra
  spaces and prints strings without quotes — both are fine. Tiny floating-point
  differences (like challenge 06's `112.99999999999999`) are tolerated.
- After the examples pass, invent one extra test of your own for practice.

## Progress icons

| Icon | Meaning |
| --- | --- |
| ✅ | complete — every example matches |
| ❌ | failing — the function runs but at least one example doesn't match |
| 💥 | error — the file or function threw an error |
| ⬜ | not started — the TODO hasn't been replaced yet |

## Modules

| Module | Challenges | Covers |
| --- | --- | --- |
| 1. Getting started | 01–10 | Output, variables, arithmetic, functions and string indexing |
| 2. Conditions and loops | 11–20 | Booleans, branches, repetition and tracking results |
| 3. Arrays and strings | 21–30 | Working with sequences, searching and transforming data |
| 4. Practical programming | 31–40 | Realistic small tasks with arrays and objects |
| 5. Applied problem solving | 41–50 | Combining several skills and structuring data |
| 6. Algorithms and stretch challenges | 51–60 | More demanding logic and reusable helpers |

Challenges 31–51 adapt the Lighthouse Labs 2019 21-Day Coding Challenge
(each file notes its source challenge); the rest were written for the workbook.
