# Luftborn Automation Task

Playwright end-to-end automation test for searching a product on the target website and validating the results.

## Setup

```bash
npm install
npx playwright install chrome
```

## Run the tests

```bash
npx playwright test
```

To view the HTML report:

```bash
npx playwright show-report
```

## Project structure

- `tests/` - Playwright test cases
- `pages/` - Page Object classes
- `fixtures/` - Custom Playwright fixtures
- `data/` - Test data and configuration