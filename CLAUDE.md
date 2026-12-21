# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm test` — run all tests (`playwright test`) on the chromium and webkit projects
- `npm run test:headed` — run headed
- `npm run report` — open the HTML report
- Single file: `npx playwright test tests/sauce-upgrade-fixture.spec.ts`
- Single test / project: `npx playwright test -g "login success" --project=chromium`

No lint or build step. TypeScript is run directly by Playwright.

## Architecture

A Playwright Test suite against https://www.saucedemo.com (`baseURL` set in `playwright.config.ts`, so page objects use `goto('/')`). The config sets `testIdAttribute: 'data-test'`, so `getByTestId(...)` maps to saucedemo's `data-test` attributes.

The `tests/` files show three successive styles of the same flows:
1. `example.spec.ts`, `checkout.spec.ts`, `sauce.spec.ts` — raw locators / inline helpers, hard-coded URLs.
2. `sauce-upgrade.spec.ts` — page objects (`pages/*.ts`) instantiated manually in `beforeEach`.
3. `sauce-upgrade-fixture.spec.ts` — the target style: imports `test`, `expect`, and `users` from `fixtures/base.ts`, which extends Playwright's `test` with fixtures that provide each page object (`loginPage`, `inventoryPage`, `cartPage`, `checkoutPage`).

New tests should use the fixture style and put selectors and actions in `pages/`.

## Known issues (in `fixtures/base.ts`)

- `loggedInPage` fixture is not declared in the `MyFixtures` type, and its `goto`, `login`, and `expectLoaded` calls are not awaited. This is probably why `test-results/` has failures for the "checkout flow" and "login success" tests. Fix both when touching it.
- Same missing `await` on `loginPage.goto()` in `tests/sauce-upgrade.spec.ts` `beforeEach`.
