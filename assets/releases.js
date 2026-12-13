// Release versions for the catalog and the install guide.
// No dependencies, no build step.
//
// THIS FILE IS THE ONLY PLACE VERSIONS LIVE. The HTML never contains a version
// number; it holds placeholders that this script fills in:
//
//   <span data-version="jiffydiffy">x.y.z</span>
//       -> the version without the "v", e.g. 1.3.0 (for filenames)
//   <p class="release" data-release="jiffydiffy" hidden></p>
//       -> "v1.3.0 · updated 2 hours ago"
//
// The live values come from GitHub's public "latest release" API when the
// page opens. `fallback` below is shown first, and stays if GitHub can't be
// reached (offline, rate-limited). Bump it when you ship, but a stale
// fallback is only ever seen when the live lookup fails.
const RELEASES = {
  jiffydiffy: {
    repo: "unprofessional/jiffydiffy",
    fallback: { tag: "v1.3.0", published: "2026-12-13T19:43:20Z" },
  },
  lockbox: {
    repo: "unprofessional/lockbox",
    fallback: { tag: "v1.1.0", published: "2026-12-12T18:12:20Z" },
  },
};

(() => {
  // Cache live answers for an hour per tab, so reloads don't spend GitHub's
  // 60-requests-per-hour allowance for anonymous visitors.
  const CACHE_MS = 60 * 60 * 1000;
  const current = {};

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const UNITS = [
    ["year", 365 * 24 * 3600],
    ["month", 30 * 24 * 3600],
    ["week", 7 * 24 * 3600],
    ["day", 24 * 3600],
    ["hour", 3600],
    ["minute", 60],
  ];
  const ago = (iso) => {
    const secs = (Date.parse(iso) - Date.now()) / 1000;
    if (Math.abs(secs) < 60) return "just now";
    for (const [unit, size] of UNITS) {
      if (Math.abs(secs) >= size)
        return rtf.format(Math.round(secs / size), unit);
    }
    return "just now";
  };
  const fullDate = (iso) =>
    new Date(iso).toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "UTC",
    }) + " UTC";

  const render = (key) => {
    const rel = current[key];
    if (!rel) return;
    const version = rel.tag.replace(/^v/, "");
    document
      .querySelectorAll(`[data-version="${key}"]`)
      .forEach((el) => (el.textContent = version));
    document.querySelectorAll(`[data-release="${key}"]`).forEach((el) => {
      const time = document.createElement("time");
      time.dateTime = rel.published;
      time.title = fullDate(rel.published);
      time.textContent = ago(rel.published);
      el.replaceChildren(`${rel.tag} · updated `, time);
      el.hidden = false;
    });
  };

  const readCache = (key) => {
    try {
      const hit = JSON.parse(sessionStorage.getItem(`toolshed:${key}`));
      if (hit && Date.now() - hit.fetched < CACHE_MS) return hit;
    } catch {}
    return null;
  };
  const writeCache = (key, rel) => {
    try {
      sessionStorage.setItem(
        `toolshed:${key}`,
        JSON.stringify({ ...rel, fetched: Date.now() }),
      );
    } catch {}
  };

  const used = new Set(
    [...document.querySelectorAll("[data-version], [data-release]")].map(
      (el) => el.dataset.version || el.dataset.release,
    ),
  );

  used.forEach(async (key) => {
    const tool = RELEASES[key];
    if (!tool) return;
    current[key] = readCache(key) || tool.fallback;
    render(key);
    if (readCache(key)) return;
    try {
      const res = await fetch(
        `https://api.github.com/repos/${tool.repo}/releases/latest`,
      );
      if (!res.ok) return;
      const data = await res.json();
      if (!data.tag_name || !data.published_at) return;
      current[key] = { tag: data.tag_name, published: data.published_at };
      writeCache(key, current[key]);
      render(key);
    } catch {
      // Offline or blocked: the fallback stays on screen.
    }
  });

  // Keep "updated 2 minutes ago" honest on a page left open.
  setInterval(() => used.forEach(render), 60 * 1000);
})();
