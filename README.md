# QA Engineering Portfolio

## About Me

QA professional with 17+ years of experience in testing, currently focusing on:

- Test automation with Playwright
- Improving test coverage and efficiency
- Building scalable QA processes

This repository showcases my **hands-on work**, not just theory.

---

## Portfolio Overview

This portfolio is structured into multiple areas of QA engineering:

### Playwright Automation (UI + API + E2E)

🔗 [`automation/playwright`](./automation/playwright)

- UI automation (real user scenarios)
- API testing (auth, CRUD, validation)
- End-to-end flows (API → UI)
- CI/CD pipelines with GitHub Actions
- Public test reporting via GitHub Pages

This is currently the **main highlight project**

### Test Process Design (Alpha / UAT)

🔗 [`docs/test-process/uat-process.md`](./docs/test-process/uat-process.md)

- The alpha / UAT process I built from 2019 and formalized in 2021, for software and hardware releases
- Roles, steps and the go / no-go decision in one swimlane diagram
- Used by the company for several years

[![Alpha / UAT test process](./docs/images/uat-process-swimlane.png)](./docs/test-process/uat-process.md)

### Mobile Game Quality Pipeline (Flutter / Android)

🔗 [`mobile-game-qa`](./mobile-game-qa) · 📊 [Live results page](https://lattila-17.github.io/qa-engineering-portfolio/mobile-game-qa/)

- A mobile game built with an AI coding agent (Claude Code): I own the requirements, the rules, the gates and the testing
- 5,000+ unit and widget tests, golden tests, and an integration suite on a real Android phone before every sprint closes
- A sprint gate script that fails the sprint when a proof is missing
- Every escaped defect becomes a rule and a check

[![Mobile game quality pipeline](./docs/images/mobile-game-quality-pipeline.png)](./mobile-game-qa)

---

## E2E Flow Preview

Example of a full API → UI end-to-end validation flow:

![E2E Flow](./docs/images/playwright_e2e_post.png)

The test:
- creates data via API
- validates it in the UI
- updates the data
- verifies UI synchronization
- deletes the entity
- confirms removal in the UI

---

## What This Portfolio Demonstrates

- Real-world QA mindset (not just automation scripts)
- Clean and scalable test architecture
- API + UI + E2E integration
- CI/CD knowledge and implementation
- Practical problem-solving (test stability, data handling)
- Quality gates for code written by an AI agent (mobile, real device testing)

---

## Tech Stack

- **Playwright**
- **TypeScript**
- **Node.js**
- GitHub Actions (**CI/CD**)
- REST APIs
- Mock services (Express.js)
- Flutter / Dart, Android, adb (mobile game project)

---

## Current Focus

- Increasing automated test coverage
- Improving E2E reliability
- Designing maintainable test architecture
- Strengthening API testing skills

---

## Future Direction

This portfolio will expand with:

- API testing (advanced scenarios, contract testing)
- Test strategy & test planning examples (first one: [Alpha / UAT process](./docs/test-process/uat-process.md))
- Bug reports and real-world QA documentation
- Performance / load testing
- Test data management strategies

---

## Portfolio Roadmap

This portfolio is continuously evolving.

It reflects not only what I know today, but how I approach learning, problem-solving, and building quality into software.

![QA Portfolio Roadmap](./docs/images/QA-Portfolio-Roadmap.png)

This roadmap represents the planned evolution of the portfolio across multiple QA engineering areas.

---

## Contact

- LinkedIn: https://www.linkedin.com/in/attila-l%C5%91rincz-b10624255/

---