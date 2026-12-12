# Phase 3 — artifact verification (2026-12-12)

Source: draft prerelease `v1.2.0-rc.2` on unprofessional/jiffydiffy,
built by CI from PR #10 head 42c8249 (merged to develop as f811c49).
All five artifacts downloaded fresh and inspected on yharnam.
Local evidence: `~/dev/jiffydiffy/scratch/rc2-verify/` (screenshots,
extracted bundles, smoke log).

## Linux — AppImage: SMOKE-TESTED, PASS

- `JiffyDiffy_1.2.0_amd64.AppImage` (82 MB), ELF x86-64 runtime.
- Extracted with `--appimage-extract` (no fuse needed).
- Bundles its own `libwebkit2gtk-4.1.so.0` + `libgtk-3.so.0`; `ldd`
  resolves everything, no missing libs (host has no webkit installed,
  so this proves self-containment).
- Launched under a fresh Xvfb display: process stayed alive, window
  `JiffyDiffy` (800x600) created, zero errors in the smoke log.
- Screenshot confirms the real UI rendered: Coder/Writer toggle,
  +0/-0/0 stats, similarity %, S/M/L sizes, both editor panes with
  line numbers, Reset + Run Diff buttons, sidebar.
- What was exercised: launch + full UI render. Diff execution was NOT
  exercised through the GUI (engine already covered by 57 unit tests
  - CI on the merged head).

## Linux — deb: STRUCTURE-CHECKED, not run

- `jiffy-diffy` 1.2.0 amd64; Depends `libwebkit2gtk-4.1-0, libgtk-3-0`.
- Layout correct: `/usr/bin/jiffydiffy`, `.desktop` entry, icons.
- Not installed on yharnam: host lacks the webkit dependency and the
  AppImage already covers the runtime smoke. On a desktop Ubuntu the
  deps pull in automatically via apt.

## macOS — universal dmg: STRUCTURE-CHECKED, untested by human hands

- HFS+ volume with `JiffyDiffy.app`, `Applications` symlink, volume icon.
- `Contents/Info.plist`: version 1.2.0, identifier `com.power.jiffydiffy`,
  `LSMinimumSystemVersion` 12.0, icon wired.
- Main binary: **Mach-O universal, x86_64 + arm64** (one dmg, both archs).
- Unsigned by design; Gatekeeper click-path goes in install.html (phase 4).
- Real launch test = the macbook favor, later.

## Windows — NSIS exe + MSI: STRUCTURE-CHECKED, untested by human hands

- `JiffyDiffy_1.2.0_x64-setup.exe`: NSIS-3 Unicode installer, contains
  `jiffydiffy.exe` + tauri utils plugin + uninstaller.
- `JiffyDiffy_1.2.0_x64_en-US.msi`: WiX 3.14, x64 template, embedded
  cab with the same app binary.
- Both payloads: **PE32+ GUI x86-64**, 9,085,952 bytes.
- Hashes differ by exactly TWO bytes at one offset: the embedded
  installer-type marker reads `MSI` in the msi payload and `NSS` in
  the nsis payload. Deliberate tauri bundler patch, same binary
  otherwise. Not a corruption.
- Unsigned by design; SmartScreen click-path goes in install.html.

## Housekeeping done alongside

- PR #10 merged (squash f811c49 into develop, the default branch;
  feature branch deleted). Local clone synced.
- Toolshed HTTPS: cert is live (https serves the catalog, title
  verified). `https_enforced` flipped to true via the Pages API.
  The overnight auto-check cron chain kept dying on its delivery
  step; retired it (job removed) since enforcement is now done.

## Verdict

All five artifacts are structurally sound and version-consistent
(1.2.0 everywhere). Linux is genuinely smoke-tested with a rendered
UI. Mac/Windows are honest "built by CI, untested by human hands"
until someone clicks them. No blockers for phase 4.

## Addendum 2026-12-12 ~15:23 EST: macOS HUMAN-VERIFIED

mads ran the mac smoke on his Ventura Apple-silicon macbook:
dmg install, the Gatekeeper double-click wall (Eject/Cancel variant),
the right-click Open confirmation with the Open button, then a live
word-level diff (brown→sly, over→above, added line) with correct
hunk rendering. Screenshot: ../assets/mac-smoke.png. His two dialog
shots are now the guide's macOS figures (assets/gatekeeper-dialog.png,
assets/gatekeeper-confirm.png). Public labels updated: install.html
note + v1.2.0 release notes now say macOS human-verified; Windows
remains CI-built-untested.

Open question from the same screenshot: the hunk-hover ghost preview
tinted the deleted word in the original editor but no green twin was
visible in the new editor. Code path: App.tsx onHoverHunk sets both
ghostA and ghostB. Asked mads to re-hover and watch both panes; if
the asymmetry reproduces it's a real bug to chase.

## Addendum: v1.2.1 patch release (2026-12-12, ~16:30-16:55 EST)

Two fixes from the v1.2.0 mac smoke, both Claude-reviewed (browser-measured)
and merged to develop: #11 ghost band geometry (511aab9), #12 language
picker w/ Plain Text default (8a948b4).

Release cut via the new repeatable pipeline `scripts/release.mjs`
(commit d562ab8): bump 3 version fields + Cargo.lock, local test gate,
commit+tag+push, wait release.yml, publish draft with notes, verify.

- Tag v1.2.1 at cc04243; CI run 49028129183 green.
- Published: 5 artifacts, all named 1.2.1; releases/latest -> v1.2.1;
  AppImage download URL 200 (verified fresh via curl 16:56 EST).
- Script bug found+fixed post-run: verify step read
  asset.browser_download_url which gh's asset json omits -> curl with
  empty URL crashed AFTER publish; release itself was fine. Fix builds
  the download URL from tag+name.
- Honesty labels: CI-built; mac human smoke passed on v1.2.0 (same install
  path), 1.2.1 re-smoke pending; Windows CI-built untested.
- install.html filenames bumped 1.2.0 -> 1.2.1 (8 references).

### 1.2.1 mac re-smoke: PASSED (mads, 2026-12-12 ~17:06 EST)

Human eyes on his Ventura Apple-silicon macbook: ghost bands snug on the
hovered hunk's lines in both panes, prose plain (Plain Text default),
picker live in the toolbar, word red/green confined to the hunk panel.
Receipt: `assets/mac-smoke-1.2.1.png`. Release notes verification line
flipped to mac-passed on 1.2.1 via gh release edit. Windows remains the
only CI-built-untested platform.
