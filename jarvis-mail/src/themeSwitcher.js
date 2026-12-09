/* Makes the "Application Theme" dropdown in Settings actually switch the whole app.
   Works without editing Settings.jsx. Import it once in main.jsx. */

const KEY = "mailify_theme";            // "dark" | "light"
const root = document.documentElement;

const getSaved = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};

export function applyTheme(theme) {
  const t = theme === "light" ? "light" : "dark";
  root.setAttribute("data-theme", t);
  try { localStorage.setItem(KEY, t); } catch { /* ignore */ }
}

// apply immediately (before React renders) so there is no flash
applyTheme(getSaved() || "dark");

/* ---------- find the theme dropdown on the Settings page ---------- */
const isThemeSelect = (el) =>
  el instanceof HTMLSelectElement &&
  [...el.options].some((o) => /light/i.test(o.text)) &&
  [...el.options].some((o) => /dark/i.test(o.text));

const themeOf = (sel) =>
  /light/i.test(sel.options[sel.selectedIndex]?.text || "") ? "light" : "dark";

// 1) user picks a theme -> apply instantly
document.addEventListener("change", (e) => {
  if (isThemeSelect(e.target)) applyTheme(themeOf(e.target));
});

// 2) Save / Reset buttons change the select through React state -> re-read it
document.addEventListener("click", (e) => {
  if (!e.target.closest?.("button")) return;
  setTimeout(() => {
    const sel = [...document.querySelectorAll("select")].find(isThemeSelect);
    if (sel) applyTheme(themeOf(sel));
  }, 120);
});

// 3) when the Settings page opens, show the theme that is really active
const nativeSetter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set;
const seen = new WeakSet();

const syncSelect = (sel) => {
  const want = getSaved() || "dark";
  const opt = [...sel.options].find((o) =>
    want === "light" ? /light/i.test(o.text) : /dark/i.test(o.text)
  );
  if (opt && sel.value !== opt.value) {
    nativeSetter.call(sel, opt.value);                       // bypass React's value tracker
    sel.dispatchEvent(new Event("change", { bubbles: true })); // let React update its state
  }
};

const scan = () => {
  document.querySelectorAll("select").forEach((sel) => {
    if (!seen.has(sel) && isThemeSelect(sel)) {
      seen.add(sel);
      syncSelect(sel);
    }
  });
};

new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
scan();