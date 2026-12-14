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

## Versions

Version numbers live in one place: `assets/releases.js`. The HTML never
contains one.

- When a page opens, the script asks GitHub for each tool's latest release
  and fills in the version line ("v1.3.0 · updated 2 hours ago") and every
  filename in the install guide.
- In the HTML, a version is a placeholder:
  `<span data-version="jiffydiffy">x.y.z</span>`. A version line is
  `<p class="release" data-release="jiffydiffy" hidden></p>`.
- Each tool in `RELEASES` has a `fallback` version, shown until GitHub
  answers and kept if it can't be reached. Bump it when you ship; it only
  shows when the live lookup fails.
- Adding a tool: add an entry to `RELEASES`, then use its key in the
  placeholders above.
- Exception: the install guide's "Honest status" note names the versions
  that were actually smoke-tested. That's a record, not the current version,
  so it stays hand-written.

## Hosting

GitHub Pages and the custom domain are admin-managed. Don't change Pages
settings, DNS or add CI workflows here; ask a repo admin.
