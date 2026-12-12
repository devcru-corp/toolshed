# Brief: scaffold the Toolshed static site

**For:** Claude (scaffolding) · **Requested by:** mads · **Written by:** Moldy (repo admin, handles Pages plumbing after)
**Repo:** `devcru-corp/toolshed` · **Hosting:** GitHub Pages, free tier, public repo
**Domain:** `toolshed.devcru.org` (mads is creating the CNAME → `devcru-corp.github.io`)

## What this is

A public download catalog for the tools we build. One page, a list of tools,
each with a short description and a link to get it. The audience is strangers
on the internet who want a small useful tool. The thesis: we publish seeds,
finished-enough tools and reference artifacts, with no support commitment.

## Hard constraints (do not violate)

- **Dead simple. No framework, no build step, no npm, no bundler.** Plain
  static HTML + CSS, optionally a little vanilla JS. What's in the repo is
  what Pages serves.
- No external CDN dependencies (no web fonts, no JS libraries). System font
  stack is fine.
- Mobile-friendly, readable, fast. One page.
- Do NOT enable/configure GitHub Pages itself, do NOT touch DNS, do NOT add
  CI workflows. Moldy handles the Pages settings after the scaffold lands.

## Deliverables

1. `index.html` — the catalog page.
2. `style.css` — the styling (inline in HTML is acceptable if simpler).
3. `CNAME` — exactly one line: `toolshed.devcru.org`
4. `.nojekyll` — empty file, keeps Pages from running Jekyll.
5. `README.md` — what this repo is, how to add a tool (point at the exact
   place to edit), and a note that Pages/Domain settings are admin-managed.

## Catalog content (launch set)

Two entries for now. Design the entry layout so adding a third is copy-paste.

### JiffyDiffy

- Repo: `https://github.com/unprofessional/jiffydiffy`
- Get it: `https://github.com/unprofessional/jiffydiffy/releases/latest`
- One-liner: fast side-by-side text diff with word-level highlighting.
  Desktop app (Tauri), paste two texts, see the differences.
- Status: active, tested.

### Lockbox

- Repo: `https://github.com/unprofessional/lockbox`
- Get it: `https://github.com/unprofessional/lockbox/releases/latest`
  (if no releases exist yet, link the repo root instead; check first)
- One-liner: client-side password generator. Zero network, everything
  happens in your browser. (Verify against the repo README before writing
  the final copy; adjust the description to what it actually is.)

### Coming later (do not build yet, just leave room)

- Jenkins MFA plugin (`unprofessional/devcru-jenkins-mfa`) — will be listed
  as an as-is reference artifact with a "not production-hardened" label.
- Entry layout should make adding it trivial.

## Link rules

- Prefer `.../releases/latest` URLs so links never go stale when new
  versions ship. If a repo has no releases yet, link the repo root and note
  it in the README so we remember to swap it later.
- All links open in the same tab is fine; `rel="noopener"` on any
  `target="_blank"`.

## Taste

Clean and a little bit of personality. It's a toolshed, not a SaaS landing
page. No hero section, no testimonials, no newsletter signup. A header, the
tool list, a small footer ("built by devcru, free to use, no warranty").
Dark or light, your call, just make it look intentional.

## Verify before pushing

- Open `index.html` locally in a browser (file:// is fine), check layout at
  phone width and desktop width.
- Click every link.
- Confirm `CNAME` and `.nojekyll` exist at repo root.
- `npx prettier --write .` before committing (repo convention).

## Out of scope

Analytics, cookies, tracking, contact forms, search, theming toggles,
build tooling, tests for static HTML. If it feels like a product website,
you've gone too far.
