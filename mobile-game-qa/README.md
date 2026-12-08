# Mobile Game Quality Pipeline (Flutter / Android)

Since August 2026 I have been building a mobile dice game with an AI coding agent (Claude Code). The game is not released yet, and its code is in a private repository. My part is the quality side: I write the requirements and the acceptance criteria, I set the rules the agent has to follow, I decide which gates a change must pass, and I test every build on my own Android phone. The agent writes the code and the tests.

This page shows the pipeline that came out of that work, with real numbers from the project.

🔗 **Live results page:** [lattila-17.github.io/qa-engineering-portfolio/mobile-game-qa](https://lattila-17.github.io/qa-engineering-portfolio/mobile-game-qa/)

![Mobile game quality pipeline, swimlane view](../docs/images/mobile-game-quality-pipeline.png)

## The question behind it

An AI agent writes code fast, and its reports always sound confident. So how do I know a sprint is really done? My answer was to stop trusting the report and to ask for proof that a script can check.

## The numbers

<!-- snapshot:start -->

![unit and widget tests](https://img.shields.io/badge/unit%20%2B%20widget%20tests-5%2C495%20passed-brightgreen)
![real phone suite](https://img.shields.io/badge/real%20phone%20suite-32%2F32%20passed-brightgreen)
![golden tests](https://img.shields.io/badge/golden%20baselines-44-blue)

Latest local run of the unit and widget tests: **2026-12-08**, 5,495 tests, 5,495 passed, 0 failed, 0 skipped.

| Layer | Tests | Passed | Failed | Time |
|---|---:|---:|---:|---:|
| Rules engine and player domain (pure Dart) | 2,380 | 2,380 | 0 | 40 s |
| Android app: screens and flows (widget tests) | 2,531 | 2,531 | 0 | 359 s |
| Design system components | 438 | 438 | 0 | 28 s |
| Backend contract (server functions) | 103 | 103 | 0 | 3 s |
| Audio | 43 | 43 | 0 | 2 s |

Integration suite on a real phone (the latest runs):

| Date | Device | Result | Time |
|---|---|---|---:|
| 2026-12-08 16:38 | Samsung Galaxy A52s 5G (Android 14) | 32 passed, 0 failed | 56.2 min |
| 2026-12-08 15:07 | Samsung Galaxy A52s 5G (Android 14) | 32 passed, 0 failed | 56.8 min |
| 2026-12-07 08:23 | Samsung Galaxy A52s 5G (Android 14) | 32 passed, 0 failed | 41 min |
| 2026-12-07 03:37 | Samsung Galaxy A52s 5G (Android 14) | 32 passed, 0 failed | 47.1 min |
| 2026-12-06 00:33 | Samsung Galaxy A52s 5G (Android 14) | 32 passed, 0 failed | 48.6 min |

Tablet and foldable round (2026-12-03, emulators): 7 of 7 passes green, 165 screens checked.

Snapshot written 2026-12-08 17:10 by the project's own export script. The full page: [mobile-game-qa dashboard](https://lattila-17.github.io/qa-engineering-portfolio/mobile-game-qa/).

<!-- snapshot:end -->

## How it works

**1. Define**
- Every feature starts with requirements and acceptance criteria from me.
- Standing rules live in one file that the agent reads at the start of every session. A rule usually comes from a defect, with the date and my own words next to it.

**2. Build**
- The agent writes the change and its tests.
- Local gates run before anything is pushed: format, static analysis, the unit and widget tests of every package, and golden (pixel comparison) tests for the design system.

**3. Verify**
- The integration suite runs on a real Samsung phone against the real backend. It takes 35 to 50 minutes, and CI cannot do it, because CI has no phone.
- The release build is installed on the same phone, and the script reads the version back from the phone itself. A success message from the install tool is not accepted as proof.
- Every 10 sprints a tablet and foldable round runs on emulators: 7 screen and orientation passes, about 160 screens on one contact sheet.
- A sprint gate script checks the receipts these steps leave behind. If one is missing or older than the code, the sprint cannot close. A pre-push hook runs the same gate.
- On every push GitHub Actions runs the tests again, writes a summary on the run page (per package passed, failed and skipped, the slowest files, the latest phone runs) and keeps a JUnit report as an artifact.

**4. Accept**
- The agent writes a sprint report: what ran, on which device, in which states (no backend, guest, signed in, failed).
- I install nothing myself. The build is already on my phone, and I use it like a player. What I find either becomes a fix in the next sprint or a new rule.

## Rules that came from defects

Some examples. Each one became a check that fails the build, because a rule that is only written down was broken again.

| What happened | The gate that came out of it |
|---|---|
| The integration suite did not run for seven sprints, while the reports called the work validated. I asked why there was no real testing at sprint end. | The suite writes a receipt with the commit it ran on. The sprint gate fails if the receipt is older than the app code. |
| The install script printed "installed" after a failed install, and three reports said the build was on the phone when it was not. | The script stops on a failed install and checks the version on the phone. |
| Header controls were tested on the default game board only. On any themed board they were missing. I found it on my phone. | A widget test renders the themed board and fails without the controls. |
| Some player data was stored only on the phone, so it was lost after an uninstall. I lost my own progress this way. | Every stored key must declare what happens to it on a new phone. A scan test fails on any key that does not. |
| Several database tables still had the default permissions, so the app could write rows it should not. | A test fails the build when a new table does not state its permissions. |
| Reward images were loaded at full size, and the phone closed the app with no error. | A test reads every shipped image and fails over a memory budget. |

## Two smaller exercises in the same project

Practice exercises, not part of the release pipeline. I picked the tasks and judged the results. The agent wrote the code.

- An LLM evaluation: a local model (Ollama) scores dice rolls, and promptfoo grades its answers against the game's own scoring code on 176 fixed cases. Two prompts gave 36% and 55% correct answers, and repeat runs at temperature 0 still differed, so I treat one run as a sample, not a measurement. A second round tested a rules helper with retrieval (RAG) on 17 questions. A small judge model accepted three clearly wrong answers, so judge scores are checked by hand.
- A k6 load test against a public demo service: smoke and ramp-up scenarios with thresholds on error rate, p95 latency and checks.

## Tech stack

- **Flutter / Dart** (unit, widget, golden and integration tests)
- **Android**, adb, a real Samsung phone, Android emulators
- **Supabase** backend (Postgres, server functions)
- **GitHub Actions** (CI, job summary, JUnit artifact)
- **PowerShell** gate and device scripts
- **Claude Code** as the AI engineer

## What I would add next

- Run the results page from CI on every push, not from a manual export.
- A second phone model in the regular integration run, not only in the two-phone match tests.

---

How the numbers get here: a script in the private repository exports counts only (no code, no test names, no player data) into [`dashboard/snapshot.json`](./dashboard/snapshot.json), and the results page reads that file.
