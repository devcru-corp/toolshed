# toolshed

Source for [toolshed.devcru.org](https://toolshed.devcru.org): a one-page
public catalog of small tools devcru builds. Free to use, no warranty, no
support commitment.

Plain static HTML and CSS. No framework, no build step, no npm. What's in
this repo is exactly what GitHub Pages serves.

| File           | What it is                                       |
| -------------- | ------------------------------------------------ |
| `index.html`   | The catalog page                                 |
| `install.html` | Install guide: unsigned-app click-paths per OS   |
| `style.css`    | All styling                                      |
| `CNAME`        | Custom domain for Pages (`toolshed.devcru.org`)  |
| `.nojekyll`    | Stops Pages from running Jekyll                  |
| `plans/`       | Briefs and planning notes (not part of the site) |

## Adding a tool

1. Open `index.html` and find the `TOOL LIST` comment inside `<main>`.
2. Copy one whole `<li>…</li>` block and paste it at the end of the list.
3. Edit the name, tags, description and the two links:
   - **Get it**: prefer `https://github.com/<owner>/<repo>/releases/latest`
     so the link never goes stale.
   - **Source**: the repo root.
4. Pick a status tag: `tag-active` (maintained), `tag-seed` (early, rough)
   or `tag-reference` (as-is, e.g. "not production-hardened").
5. Open `index.html` in a browser to check it, then run
   `npx prettier --write .` before committing.

## Links still to swap

None. Both launch tools have releases (2026-12-12):

- JiffyDiffy: v1.2.0 binaries, **Get it** → `/releases/latest`.
- Lockbox: source release v1.1.0. **Get it** points at the build
  walkthrough (`README.md#install` on master), because lockbox is
  build-it-yourself by design; the release page carries the same link.

## Hosting

GitHub Pages and the custom domain are admin-managed. Don't change Pages
settings, DNS or add CI workflows here; ask a repo admin.
