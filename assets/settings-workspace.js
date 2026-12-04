import { selectTracks, tracks } from "./catalogue.js";
import { paletteTokens } from "./palettes.js";
import { previewImage } from "./personalisation.js";

const textStyles = {
  title: { name: "Page title", selector: "main h1", size: [2.65, 8.4, 6.8] },
  section: { name: "Section heading", selector: "main h2", size: [1.65, 4.2, 3.3] },
  card: { name: "Card title", selector: "main h3", size: [1.02, 2.8, 1.58] },
  body: { name: "Body text", selector: "main :is(p, blockquote), .main-nav a", size: [0.86, 1.7, 1.08] },
};
const fonts = {
  inter: "Inter, system-ui, sans-serif",
  georgia: "Georgia, serif",
  system: "system-ui, sans-serif",
  mono: "ui-monospace, monospace",
};
const sizes = [85, 100, 115, 130, 150];
const backgrounds = [
  { name: "Site default" },
  { name: "In the studio", image: new URL("studio.webp", import.meta.url).href },
  ...[
    ["Mixing desk", "console"], ["Record shop", "record-shop"], ["Rehearsal room", "rehearsal"],
  ].map(([name, key]) => ({ name, image: new URL("background-" + key + ".webp", import.meta.url).href, generated: true })),
];

function backgroundCSS(image) {
  return `html:root body { isolation: isolate; }
html:root body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(#d4d4d4e0, #d4d4d4e6), url("${image}") center / cover no-repeat;
}
html:root :is(.section-heading, .discover-tools, .site-footer, .empty-state) {
  --text: #171717;
  --muted: #353535;
  --line: #707070;
  color: var(--text);
}
html:root .search-field { background: #f6f6f6bd; }
html:root .discover-tools :focus-visible,
html:root .discover-tools .search-field:focus-within,
html:root .site-footer :focus-visible { outline-color: #252525; }`;
}

function declarations(style, choice) {
  const rules = [];
  if (choice.colour) rules.push("color: " + choice.colour + " !important");
  if (choice.font) rules.push("font-family: " + fonts[choice.font] + " !important");
  if (choice.size !== 100) {
    const [min, fluid, max] = style.size.map((value) => Math.round(value * choice.size) / 100);
    rules.push(`font-size: clamp(${min}rem, ${fluid}vw, ${max}rem) !important`);
  }
  return rules;
}

export function setupSettingsWorkspace() {
  const get = (id) => document.getElementById(id);
  const settings = get("personal-settings");
  const tabs = [...settings.querySelectorAll("[data-settings-page]")];
  const panels = [...settings.querySelectorAll("[data-settings-panel]")];
  const samples = [...get("text-samples").querySelectorAll("button")];
  const colourInput = get("text-colour");
  const fontInput = get("text-font");
  const sizeInput = get("text-size");
  const styleStatus = get("text-style-status");
  const backgroundOptions = get("settings-backgrounds");
  const backgroundUpload = get("background-photo");
  const backgroundStatus = get("background-photo-status");
  const pickerTip = get("pick-text-tip");
  const cancelPick = get("cancel-text-pick");
  const customCSS = document.createElement("style");
  document.head.append(customCSS);
  const choices = new Map();
  let selected = "title";
  let draftColour;
  let background = backgrounds[0];
  let backgroundRequest = 0;
  let selectingPageText = false;

  function openSection(section) {
    for (const tab of tabs) tab.setAttribute("aria-pressed", String(tab.dataset.settingsPage === section));
    for (const panel of panels) panel.hidden = panel.dataset.settingsPanel !== section;
    settings.querySelector(".listening-content").scrollTop = 0;
  }
  for (const tab of tabs) tab.addEventListener("click", () => openSection(tab.dataset.settingsPage));

  function renderCSS() {
    const rules = [...choices].map(([id, choice]) => {
      const style = textStyles[id];
      return style.selector + " { " + declarations(style, choice).join("; ") + "; }";
    });
    if (background.image) rules.unshift(backgroundCSS(background.image));
    document.documentElement.toggleAttribute("data-page-background", Boolean(background.image));
    get("background-placeholder").hidden = !background.generated;
    customCSS.textContent = rules.join("\n\n");
    for (const sample of samples) {
      const choice = choices.get(sample.dataset.textSample);
      const current = sample.dataset.textSample === selected;
      sample.setAttribute("aria-pressed", String(current));
      sample.style.color = (current && draftColour) || choice?.colour || "";
      sample.style.fontFamily = current ? fonts[fontInput.value] ?? "" : fonts[choice?.font] ?? "";
      const size = current ? Number(sizeInput.value) : choice?.size ?? 100;
      sample.style.fontSize = (.82 * size / 100) + "rem";
    }
    [...backgroundOptions.children].forEach((button, index) => {
      button.setAttribute("aria-pressed", String(backgrounds[index] === background));
    });
  }

  function selectText(id) {
    selected = id;
    const choice = choices.get(id);
    const defaultColour = getComputedStyle(document.documentElement).getPropertyValue("--text").trim();
    colourInput.value = draftColour ?? choice?.colour ?? (/^#[0-9a-f]{6}$/i.test(defaultColour) ? defaultColour : "#f5f5f5");
    fontInput.value = choice?.font ?? "";
    sizeInput.value = String(choice?.size ?? 100);
    styleStatus.textContent = "";
    renderCSS();
  }
  for (const sample of samples) sample.addEventListener("click", () => selectText(sample.dataset.textSample));
  function finishPagePick(id) {
    selectingPageText = false;
    pickerTip.hidden = true;
    delete document.documentElement.dataset.pickText;
    settings.showModal();
    if (id) selectText(id);
    samples.find((sample) => sample.dataset.textSample === selected).focus();
  }
  get("pick-page-text").addEventListener("click", () => {
    settings.close();
    selectingPageText = true;
    document.documentElement.dataset.pickText = "true";
    pickerTip.hidden = false;
    cancelPick.focus({ preventScroll: true });
  });
  cancelPick.addEventListener("click", () => finishPagePick());
  document.addEventListener("keydown", (event) => {
    if (!selectingPageText || event.key !== "Escape") return;
    event.preventDefault();
    finishPagePick();
  });
  document.addEventListener("click", (event) => {
    if (!selectingPageText || pickerTip.contains(event.target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const choice = Object.entries(textStyles).find(([, style]) => event.target.closest(style.selector));
    if (choice) finishPagePick(choice[0]);
  }, { capture: true });
  colourInput.addEventListener("input", () => {
    draftColour = /^#[0-9a-f]{6}$/i.test(colourInput.value) ? colourInput.value : undefined;
    renderCSS();
  });
  fontInput.addEventListener("change", renderCSS);
  sizeInput.addEventListener("change", renderCSS);
  get("apply-text-style").addEventListener("click", () => {
    const choice = {
      colour: draftColour ?? choices.get(selected)?.colour,
      font: Object.hasOwn(fonts, fontInput.value) ? fontInput.value : "",
      size: sizes.includes(Number(sizeInput.value)) ? Number(sizeInput.value) : 100,
    };
    if (declarations(textStyles[selected], choice).length) choices.set(selected, choice);
    else choices.delete(selected);
    draftColour = undefined;
    renderCSS();
    styleStatus.textContent = textStyles[selected].name + " updated across Bandwidth.";
  });
  get("reset-text-style").addEventListener("click", () => {
    choices.delete(selected);
    draftColour = undefined;
    selectText(selected);
    styleStatus.textContent = textStyles[selected].name + " reset.";
  });

  for (const option of backgrounds) {
    const button = document.createElement("button");
    button.type = "button";
    if (option.image) {
      const preview = document.createElement("span");
      preview.className = "background-thumbnail";
      const thumbnail = document.createElement("img");
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      thumbnail.src = option.image;
      preview.append(thumbnail);
      if (option.generated) {
        const label = document.createElement("span");
        label.className = "placeholder-caption";
        label.textContent = "AI created placeholders";
        label.setAttribute("aria-hidden", "true");
        preview.append(label);
      }
      button.append(preview);
    } else {
      const blank = document.createElement("span");
      blank.className = "background-blank";
      button.append(blank);
    }
    button.append(option.name);
    button.addEventListener("click", () => {
      backgroundRequest += 1;
      backgroundUpload.value = "";
      backgroundStatus.textContent = "";
      background = option;
      renderCSS();
    });
    backgroundOptions.append(button);
  }
  backgroundUpload.addEventListener("change", async () => {
    const file = backgroundUpload.files[0];
    if (!file) return;
    const request = ++backgroundRequest;
    try {
      const image = await previewImage(file, { portable: true });
      if (request !== backgroundRequest) return;
      background = { image };
      renderCSS();
      backgroundStatus.textContent = "Your background is active.";
    } catch (error) {
      if (request === backgroundRequest) backgroundStatus.textContent = error.message;
    } finally {
      if (request === backgroundRequest) backgroundUpload.value = "";
    }
  });
  renderCSS();

  get("export-personal-css").addEventListener("click", () => {
    const computed = getComputedStyle(document.documentElement);
    const palette = paletteTokens.map((token) => "  --" + token + ": " + computed.getPropertyValue("--" + token).trim() + ";");
    const source = "/* Your Bandwidth appearance */\nhtml:root, html:root[data-theme] {\n"
      + palette.join("\n") + "\n}\n\n" + customCSS.textContent + "\n";
    const url = URL.createObjectURL(new Blob([source], { type: "text/css" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-bandwidth.css";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  });

  const ranks = [...get("discovery-model").querySelectorAll("button")];
  const search = get("discovery-model-search");
  const results = get("discovery-model-results");
  const maxExposure = Math.max(...tracks.map((track) => track.exposure));
  let balanced = true;
  function showDiscovery() {
    const query = search.value.trim();
    for (const button of ranks) button.setAttribute("aria-pressed", String((button.dataset.discoveryOrder === "balanced") === balanced));
    const sample = selectTracks({ genre: "", query, balance: balanced });
    get("discovery-model-note").textContent = query ? "Direct search results. Recommendation order is bypassed."
      : balanced ? "Tracks with fewer recent opportunities appear first." : "The same tracks appear in their catalogue order.";
    results.replaceChildren(...sample.map((track) => {
      const row = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = track.title;
      const artist = document.createElement("span");
      artist.textContent = track.artist;
      const count = document.createElement("span");
      count.textContent = track.exposure + " sample opportunities";
      const meter = document.createElement("meter");
      meter.max = maxExposure;
      meter.value = track.exposure;
      meter.setAttribute("aria-label", "Sample opportunities for " + track.artist);
      row.append(title, artist, meter, count);
      return row;
    }));
    if (!sample.length) get("discovery-model-note").textContent = "No matching tracks in this example.";
  }
  for (const button of ranks) button.addEventListener("click", () => {
    balanced = button.dataset.discoveryOrder === "balanced";
    showDiscovery();
  });
  search.addEventListener("input", showDiscovery);
  showDiscovery();

  return {
    open() {
      get("settings-interest-slot").append(get("interest-editor"));
      if (!draftColour) selectText(selected);
    },
    reset() {
      choices.clear();
      draftColour = undefined;
      background = backgrounds[0];
      backgroundRequest += 1;
      backgroundStatus.textContent = "";
      backgroundUpload.value = "";
      balanced = true;
      search.value = "";
      showDiscovery();
      selectText("title");
      openSection("appearance");
    },
  };
}
