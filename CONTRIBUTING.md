# Contributing to Refik

Thank you for helping improve **Refik: Hajj & Umrah Companion**.

## How to Contribute

1. Fork the repository and create a branch from `main` (e.g., `fix/qibla-calibration` or `feat/dua-search`).
2. Keep changes focused, ad-free, and strictly offline-first (core worship features must never require an internet connection).
3. Run the verification suite before opening a PR:
   ```bash
   npx tsc --noEmit
   npm test
   npm run build
   ```
4. Never commit Android release keystores, `.env.local`, personal data, or compiled APK binaries.

## Reporting Bugs & Suggesting Features

Use the GitHub Issue templates under `.github/ISSUE_TEMPLATE/` and include device/browser details plus reproduction steps.
