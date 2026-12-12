# Phase 1 recon findings (2026-12-12, read-only audit)

Audited: unprofessional/jiffydiffy @ develop (9698604),
unprofessional/lockbox @ develop (6ee724f) + master/README.

## JiffyDiffy — further along than expected

- **Version 1.2.0, synced** across package.json, tauri.conf.json,
  Cargo.toml. First release should be **v1.2.0**, not v0.1.0.
- **Icons exist** (icns/ico/pngs, even android/ios sets). The suspected
  icon blocker is not a blocker.
- **A release workflow ALREADY exists** (.github/workflows/release.yml)
  but is incomplete:
  - trigger: workflow_dispatch only; tag trigger is commented out
  - matrix: macos-latest + windows-latest, **no linux**
  - mac builds: dmg for arm64 AND intel (two separate builds, not a
    universal binary)
  - windows: NSIS only (msi commented out)
  - output: uploads workflow artifacts, **never creates a GitHub
    release** (no tauri-action / gh-release step)
  - node 20 in release.yml vs engines >=22.18 and test.yml's 22.18
    (mismatch to fix)
  - bundle.targets in tauri.conf.json is ["dmg"] (mac-only default;
    workflow overrides via --bundles, linux targets need adding)
- test.yml (from PR #9) is green and covers both suites.
- **Phase 2 becomes: complete the existing workflow** (add linux runner
  - webkit2gtk-4.1 deps + appimage/deb, enable tag trigger, attach
    artifacts to a draft release, bump node to 22), delivered as a PR.

## Lockbox — binaries would fight its own security model

- Tauri + **Swift Secure Enclave bridge** (src-tauri/swift/
  secure_enclave.swift, compiled by build.rs). Keys are hardware-bound;
  the app is signed locally at build time.
- README is explicit: **"Builds can't be shared."** A copied app is
  blocked by macOS (not notarized) and its updater won't work. The
  in-app updater **builds from the git repo on the user's own Mac**
  (needs git history; master = released branch).
- README already contains a complete build-from-source install
  walkthrough (xcode CLT, rust, node 22, cargo-audit/deny, clone
  master, one command, ~20 min, 15GB disk).
- Version 1.1.0 synced. Icons exist. No CI workflows at all.
- Branches: develop (WIP, default), master (released), main (stale?).
- **Conclusion: a binary release pipeline is the WRONG shape for
  lockbox.** CI-built dmgs would be quarantined, updater-broken, and
  contrary to its documented trust model. Its "release" = a tagged
  source release on master + the existing install walkthrough.
- **Phase 6 reshape:** tag master, cut a GitHub source release (notes +
  install link), catalog "Get it" points at the install walkthrough,
  not binaries. No CI build matrix needed. Mac smoke-test favor still
  applies (build it on the macbook, verify the walkthrough works).

## Plan adjustments needing mads's nod at this checkpoint

1. Phase 5 version: v1.2.0 (repo is already there) instead of v0.1.0.
2. Phase 2 scope: complete existing release.yml, not write from zero.
3. Phase 6: source-release shape for lockbox, no binary pipeline.
4. install.html: jiffydiffy gets the unsigned-binary click paths;
   lockbox gets a pointer to its own (already good) walkthrough.

## Blockers

None for jiffydiffy. Lockbox's only dependency is the macbook favor
for verifying its walkthrough end to end.
