# mp_loader

Stage 2 adds a Playwright browser layer to the CLI skeleton.

## What exists now

- CLI entrypoint with interactive or flag-based input.
- `.env`-driven runtime config.
- Marketplace registry for Wildberries and Ozon.
- Runtime directory preparation for exported PDFs and reports.
- `--dry-run` mode to validate the setup without opening a browser.
- Browser session module for launch, context defaults, and clean shutdown.
- PDF print defaults prepared for the next export step.

## Quick start

1. Install dependencies: `npm install`
2. Install browser runtime once: `npx playwright install chromium`
3. Copy `.env.example` to `.env` and adjust values if needed.
4. Run a dry check: `npm run start:dry -- --marketplace wildberries --query "смартфон"`
5. Run browser layer smoke check: `npm run start -- --marketplace wildberries --query "смартфон"`

## Current limitation

The script now launches a browser session and opens marketplace home page, but does not yet perform search, scrolling, product collection, or PDF file creation.
