import { useEffect } from "react";

const FADE_MS = 1100;

// One shared glow for the whole app. It lives outside the page, so it keeps
// moving between two loading steps and can fade out over the loaded page.
let glow = null;
let users = 0;
let removeTimer = null;

function showGlow() {
  users += 1;
  clearTimeout(removeTimer);
  if (!glow) {
    glow = document.createElement("div");
    glow.className = "loading-glow";
    glow.setAttribute("aria-hidden", "true");
    for (const color of ["pink", "yellow", "blue"]) {
      const light = document.createElement("i");
      light.className = `glow-${color}`;
      glow.append(light);
    }
    document.body.append(glow);
    // Read a size first, so the browser fades in from transparent
    glow.getBoundingClientRect();
  }
  glow.classList.add("is-visible");
}

function hideGlow() {
  users -= 1;
  // Wait a moment: another loading screen may take over straight away
  removeTimer = setTimeout(() => {
    if (users > 0 || !glow) return;
    glow.classList.remove("is-visible");
    removeTimer = setTimeout(() => {
      glow?.remove();
      glow = null;
    }, FADE_MS);
  }, 30);
}

export function LoadingScreen() {
  useEffect(() => {
    showGlow();
    return hideGlow;
  }, []);

  return (
    <div role="status" className="w-full h-screen bg-[var(--color-cream)]">
      <span className="sr-only">Loading…</span>
    </div>
  );
}
