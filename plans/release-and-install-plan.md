# Release + install plan (decided with mads, 2026-12-12)

The publish philosophy: **seeds, not supported products.** Tools go out
as-is, free, no warranty, no maintenance commitment. We skip official
stores and code-signing ("fuck the establishment" path) and compensate
with honest, plain-language install instructions.

## Catalog decisions (2026-12-12)

- Launch set: **JiffyDiffy** + **Lockbox** (both Tauri apps).
- **Jenkins MFA plugin**: later, listed as an as-is reference artifact
  labeled "not production-hardened". Canonical repo is
  `unprofessional/devcru-jenkins-mfa` (30 merged PRs, the real build).
  `devcru-corp/jenkins-otp-plugin` is an EMPTY placeholder from 2025-03,
  delete/archive it. Do NOT publish to the Jenkins update center: that
  path triggers CVE/Jira/LTS maintenance obligations we are not taking on.
- **bluebutton2json**: excluded, mads deleting it (work-copied code, IP
  liability, never his).
- Future polish: app icons/logos + GUI screenshots (see future-notes.md).

## Release pipeline (per app repo)

- GitHub Actions release workflow, free on public repos. Tag push (e.g.
  `v0.1.0`) builds artifacts on macos/windows/linux runners via
  `tauri-apps/tauri-action` and attaches them to the GitHub release.
  This also removes any need for local Rust/Tauri toolchains on yharnam.
- Artifacts: macOS .dmg (universal or per-arch), Windows .msi + .exe
  (NSIS), Linux .AppImage + .deb. Unsigned by design.
- Moldy has WRITE on both app repos, sufficient for tags + releases.
  No admin needed.
- After first release: swap catalog "Get it" links to
  `.../releases/latest` (README tracks the swap list).

## Install guide (the unsigned-app tax, documented per OS)

Deliverable: one static `install.html` page on toolshed, three sections,
linked from each tool entry + short version in each release's notes
("unsigned, here's why, here's the guide"). Screenshots of every scary
dialog with the exact click path.

- **macOS (worst):** Gatekeeper rejects unsigned apps ("damaged /
  unidentified developer"). Steps: right-click → Open, or System
  Settings → Privacy & Security → Open Anyway; fallback
  `xattr -cr /Applications/<App>.app` to strip quarantine. Note
  Apple Silicon vs Intel. Notarization costs $99/yr; skipped.
- **Windows:** SmartScreen "Windows protected your PC" → More info →
  Run anyway. Signing certs cost money + reputation buildup; skipped.
- **Linux (chill):** AppImage `chmod +x` and run (some distros need
  `libfuse2`); .deb via `apt install ./pkg.deb`. Tauri v2 needs
  webkit2gtk-4.1 present (default on most desktop distros).

## Status

- [x] Catalog live at toolshed.devcru.org (Pages, HTTPS pending cert)
- [ ] jiffydiffy release workflow + first tagged release
- [ ] install.html guide page
- [ ] lockbox release workflow (check its build config first)
- [ ] link swaps + icons + screenshots
