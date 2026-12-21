# Playwright Framework

UI (saucedemo), API and e2e (demoqa) tests with Playwright + TypeScript.

## Setup
npm ci
npx playwright install --with-deps
cp .env.example .env   # then fill in the values

## Run
npx playwright test                    # everything
npx playwright test --project=api      # API only
TEST_ENV=qa npx playwright test        # pick an environment

## Structure
pages/ api/clients/ fixtures/ tests/ utils/
