# Shared Support Page Template Migration

Status: preparation only. The canonical shared template now exists at `Enas31-tech/Support-Page-Template`, version **1.0.9**. Actual adoption in this repository is deferred because this project has no owner-approved, verified QR assets for its configured payment methods.

## Target architecture

- The canonical static template is maintained in the separate `Enas31-tech/Support-Page-Template` repository.
- When this project is ready, it will keep a self-contained, version-pinned copy under `support/` for GitHub Pages deployment.
- Project-specific copy and return navigation stay in `config.js`; payment configuration and local QR assets stay project-specific.
- The page must not fetch runtime HTML, CSS, JavaScript, or payment images from the template repository.

## Current payment configuration — unchanged

`config.js` currently defines three disabled methods:
- Taiwan Pay — Bank of Taiwan
- Taiwan Pay — Chunghwa Post
- JKOPay

All three remain disabled. No verified real QR images or owner-approved recipient details have been supplied for this project. Do not copy the other project's payment QR assets, create placeholder QR codes, or enable any method until the owner supplies and verifies the correct official QR and recipient for this project.

The fact that the shared template's QR assets were verified for another project does not verify this project's payment destinations.

## Repository integrity issue

The current `support/index.html` blob SHA is identical to the root `index.html` blob in `Chrome-Bookmark-Workspace` (`4da346597d0c3bd04299148e69accf12ca73a6d7`). The support file is therefore not the expected standalone support page described by this project's `support/README.md` and `config.js`.

Do not replace this file as part of this preparation PR. Before replacement, inspect the deployed Pages page, confirm the intended support-page content and assets, and resolve the unexpected file identity. Preserve the CEP panel, installer, release assets, Beta.1 package, tags, and hashes.

## Required behavior for a future integration

- Render only explicitly enabled methods with verified project-specific payment assets.
- Never synthesize QR images or infer recipient identities.
- Static-only: no backend, payment API, analytics, trackers, external fonts, or third-party runtime dependencies.
- Preserve the voluntary-support notice and state that free features remain available without payment.
- Keep project return links local and correct under GitHub Pages subpaths.
- Verify responsive layout, keyboard focus, QR readability, relative paths, and the deployed Pages URL.

## Scope boundary

This PR remains documentation-only. It does not modify `support/index.html`, enable payment methods, alter payment destinations, or change the CEP panel, installer, release assets, Beta.1 package, tags, or hashes. Actual template adoption requires a separate reviewed change after this project's own payment assets and intended page content are verified.
