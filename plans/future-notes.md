# Future notes (mads, 2026-12-12)

Catalog polish:

- [x] **Icons/logos per app.** Both repos already ship real icon sets
      (src-tauri/icons). Catalog entries now show the 128px icon next to
      the name (assets/, 2026-12-12).
- [x] **JiffyDiffy GUI screenshot.** Captured from the SHIPPED Linux
      AppImage (rc.2/v1.2.0 binary) driven via X-level input on yharnam:
      real diff, word-level highlighting + hunk view. assets/
      jiffydiffy-screenshot.png, in the catalog entry.
- [ ] **Lockbox GUI screenshot.** Waits on the mac build smoke test
      (mads's macbook); can't build a mac app on linux. Add after that
      favor lands.

## Releases (next concrete step)

Neither repo has a release yet; catalog "Get it" links point at repo roots
(tracked in README "Links still to swap"). Moldy has write on both repos,
which is sufficient for tags + releases. Plan: GitHub Actions release
workflows (free on public repos) building per-platform artifacts on tag
push, then swap the catalog links to /releases/latest.
