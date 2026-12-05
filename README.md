# QA and test portfolio: Attila Lőrincz

Test Manager in enterprise telematics (fleet management software, GPS/GSM devices, tachograph data), based in Oradea, Romania.

7+ years in QA and test roles and 18 years in the telematics domain. In my earlier support years, testing new device installations, pre-release test cycles and tracing defects in the data were already part of the job.

Open to Test Manager, QA Lead and senior QA roles: remote from Romania or hybrid in Oradea, as an employee or on a B2B contract. Contact: [LinkedIn](https://www.linkedin.com/in/attila-l%C5%91rincz-b10624255/).

## Start here

| Project | What it shows |
|---|---|
| [Alpha / UAT test process](./docs/test-process/uat-process.md) | How a release was accepted: roles, steps and the go / no-go decision. I built it from 2019, and the company used it for years. |
| [Mobile game quality pipeline](./mobile-game-qa) | How I check code written by an AI coding agent, with real numbers on a [live results page](https://lattila-17.github.io/qa-engineering-portfolio/mobile-game-qa/). |
| [Playwright demo](./automation/playwright) | Test code you can read and run: UI, API and API to UI tests in TypeScript, with a [live report](https://lattila-17.github.io/qa-engineering-portfolio/). |

## What I do at work

My test suites and documents from work are private. What they cover:

- At the company's peak I was the only tester for six development teams, about 20 developers working on software and hardware. UAT and end-to-end testing of finished products were mine.
- Planned and ran about 40 UAT rounds between 2021 and 2024: software releases, firmware, new devices and third-party hardware, with testers from several departments and countries.
- Moved the pre-release regression tests of at least four teams from Excel to Azure DevOps Test Plans.
- Playwright and TypeScript since 2022. First a visual regression suite (55 test cases, 14 report types, 9 languages) that replaced the manual regression of a reporting web app. In 2025, 20 of a team's 92 end-to-end tests, running in Azure DevOps pipelines.
- When something breaks, I usually find the cause in the data, with SQL Server queries and Kafka sync logs. Most of my work today is data validation in a customer migration to a new platform.
- I use AI coding agents (Claude Code) at work and in my own project. I set the rules and the acceptance criteria, and I check the result against the real system before I accept it.

## Alpha / UAT test process

[Case study](./docs/test-process/uat-process.md)

The acceptance process I built from 2019 for software and hardware releases. It became a formal company procedure in 2021. The page shows the roles, the steps and the go / no-go decision.

[![Alpha / UAT test process](./docs/images/uat-process-swimlane.png)](./docs/test-process/uat-process.md)

## Mobile game quality pipeline (Flutter / Android)

[Case study](./mobile-game-qa) · [Live results page](https://lattila-17.github.io/qa-engineering-portfolio/mobile-game-qa/)

Since August 2026 I have been building an Android dice game with an AI coding agent (Claude Code). I write the requirements and the rules, decide which gates a change must pass and test every build on a real phone. The agent writes the code and the tests.

- 5,000+ unit and widget tests, golden tests, and an integration suite on a real Android phone before a sprint can close
- A sprint gate script that fails the sprint when a proof is missing or older than the code
- An escaped defect becomes a rule, and where possible a check that fails the build

[![Mobile game quality pipeline](./docs/images/mobile-game-quality-pipeline.png)](./mobile-game-qa)

The case study also mentions two small exercises from the same project: an LLM evaluation with promptfoo and a k6 load test.

## Playwright demo

[Project](./automation/playwright) · [Live report](https://lattila-17.github.io/qa-engineering-portfolio/)

A practice project on a public demo shop and a small mock API. 14 tests cover login, cart, checkout, API calls with a token, and one flow that creates data through the API and checks it in the browser. GitHub Actions runs them on every push and publishes the report.

## Tools

- Test management: Azure DevOps Test Plans, Jira with TestFLO
- Automation: Playwright, TypeScript, Node.js, GitHub Actions, Azure DevOps pipelines
- API testing: Swagger/OpenAPI, Postman, REST
- Data: SQL Server, Kafka
- Mobile project: Flutter / Dart, Android, adb, Supabase, Claude Code
