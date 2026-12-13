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
  // 60-requests-per-hour allowance for anonymous visitors. A failed lookup
  // (rate limit, offline) is remembered for 5 minutes, so reloads during an
  // outage don't keep retrying. Pages left open re-check once the hour is up.
  const CACHE_MS = 60 * 60 * 1000;
  const FAIL_MS = 5 * 60 * 1000;
  const TICK_MS = 60 * 1000;
  const current = {};
  const inFlight = new Set();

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

  // sessionStorage can throw (privacy modes, quota): treat that as "no cache".
  const store = {
    get(name) {
      try {
        return JSON.parse(sessionStorage.getItem(`toolshed:${name}`));
      } catch {
        return null;
      }
    },
    set(name, value) {
      try {
        sessionStorage.setItem(`toolshed:${name}`, JSON.stringify(value));
      } catch {}
    },
  };
  const isFresh = (entry, ms) => entry && Date.now() - entry.fetched < ms;

  const refresh = async (key) => {
    const tool = RELEASES[key];
    if (!tool || inFlight.has(key)) return;
    if (isFresh(store.get(key), CACHE_MS)) return;
    if (isFresh(store.get(`${key}:failed`), FAIL_MS)) return;
    inFlight.add(key);
    try {
      const res = await fetch(
        `https://api.github.com/repos/${tool.repo}/releases/latest`,
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data.tag_name || !data.published_at) throw new Error("bad data");
      current[key] = { tag: data.tag_name, published: data.published_at };
      store.set(key, { ...current[key], fetched: Date.now() });
      render(key);
    } catch {
      // Keep whatever is on screen (last good answer or the fallback).
      store.set(`${key}:failed`, { fetched: Date.now() });
    } finally {
      inFlight.delete(key);
    }
  };

  const used = new Set(
    [...document.querySelectorAll("[data-version], [data-release]")]
      .map((el) => el.dataset.version || el.dataset.release)
      .filter((key) => RELEASES[key]),
  );

  // Show the last good answer (even if over an hour old) or the fallback
  // straight away, then check GitHub if the cache has run out.
  used.forEach((key) => {
    const cached = store.get(key);
    current[key] = cached?.tag ? cached : RELEASES[key].fallback;
    render(key);
    refresh(key);
  });

  // Every minute: keep "updated 2 minutes ago" honest, and re-check GitHub
  // on a page left open past the hour.
  setInterval(
    () =>
      used.forEach((key) => {
        render(key);
        refresh(key);
      }),
    TICK_MS,
  );
})();
