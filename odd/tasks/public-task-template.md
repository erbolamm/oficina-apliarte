# Public shared task board template

Provide a clean starting point for a shared task board and explain its coordination role in Downloads.

Scope: local implementation and checks in Oficina ApliArte only. Do not use private board contents, modify its card, touch Talent Land, commit, push or publish. Forecast: under 230 authored changed lines, excluding the generated archive.

- [x] TPL-1: Build a reproducible archive from an explicit allowlist: one new Spanish guide and four empty state directories. Verify member names, contents and deterministic bytes.
- [x] TPL-2: Add the coordination explanation and download link to the existing public and local Downloads view. Serve only the explicit archive in the local server and verify both modes without modifying other downloads.

Evidence for TPL-1: two builds produced identical bytes; the archive contains exactly five allowed entries and passes the integrity check.

Evidence for TPL-2: the new test first reproduced the missing download link in three view modes and a 404 for the archive. All 58 Python tests and all 8 JavaScript tests pass; JavaScript syntax and Git whitespace checks pass. Python reports resource-cleanup warnings without failing the suite. The Git index is empty; Talent Land was not modified. Receipt-driven review was already disabled globally.

Next: visual review by Javier. No commit or publication without express authorization.
