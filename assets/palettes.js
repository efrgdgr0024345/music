const hexPattern = /^#[0-9a-f]{6}$/i;
const harmonies = {
  analogous: [-30, 30],
  split: [150, 210],
  triadic: [120, 240],
  monochrome: [0, 0],
};

export const colourRoles = [
  ["background", "Canvas", "Page background"],
  ["surface", "Surface", "Dialogs and panels"],
  ["raised", "Raised", "Nested controls"],
  ["text", "Ink", "Headings and body text"],
  ["accent", "Primary", "Actions and selection"],
  ["support", "Supporting", "Creator sections and the player"],
  ["detail", "Detail", "Release cards and community"],
];
export const paletteTokens = [
  ...colourRoles.map(([token]) => token), "line", "muted", "on-accent",
  "creator-surface", "release-surface", "community-surface", "player-surface",
];

function hueOf(hex) {
  const [red, green, blue] = hex.slice(1).match(/../g).map((pair) => parseInt(pair, 16));
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  if (delta < 6) return null;
  if (max === red) return (60 * (green - blue) / delta + 360) % 360;
  if (max === green) return 120 + 60 * (blue - red) / delta;
  return 240 + 60 * (red - green) / delta;
}

function hslHex(hue, saturation, lightness) {
  const amplitude = saturation * Math.min(lightness, 1 - lightness);
  function channel(offset) {
    const position = (offset + hue / 30) % 12;
    const value = lightness - amplitude * Math.max(-1, Math.min(position - 3, 9 - position, 1));
    return Math.round(255 * value).toString(16).padStart(2, "0");
  }
  return "#" + channel(0) + channel(8) + channel(4);
}

export function harmonyColours(seed, harmony) {
  const hue = hueOf(seed);
  if (hue === null) return ["#a9a9a9", "#787878"];
  const [support, detail] = harmonies[harmony] ?? harmonies.split;
  return [
    hslHex((hue + support + 360) % 360, .57, .67),
    hslHex((hue + detail + 360) % 360, .50, harmony === "monochrome" ? .49 : .72),
  ];
}

export function setupPaletteControls(applyColour) {
  const root = document.documentElement;
  const get = (id) => document.getElementById(id);
  const settings = get("personal-settings");
  const seed = get("personal-colour");
  const harmony = get("colour-harmony");
  const roles = ["support", "detail"];
  const inputs = roles.map((role) => get("palette-" + role));
  const status = settings.querySelector("[data-palette-status]");

  function showSeed() {
    get("personal-colour-value").value = seed.value.toUpperCase();
  }

  function sync() {
    const styles = getComputedStyle(root);
    const primary = root.style.getPropertyValue("--custom-colour") || styles.getPropertyValue("--accent").trim();
    if (hexPattern.test(primary)) seed.value = primary;
    harmony.value = root.dataset.harmony || "split";
    for (const [index, role] of roles.entries()) {
      const value = styles.getPropertyValue("--" + role).trim();
      if (hexPattern.test(value)) inputs[index].value = value;
    }
    showSeed();
  }

  seed.addEventListener("input", showSeed);
  get("apply-custom-colour").addEventListener("click", () => applyColour(seed.value, settings, harmony.value));
  get("apply-support-colours").addEventListener("click", () => {
    roles.forEach((role, index) => root.style.setProperty("--" + role, inputs[index].value));
    status.textContent = "Supporting colours applied.";
  });
  get("reset-support-colours").addEventListener("click", () => {
    roles.forEach((role) => root.style.removeProperty("--" + role));
    sync();
    status.textContent = "Supporting colours reset.";
  });
  return sync;
}

export function renderStyleGuide(list, name) {
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const theme = root.dataset.theme || "original";
  name.textContent = theme.charAt(0).toUpperCase() + theme.slice(1);
  list.replaceChildren(...colourRoles.map(([token, title, usage]) => {
    const value = styles.getPropertyValue("--" + token).trim();
    const item = document.createElement("li");
    const swatch = document.createElement("span");
    const label = document.createElement("strong");
    const description = document.createElement("span");
    const code = document.createElement("code");
    swatch.className = "guide-swatch";
    swatch.style.backgroundColor = value;
    swatch.setAttribute("aria-hidden", "true");
    label.textContent = title;
    description.textContent = usage;
    code.textContent = "--" + token;
    code.title = value;
    item.append(swatch, label, description, code);
    return item;
  }));
}
