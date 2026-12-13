// Copy buttons for code blocks. No dependencies, no build step.
// Wraps every <pre> in a .codeblock and adds a small button in its top-right
// corner that copies the block's text to the clipboard.
(() => {
  const blocks = document.querySelectorAll("pre");
  if (!blocks.length) return;

  const ICON_COPY =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  const ICON_DONE =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  // navigator.clipboard needs a secure context; fall back for anything else.
  // navigator.clipboard can refuse (insecure context, unfocused page);
  // fall back to the older execCommand path when it does.
  const fallbackCopy = (text) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("copy failed");
  };
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      fallbackCopy(text);
    }
  };

  blocks.forEach((pre) => {
    const wrap = document.createElement("div");
    wrap.className = "codeblock";
    pre.before(wrap);
    wrap.append(pre);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.innerHTML = ICON_COPY;
    btn.setAttribute("aria-label", "Copy to clipboard");
    btn.title = "Copy";
    wrap.append(btn);

    let timer;
    btn.addEventListener("click", async () => {
      clearTimeout(timer);
      try {
        await copyText(pre.innerText.replace(/\n$/, ""));
        btn.innerHTML = ICON_DONE;
        btn.classList.add("copied");
        btn.setAttribute("aria-label", "Copied");
        btn.title = "Copied";
      } catch {
        btn.title = "Copy failed: select the text instead";
      }
      timer = setTimeout(() => {
        btn.innerHTML = ICON_COPY;
        btn.classList.remove("copied");
        btn.setAttribute("aria-label", "Copy to clipboard");
        btn.title = "Copy";
      }, 1500);
    });
  });
})();
