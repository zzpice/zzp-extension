const theme = matchMedia("(prefers-color-scheme: dark)");
const tone = document.querySelector<HTMLButtonElement>("#tone")!;
function applyTone(value = localStorage.getItem("tone")) {
  const dark = value ? value === "dark" : theme.matches;
  document.documentElement.dataset.tone = dark ? "dark" : "light";
  tone.setAttribute("aria-label", dark ? "切换浅色" : "切换深色");
}
applyTone();
theme.onchange = () => applyTone();
window.addEventListener("storage", () => applyTone());
tone.onclick = () => {
  const value =
    document.documentElement.dataset.tone === "dark" ? "light" : "dark";
  if ((value === "dark") === theme.matches) localStorage.removeItem("tone");
  else localStorage.setItem("tone", value);
  applyTone();
};

function welcome() {
  const date = new Date(),
    h = date.getHours();
  document.querySelector("h1")!.textContent =
    h < 5
      ? "夜深了"
      : h < 11
        ? "早上好"
        : h < 14
          ? "中午好"
          : h < 18
            ? "下午好"
            : "晚上好";
  document.querySelector("time")!.textContent =
    date.toLocaleDateString("zh-CN", { month: "long", day: "numeric" }) +
    " · " +
    date.toLocaleDateString("zh-CN", { weekday: "long" });
}
welcome();
document.addEventListener("visibilitychange", welcome);

const input = document.querySelector("input")!;
const clear = document.querySelector<HTMLButtonElement>("#clear")!;
const sites = document.querySelector<HTMLElement>(".pins")!;
const pins = [...sites.querySelectorAll("a")];
const error = document.querySelector("p")!;
function filter() {
  error.hidden = true;
  clear.hidden = !input.value;
  const key = input.value.trim().toLowerCase();
  for (const pin of pins)
    pin.hidden = !(
      pin.textContent.toLowerCase().includes(key) || pin.hostname.includes(key)
    );
}
function resetSearch() {
  input.value = "";
  filter();
  input.focus();
}
clear.onclick = resetSearch;
input.oninput = filter;
sites.onkeydown = (event) => {
  if (event.isComposing) return;
  if (event.key === "Escape") resetSearch();
  if (event.key === "ArrowUp") {
    event.preventDefault();
    input.focus();
  }
};
input.onkeydown = (event) => {
  if (event.isComposing) return;
  if (event.key === "Escape") resetSearch();
  if (event.key === "ArrowDown") {
    event.preventDefault();
    pins.find((p) => !p.hidden)?.focus();
  }
};
document.querySelector("form")!.onsubmit = async (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return input.focus();
  try {
    await browser.search.query({ text, disposition: "CURRENT_TAB" });
  } catch {
    error.hidden = false;
  }
};
