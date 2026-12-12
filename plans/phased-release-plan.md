# Phased release plan (awaiting mads's go, 2026-12-12)

Each phase ends with a checkpoint report to mads. No phase starts until the
previous one's checkpoint is reported; mads can redirect or pause at any
checkpoint. Scope: jiffydiffy first, lockbox second.

## Phase 1 — Recon (read-only)

Audit both app repos' build setups: tauri.conf.json, Cargo.toml,
package.json, icon assets, bundle targets, version sync, lockbox's
mac-only assumptions. Output: findings note in this repo
(plans/recon-findings.md) listing what exists, what's missing, and any
blockers (e.g. Tauri requires icon files to bundle).
**Checkpoint:** findings + blocker list. Zero changes to app repos.

## Phase 2 — Release workflow, jiffydiffy (test tags only)

Write .github/workflows/release.yml: v* tag push → tauri-action matrix
(macos universal, windows msi+nsis, linux appimage+deb) → draft release
with artifacts. Delivered as a PR on jiffydiffy. Fire v0.1.0-rc.1 test
tag, iterate on CI failures until the matrix is green.
**Checkpoint:** green matrix + draft RC release with real artifacts,
workflow PR ready for review. Nothing public yet.

## Phase 3 — Artifact verification

Linux: download the AppImage/deb, extract, launch-smoke on yharnam,
record what was actually exercised. macOS/Windows: structure-check
(bundle layout, binary arch, metadata) and label "built by CI, untested
by human hands". Mac smoke test on mads's macbook is a later favor, not
a blocker.
**Checkpoint:** verification report with honest per-platform status.

## Phase 4 — Install guide + catalog wiring

Write toolshed/install.html: three OS sections with exact click-paths
for the unsigned-app dialogs (Gatekeeper/xattr, SmartScreen, AppImage
chmod/fuse). Text-first; real dialog screenshots added later when
available (mac via macbook). Link it from each catalog entry.
**Checkpoint:** guide live on toolshed.devcru.org.

## Phase 5 — Real release v0.1.0 (jiffydiffy)

Cut v0.1.0, publish the release (notes: unsigned-by-design + guide
link + per-platform status from phase 3). Swap catalog Get it links to
/releases/latest. Verify the live site + download path end to end.
**Checkpoint:** public release live, catalog pointing at it.

## Phase 6 — Lockbox repeat

Same 2→5 pattern for lockbox, adjusted for its build config (mac-first).
Mac smoke-test favor from mads/macbook requested here if not earlier.
**Checkpoint:** lockbox release live, catalog updated.

## Rules for all phases

- No force-pushes, no history rewrites, no repo setting changes beyond
  what the plan names.
- Prettier before every push; never bypass hooks.
- Two-strike rule on CI failures: same failure twice → stop and report
  with the actual error, no silent third retry.
- Test tags/releases get cleaned up or clearly marked RC; the public
  catalog only ever points at real releases.
