# Future notes (mads, 2026-12-12)

Catalog polish, parked until the apps themselves are ready:

- **Icons/logos per app.** Both JiffyDiffy and Lockbox should have actual app
  icons (repo-side work first: icon assets + app bundling), then the catalog
  entries get the logo next to the name.
- **GUI screenshots.** Each catalog entry gets a screenshot of the app.
  Requires the apps to be in a screenshot-worthy state; JiffyDiffy first
  (it has a working UI), Lockbox when its build is verified.

## Releases (next concrete step)

Neither repo has a release yet; catalog "Get it" links point at repo roots
(tracked in README "Links still to swap"). Moldy has write on both repos,
which is sufficient for tags + releases. Plan: GitHub Actions release
workflows (free on public repos) building per-platform artifacts on tag
push, then swap the catalog links to /releases/latest.
