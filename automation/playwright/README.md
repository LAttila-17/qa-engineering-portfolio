# Playwright demo: UI, API and API to UI tests

A public practice project in Playwright and TypeScript. It tests a public demo shop ([saucedemo.com](https://www.saucedemo.com/)) and a small Express mock API that starts next to the tests. My test suites from work are private; the [main page](../../README.md#what-i-do-at-work) says what they cover.

Live report: [lattila-17.github.io/qa-engineering-portfolio](https://lattila-17.github.io/qa-engineering-portfolio/), rebuilt by GitHub Actions on every push to `main`.

[![Playwright Tests](https://github.com/LAttila-17/qa-engineering-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/LAttila-17/qa-engineering-portfolio/actions/workflows/playwright.yml)
[![Publish Playwright Report](https://github.com/LAttila-17/qa-engineering-portfolio/actions/workflows/playwright-report.yml/badge.svg)](https://github.com/LAttila-17/qa-engineering-portfolio/actions/workflows/playwright-report.yml)

## What is tested

14 tests in three groups.

UI tests on the demo shop:
- Login: valid user, wrong username, wrong password, missing username, missing password
- Inventory: the six products with their names and prices
- Cart: add two items, check the badge, remove them one by one
- Checkout: the three required fields one by one, then the order summary and the finished order
- Menu: the About page and logout

API tests on the mock API:
- Login: a valid user gets a token; random wrong credentials get 401 and an error message
- Posts: create, read, update and delete with a bearer token, then check that the post is gone

One end-to-end test checks every API step in the browser:

*API create → UI check → API update → UI check → API delete → UI check*

The test sets up its data through the API, which is faster and more stable than clicking through the UI, and uses the browser only for what a user would see. The report keeps a screenshot of the page after the update.

![The posts page after the API update](../../docs/images/playwright_e2e_post.png)

## Structure

| Folder | What is in it |
|---|---|
| `pages/` | Page objects for the demo shop and its header |
| `clients/` | API client functions (login, posts) |
| `utils/` | API context and shared assertions |
| `test-data/` | Users and the expected error messages |
| `tests/UI`, `tests/API`, `tests/E2E` | The specs |

The API tests use random titles, contents and wrong credentials (faker), so a test does not depend on fixed values.

## CI

- **Playwright Tests** runs every spec on every push and pull request (Chromium) and keeps the HTML report as an artifact for 30 days.
- **Publish Playwright Report** runs the specs on every push to `main`, or by hand from the [Actions tab](https://github.com/LAttila-17/qa-engineering-portfolio/actions/workflows/playwright-report.yml), and publishes the report to GitHub Pages together with the mobile game results page.

On CI a failed test is retried twice, and a trace is recorded on the first retry.

## Known limitations

- The tests run with one worker. The API and end-to-end tests share the mock API's in-memory data, and the end-to-end test resets it. In a parallel trial (4 workers, every API and end-to-end test six times) 2 of the 6 end-to-end runs failed: another test's reset cleared the login tokens, the page could no longer load the posts, and it kept showing the deleted one.
- The UI tests depend on a public demo site. If the site changes or is down, they fail for reasons outside this code.
- API responses are checked by status code and key fields, not against a schema.

## Run locally

Node.js 20 or later.

```bash
cd mock-api
npm ci
cd ../automation/playwright
npm ci
npx playwright install chromium
npx playwright test
npx playwright show-report
```

Playwright starts the mock API on port 3001 before the tests.

![Playwright HTML report](../../docs/images/Playwright-report.jpg)
