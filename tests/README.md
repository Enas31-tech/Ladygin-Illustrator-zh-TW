# Panel test
Requires Python, Playwright, Chromium. Run `python tests/panel_test.py` on a machine permitting local file navigation. Browser test not executed successfully in the build environment (administrator policy).

Run `node tests/host_mock_test.js` for host mock validation; does not test Illustrator.

## First-publication checks
`python tests/release_check.py` checks 38 payload hashes, script mapping, version and required files. `node tests/support_mock_test.js` simulates the disabled, missing-asset and local-image callback states, without any real QR or network requests. These are not browser/Illustrator/Windows integration tests. Browser navigation was blocked by the environment policy; no visual QA or real payment test is claimed.
