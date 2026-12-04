# Shared Support Page Template Migration

Status: preparation only. No payment method is enabled by this change.

## Target architecture

The canonical template will live in the separate `Enas31-tech/Support-Page-Template` repository. This project will keep a self-contained, version-pinned copy in `support/` for GitHub Pages deployment. Project content and payment configuration remain local; the page must not fetch its runtime HTML/CSS/JS from the template repository.

## Current verified configuration

`config.js` currently defines three disabled methods:
- Taiwan Pay — Bank of Taiwan
- Taiwan Pay — Chunghwa Post
- JKOPay

All remain disabled. The README states that no verified real QR images are currently supplied. Do not create placeholder QR codes or enable a method until the owner supplies and verifies the official QR and recipient.

## Repository integrity issue to resolve

The current `support/index.html` blob SHA is identical to the root `index.html` blob in `Chrome-Bookmark-Workspace` (`4da346597d0c3bd04299148e69accf12ca73a6d7`). The support file is therefore not the expected standalone support page described by this project's `support/README.md` and `config.js`.

This PR intentionally does not replace that file yet. Before replacement, compare the current Pages deployment, inspect the intended support-page assets and scripts, and confirm the correct standalone page behavior. The large embedded image/data content must not be copied into a new template without confirming its purpose and licensing.

## Required shared template behavior

- Render only methods with `enabled: true`, a non-empty verified recipient label, and a successfully loaded local QR image.
- Never synthesize QR images or infer recipient identities.
- Static-only: no backend, payment API, analytics, trackers, external fonts, or third-party runtime dependencies.
- Preserve the voluntary-support notice and state that free features remain available without payment.
- Keep project return links local and correct under GitHub Pages subpaths.
- Verify responsive layout, keyboard focus, QR readability, relative paths, and the deployed Pages URL.

## Scope boundary

This preparation PR changes documentation only. It does not modify the CEP panel, installer, release assets, Beta.1 package, tags, hashes, or payment configuration.
