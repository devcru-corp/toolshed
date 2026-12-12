# Phased release plan (go given 2026-12-12; ALL SIX PHASES DONE 2026-12-12)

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

## Phase 5 — Real release v1.2.0 (jiffydiffy)

Cut v1.2.0 (repo version is already 1.2.0; adjustment approved at phase 1
checkpoint), publish the release (notes: unsigned-by-design + guide
link + per-platform status from phase 3). Swap catalog Get it links to
/releases/latest. Verify the live site + download path end to end.
**Checkpoint:** public release live, catalog pointing at it.

## Phase 6 — Lockbox source release (reshaped, approved)

Lockbox is build-it-yourself by design (Secure Enclave, local signing,
git-rebuild updater; see recon-findings.md). No binary pipeline. Tag
master, cut a GitHub SOURCE release with install-walkthrough link,
point the catalog "Get it" at the walkthrough. Mac smoke-test favor
(mads's macbook) verifies the walkthrough end to end.
**Checkpoint:** lockbox source release live, catalog updated.

## Rules for all phases

- No force-pushes, no history rewrites, no repo setting changes beyond
  what the plan names.
- Prettier before every push; never bypass hooks.
- Two-strike rule on CI failures: same failure twice → stop and report
  with the actual error, no silent third retry.
- Test tags/releases get cleaned up or clearly marked RC; the public
  catalog only ever points at real releases.

## Status + checkpoint log

- [x] Catalog live at toolshed.devcru.org (Pages enabled; HTTPS cert
      landed + enforcement enabled 2026-12-12 ~13:00 EST)
- [x] Phase 1 recon: plans/recon-findings.md; adjustments approved
- [x] Phase 2 checkpoint (2026-12-12 ~03:00 EST): workflow complete as
      PR #10 (feat/release-pipeline, head 42c8249). RC tag v1.2.0-rc.2:
      mac/win/linux builds + release job ALL GREEN. Draft prerelease
      v1.2.0-rc.2 holds 5 artifacts: universal dmg, AppImage, deb,
      NSIS exe, msi. PR #10 awaits review/merge.
      Failure history: rc.1 died on a directory glob in the release step
      (fixed: find -type f + idempotent upload). rc.2 attempt 1 hit a
      transient GitHub artifact-service timeout on mac upload (rerun
      green). rc.1 tag + draft deleted.
- [x] Phase 3 checkpoint (2026-12-12 ~13:00 EST): PR #10 merged
      (squash f811c49 → develop). plans/phase3-verification.md:
      AppImage launch-smoke PASS with rendered-UI screenshot, deb
      structure-checked (deps noted), dmg universal x86_64+arm64 +
      plist 1.2.0 verified, win exe/msi PE32+ x64 verified (2-byte
      installer-marker diff explained). Toolshed https enforcement
      enabled, checker cron retired.
- [x] Phase 4 checkpoint (2026-12-12 ~13:15 EST): install.html live at
      toolshed.devcru.org/install.html (commit ef3fd2f), three OS
      click-path sections + lockbox walkthrough, catalog install-help
      links + header pointer, both pages screenshot-verified.
- [x] Phase 5 checkpoint (2026-12-12 ~13:25 EST): v1.2.0 PUBLIC at
      github.com/unprofessional/jiffydiffy/releases/tag/v1.2.0, all 5
      artifacts, notes carry the unsigned-by-design story + guide link + honest per-platform status. CI run 49008410038 all green.
      releases/latest 302s to v1.2.0, AppImage download URL 200.
      Catalog Get it swapped + live-verified (Pages build 18:25:47Z).
      rc.2 draft + tag deleted (test cleanup per plan rules).
- [x] Phase 6 checkpoint (2026-12-12 ~13:25 EST): lockbox v1.1.0 tag on
      master 0eea5c9, SOURCE release live with walkthrough notes +
      honest tested-config table. Catalog Get it → README#install,
      live-verified. Mac smoke-test favor (mads's macbook) remains a
      later nice-to-have, not a blocker.
- [x] Mac human smoke (2026-12-12 ~15:23 EST): mads verified install +
      Gatekeeper path + word-level diff on Ventura Apple silicon.
      Public labels flipped (install.html note, v1.2.0 release notes).
      Guide gained his two real dialog screenshots. Windows remains
      the only CI-built-untested platform. See phase3-verification.md
      addendum.
- [ ] icons + screenshots (future-notes.md)

## Parked 2026-12-12 ~03:00 EST (mads sleeping)

Resume at phase 3. First moves: review/merge PR #10, download the rc.2
AppImage/deb and smoke on yharnam, structure-check dmg/msi/exe. The RC
draft stays draft until phase 5 decides: publish it or cut clean v1.2.0.

## Resumed + phase 3 done 2026-12-12 ~13:00 EST

Phase 3 complete (see checkpoint log + phase3-verification.md). Next:
phase 4, install.html on toolshed + catalog links. The rc.2 draft
stays draft; phase 5 decides publish-vs-clean-tag.

## All phases done 2026-12-12 ~13:25 EST (mads: "yep, all you")

Phases 4-6 ran in one pass with checkpoint reports. Decision at phase
5: cut clean v1.2.0 on the merged develop head (tree byte-identical
to rc.2's build head, verified with git diff) rather than publishing
the RC. Both apps now have real releases and the catalog points at
them. Remaining nice-to-haves: icons/screenshots refresh
(future-notes.md), mac human smoke test, lockbox cross-platform port
(ideas doc).
