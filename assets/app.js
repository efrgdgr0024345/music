import { selectTracks, tracks } from "./catalogue.js";
import { setupListeningInterests } from "./listening-interests.js";
import { setupSignupIntro } from "./signup-intro.js";
import { setupSignupForm } from "./signup-form.js";
import { setupPersonalisation } from "./personalisation.js";
import { setupSettingsWorkspace } from "./settings-workspace.js";
import { harmonyColours, renderStyleGuide, setupPaletteControls } from "./palettes.js";
import { setupCreators } from "./creators.js";

const symbol = "ılIıı";
const palettes = ["Original", "Ocean", "Earth", "Forest", "Sunset", "Electric", "Paper", "Coastal"];
const trackById = new Map(tracks.map((track) => [track.id, track]));
const get = (id) => document.getElementById(id);
const audio = get("audio");
const seek = get("seek");
const volume = get("volume");
const search = get("catalogue-search");
const balance = get("discovery-balance");
const grid = get("tracks");
const toast = get("toast");
const choiceButton = get("choice-button");
const choiceSweep = get("choice-sweep");
const reducedChoiceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const iconUrl = new URL("icons.svg", import.meta.url).href;
const storagePrefix = "bandwidth.demo.v1.";
let toastTimer;
let choiceTimer;
let appearanceRun = 0;
let appearanceTransition;
let queryGenre = "";
let activeTrack = tracks[0];
let queue = tracks.slice(0, 2).map((track) => track.id);

function getPreference(key) {
  try {
    return JSON.parse(localStorage.getItem(storagePrefix + key));
  } catch {
    return null;
  }
}

function setPreference(key, value) {
  try {
    if (value === null) localStorage.removeItem(storagePrefix + key);
    else localStorage.setItem(storagePrefix + key, JSON.stringify(value));
  } catch {
    // Preferences still work in the current tab when storage is unavailable.
  }
}

if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  for (const key of ["appearance", "interests", "saved"]) setPreference(key, null);
  if (!location.hash) {
    const scrollRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.addEventListener("pageshow", () => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
        history.scrollRestoration = scrollRestoration;
      });
    }, { once: true });
  }
}

const clearListeningInterests = setupListeningInterests(
  get("listening"), get("interest-panel"), getPreference("interests"),
  (interests) => setPreference("interests", interests)
);
const startSignupIntro = setupSignupIntro(get("signup-intro"), () => openDialog("listening", { fromIntro: true }));
const personalisation = setupPersonalisation(tracks);
const settingsWorkspace = setupSettingsWorkspace();
const syncPaletteControls = setupPaletteControls(selectAppearance);
const creators = setupCreators(() => openDialog("collaborate"));
function finishSignup() {
  personalisation.complete();
  notify("Signup preview complete.");
}
setupSignupForm(get("signup-final"), finishSignup);

function pickGuestChoiceTheme(previous) {
  const available = palettes
    .map((name) => name.toLowerCase())
    .filter((key) => key !== "original" && key !== "paper" && key !== previous);
  return available[Math.floor(Math.random() * available.length)];
}

let guestChoiceTheme = pickGuestChoiceTheme(getPreference("choice-theme"));
choiceButton.dataset.theme = guestChoiceTheme;
setPreference("choice-theme", guestChoiceTheme);

function pauseGuestChoice() {
  clearTimeout(choiceTimer);
  choiceSweep.hidden = true;
}

function scheduleGuestChoice() {
  pauseGuestChoice();
  if (document.documentElement.dataset.personalised || document.hidden || reducedChoiceMotion.matches
      || !CSS.registerProperty || !CSS.supports("mask-image", "linear-gradient(black, transparent)")) return;

  choiceTimer = setTimeout(() => {
    if (choiceButton.matches(":hover, :focus") || document.querySelector("dialog[open]")) {
      scheduleGuestChoice();
      return;
    }
    const next = pickGuestChoiceTheme(guestChoiceTheme);
    choiceSweep.dataset.theme = next;
    choiceSweep.hidden = false;
    const animation = choiceSweep.getAnimations()[0];
    const commit = () => {
      if (choiceSweep.hidden) return;
      guestChoiceTheme = next;
      choiceButton.dataset.theme = next;
      setPreference("choice-theme", next);
      scheduleGuestChoice();
    };
    if (animation) animation.finished.then(commit, () => {});
    else commit();
  }, 2400);
}

choiceButton.addEventListener("focus", pauseGuestChoice);
choiceButton.addEventListener("blur", scheduleGuestChoice);
choiceButton.addEventListener("pointerenter", pauseGuestChoice);
choiceButton.addEventListener("pointerleave", scheduleGuestChoice);
document.addEventListener("visibilitychange", scheduleGuestChoice);
reducedChoiceMotion.addEventListener("change", scheduleGuestChoice);
scheduleGuestChoice();

const storedTracks = getPreference("saved");
const savedTracks = new Set(Array.isArray(storedTracks) ? storedTracks.filter((id) => trackById.has(id)) : []);

function notify(message) {
  const parent = document.querySelector("dialog[open]") ?? document.body;
  if (toast.parentElement !== parent) parent.append(toast);
  toast.textContent = message;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toast.textContent = ""; }, 3600);
}

function attachIcon(button, icon) {
  button.querySelector("use").setAttribute("href", iconUrl + "#" + icon);
}

function setButtonLabel(button, label) {
  button.setAttribute("aria-label", label);
  button.title = label;
}

function updateCardActions() {
  const playing = !audio.paused && !audio.ended;
  for (const card of grid.querySelectorAll(".release-card")) {
    const track = trackById.get(card.dataset.track);
    const play = card.querySelector(".card-play");
    const save = card.querySelector(".save-button");
    const isPlaying = playing && activeTrack === track;
    attachIcon(play, isPlaying ? "pause" : "play");
    setButtonLabel(play, (isPlaying ? "Pause " : "Play ") + track.title);
    save.setAttribute("aria-pressed", String(savedTracks.has(track.id)));
    setButtonLabel(save, "Save " + track.title);
  }
}

function drawTracks() {
  const displayed = selectTracks({ genre: queryGenre, query: search.value, balance: balance.checked });
  const cards = displayed.map((track) => {
    const card = get("track-card").content.firstElementChild.cloneNode(true);
    card.id = "track-" + track.id;
    card.dataset.track = track.id;
    card.querySelector(".cover").src = track.cover;
    card.querySelector(".cover-genre").textContent = track.genre;
    card.querySelector(".track-title").textContent = track.title;
    const artistLink = card.querySelector(".artist-link");
    artistLink.id = "artist-" + track.artistId;
    artistLink.href = track.artistPage;
    artistLink.textContent = track.artist;
    artistLink.setAttribute("aria-label", track.artist + " demo artist site (opens in a new tab)");
    return card;
  });

  if (cards.length) grid.replaceChildren(...cards);
  else {
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = "No matches. Try another search or genre.";
    grid.replaceChildren(message);
  }

  get("results-status").textContent = displayed.length + (displayed.length === 1 ? " track" : " tracks");
  updateCardActions();
}

function trackListButton(text, action, track, extraClass = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "text-button " + extraClass;
  button.dataset.action = action;
  button.dataset.track = track.id;
  button.textContent = text;
  return button;
}

function drawTrackList(list, ids, isQueue) {
  if (!ids.length) {
    const empty = document.createElement("li");
    empty.className = "muted empty-row";
    empty.textContent = isQueue ? "Add tracks from Discover." : "Save a track from Discover to see it here.";
    list.replaceChildren(empty);
    return;
  }

  const rows = ids.map((id, index) => {
    const track = trackById.get(id);
    const row = document.createElement("li");
    const label = trackListButton(track.title + " · " + track.artist, "play-from-list", track, "track-row-title");
    if (activeTrack === track) label.setAttribute("aria-current", "true");
    const controls = document.createElement("div");
    controls.className = "track-row-buttons";
    if (isQueue && index > 0) {
      const up = trackListButton("↑", "queue-up", track);
      setButtonLabel(up, "Move " + track.title + " up");
      controls.append(up);
    }
    const remove = trackListButton("Remove", isQueue ? "dequeue" : "save", track);
    setButtonLabel(remove, "Remove " + track.title + (isQueue ? " from queue" : " from saved music"));
    controls.append(remove);
    row.append(label, controls);
    return row;
  });

  list.replaceChildren(...rows);
}

function drawQueue() {
  drawTrackList(get("queue-list"), queue, true);
}

function drawLibrary() {
  drawTrackList(get("library-list"), [...savedTracks], false);
}

function toggleSaved(track) {
  const wasSaved = savedTracks.delete(track.id);
  if (!wasSaved) savedTracks.add(track.id);
  setPreference("saved", [...savedTracks]);
  updateCardActions();
  const fromList = get("library").open;
  if (fromList) {
    drawLibrary();
    get("library").querySelector(".track-row-title, .close-dialog")?.focus();
  }
  notify(wasSaved ? "Removed from saved music." : "Added to saved music.");
}

function clock(seconds) {
  const value = Math.max(0, Math.floor(seconds || 0));
  return Math.floor(value / 60) + ":" + String(value % 60).padStart(2, "0");
}

function updateTimeline() {
  const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
  seek.disabled = duration === 0;
  seek.max = String(duration);
  seek.value = String(audio.currentTime);
  get("elapsed").textContent = clock(audio.currentTime);
  get("duration").textContent = clock(duration || activeTrack.duration);
}

function renderPlayer() {
  const playing = !audio.paused && !audio.ended;
  get("player-cover").src = activeTrack.cover;
  get("player-title").textContent = activeTrack.title;
  get("player-artist").textContent = activeTrack.artist;
  attachIcon(get("play-toggle"), playing ? "pause" : "play");
  setButtonLabel(get("play-toggle"), (playing ? "Pause " : "Play ") + activeTrack.title);
  updateTimeline();
  updateCardActions();
}

function playCurrent() {
  if (audio.dataset.track !== activeTrack.id || audio.error) {
    audio.src = activeTrack.audio;
    audio.dataset.track = activeTrack.id;
  }
  const requested = activeTrack;
  audio.play().catch((error) => {
    if (requested === activeTrack && error.name !== "AbortError" && !audio.error) {
      notify("Playback did not start. Press play to retry.");
    }
  });
}

function chooseTrack(track, play = true) {
  if (!queue.includes(track.id)) queue.push(track.id);
  if (activeTrack !== track) {
    audio.pause();
    audio.removeAttribute("src");
    audio.removeAttribute("data-track");
    audio.load();
    activeTrack = track;
  }
  renderPlayer();
  if (play) playCurrent();
}

function changeTrack(offset, play) {
  const position = queue.indexOf(activeTrack.id);
  const target = position === -1 ? queue[0] : queue[position + offset];
  if (target) {
    chooseTrack(trackById.get(target), play);
  } else if (offset < 0 && Number.isFinite(audio.duration)) {
    audio.currentTime = 0;
  }
}

function drawPaletteOptions(root) {
  const selected = document.documentElement.dataset.theme;
  const options = palettes.map((name) => {
    const key = name.toLowerCase();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "palette-button";
    button.dataset.theme = key;
    button.dataset.action = "pick-theme";
    button.setAttribute("aria-pressed", String(key === selected));
    const colours = document.createElement("span");
    colours.className = "palette-colours";
    colours.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 4; index += 1) colours.append(document.createElement("span"));
    button.append(colours, name);
    return button;
  });
  root.replaceChildren(...options);
}

function drawAppearance() {
  drawPaletteOptions(get("palette-options"));
  const selected = document.documentElement.dataset.theme;
  const remembered = getPreference("appearance");
  get("theme-preview").dataset.theme = selected
    ?? (palettes.some((palette) => palette.toLowerCase() === remembered) ? remembered : "original");
}

function applyTheme(theme, harmony) {
  const root = document.documentElement;
  const custom = /^#[0-9a-f]{6}$/i.test(theme ?? "");
  for (const role of ["support", "detail"]) root.style.removeProperty("--" + role);
  if (custom) {
    const [support, detail] = harmonyColours(theme, harmony);
    root.style.setProperty("--custom-colour", theme);
    root.style.setProperty("--generated-support", support);
    root.style.setProperty("--generated-detail", detail);
    root.dataset.harmony = harmony;
  } else {
    for (const token of ["custom-colour", "generated-support", "generated-detail"]) root.style.removeProperty("--" + token);
    delete root.dataset.harmony;
  }
  if (custom || palettes.some((palette) => palette.toLowerCase() === theme)) {
    root.dataset.theme = custom ? "custom" : theme;
    root.dataset.personalised = "true";
    choiceButton.dataset.theme = root.dataset.theme;
    pauseGuestChoice();
  } else {
    delete root.dataset.theme;
    delete root.dataset.personalised;
    choiceButton.dataset.theme = guestChoiceTheme;
    scheduleGuestChoice();
  }
}

function selectAppearance(theme, dialog, harmony = "split") {
  const root = document.documentElement;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const selected = root.style.getPropertyValue("--custom-colour") || root.dataset.theme;
  const unchanged = selected === theme && (!theme.startsWith("#") || root.dataset.harmony === harmony);
  const signup = dialog.hasAttribute("data-signup");
  const run = ++appearanceRun;
  appearanceTransition?.skipTransition();
  appearanceTransition = undefined;
  root.classList.remove("palette-transition");
  let introStarted = false;
  const paint = () => {
    if (run !== appearanceRun) return;
    if (!unchanged) applyTheme(theme, harmony);
    setPreference("appearance", theme);
    if (dialog.id === "personal-settings") syncPaletteControls();
    if (!signup) {
      let paletteName = "Custom colour";
      for (const button of dialog.querySelectorAll(".palette-button")) {
        const active = button.dataset.theme === theme;
        button.setAttribute("aria-pressed", String(active));
        if (active) paletteName = button.textContent + " palette";
      }
      if (dialog.id === "appearance") get("theme-preview").dataset.theme = root.dataset.theme;
      dialog.querySelector("[data-palette-status]").textContent = paletteName + " applied.";
    }
  };
  const showIntro = () => {
    if (introStarted || document.querySelector("dialog[open]")) return;
    introStarted = true;
    startSignupIntro();
  };
  const cueIntro = (animation) => {
    if (!signup || !animation) return;
    const cueTime = animation.effect.getComputedTiming().endTime - 500;
    const checkProgress = () => {
      if (run !== appearanceRun || ["idle", "finished"].includes(animation.playState)) return;
      if (animation.currentTime >= cueTime) showIntro();
      else requestAnimationFrame(checkProgress);
    };
    requestAnimationFrame(checkProgress);
  };
  const finish = () => {
    if (run !== appearanceRun) return;
    appearanceTransition = undefined;
    root.classList.remove("palette-transition", "palette-fallback");
    if (signup) showIntro();
  };

  if (signup) dialog.close();
  if (reducedMotion || unchanged) {
    paint();
    finish();
    return;
  }

  // Keep open dialogs in the live top layer above the page wave.
  if (signup && document.startViewTransition && CSS.registerProperty
      && CSS.supports("mask-image", "radial-gradient(black, transparent)")) {
    root.classList.remove("palette-fallback");
    root.classList.add("palette-transition");
    const transition = document.startViewTransition(paint);
    appearanceTransition = transition;
    transition.ready.then(() => {
      cueIntro(document.getAnimations().find((item) => item.animationName === "spread-palette"));
    }, () => {});
    transition.finished.then(finish, finish);
    return;
  }

  paint();
  root.classList.add("palette-fallback");
  const wave = document.querySelector(".palette-wave");
  const animation = wave.getAnimations().find((item) => item.animationName === "palette-fallback");
  if (animation) {
    animation.currentTime = 0;
    cueIntro(animation);
    animation.finished.then(finish, finish);
  } else finish();
}

function openDialog(id, { signup = false, fromIntro = false } = {}) {
  if (id === "personal-settings") {
    drawPaletteOptions(get("settings-palettes"));
    syncPaletteControls();
    settingsWorkspace.open();
    personalisation.showSettings();
    return;
  }
  if (id === "queue") drawQueue();
  if (id === "library") drawLibrary();
  if (id === "development-admin") renderStyleGuide(get("guide-colours"), get("guide-palette"));
  if (id === "collaborate") creators.openCollaboration();
  if (id === "visual-listing") creators.openShowcase();
  const dialog = get(id);
  if (id === "appearance") {
    dialog.toggleAttribute("data-signup", signup);
    drawAppearance();
  }
  if (id === "listening") {
    get("signup-interest-slot").append(get("interest-editor"));
    dialog.toggleAttribute("data-from-intro", fromIntro);
  }
  dialog.showModal();
}

function endDemo(button) {
  appearanceRun += 1;
  document.documentElement.classList.remove("palette-transition", "palette-fallback");
  applyTheme(null);
  setPreference("appearance", null);
  setPreference("saved", null);
  clearListeningInterests();
  personalisation.reset();
  settingsWorkspace.reset();
  creators.reset();
  savedTracks.clear();
  balance.checked = true;
  get("starter-form").reset();
  get("starter-result").textContent = "";
  get("ballot").reset();
  for (const element of get("ballot").elements) element.disabled = false;
  get("ballot-result").textContent = "";
  get("kindness-message").value = "";
  updateKindness();
  button.closest("dialog").close();
  drawTracks();
  notify("Demo settings cleared.");
}

function updateKindness() {
  const field = get("kindness-message");
  get("kindness-count").textContent = field.value.length + "/250 characters";
  get("kindness").querySelector('[data-action="copy-kindness"]').disabled = !field.value.trim();
  for (const option of get("kindness-presets").querySelectorAll("button")) {
    option.setAttribute("aria-pressed", String(option.textContent === field.value));
  }
}

async function copyText(text, label, field) {
  try {
    await navigator.clipboard.writeText(text);
    notify(label);
  } catch {
    if (field) {
      field.select();
      field.focus();
      notify("Text selected. Use your device’s copy command.");
    } else {
      get("share-title").textContent = "Copy the Bandwidth symbol";
      get("share-text").value = text;
      openDialog("share");
      get("share-text").select();
    }
  }
}

function updateFund() {
  const earnings = get("earnings").valueAsNumber;
  const percent = get("contribution").valueAsNumber;
  const share = earnings * percent / 100;
  const aud = (value) => "A$" + value.toLocaleString("en-AU", { maximumFractionDigits: 2 });
  get("earnings-value").value = aud(earnings);
  get("contribution-value").value = percent + "%";
  get("retains").value = aud(earnings - share);
  get("supports").value = aud(share);
  get("annual").value = aud(share * 12);
  get("fund-meter").value = 100 - percent;
}

function shareTrack(track) {
  const url = new URL(location.href);
  url.hash = "track-" + track.id;
  get("share-title").textContent = "Share " + track.title;
  get("share-text").value = symbol + " " + track.title + " by " + track.artist + "\n" + url.href;
  openDialog("share");
}

function resetTrackListFocus(list, track, action) {
  const buttons = Array.from(list.querySelectorAll("button"));
  const same = buttons.find((button) => button.dataset.track === track.id && button.dataset.action === action);
  (same ?? buttons[0] ?? list.closest("dialog").querySelector(".close-dialog")).focus();
}

const actions = {
  join: () => openDialog("appearance", { signup: true }),
  "bypass-signup": (button) => {
    appearanceTransition?.skipTransition();
    button.closest("dialog").close();
    finishSignup();
  },
  "signup-back": (button) => {
    button.closest("dialog").close();
    openDialog("listening", { fromIntro: true });
  },
  search: () => {
    get("discover").scrollIntoView({ block: "start" });
    search.focus({ preventScroll: true });
  },
  close: (button) => button.closest("dialog").close(),
  "play-track": (_button, track) => {
    if (track === activeTrack && !audio.paused) audio.pause();
    else chooseTrack(track);
  },
  "play-from-list": (button, track) => {
    chooseTrack(track);
    button.closest("dialog").close();
  },
  "toggle-play": () => {
    if (audio.paused) playCurrent();
    else audio.pause();
  },
  previous: () => {
    if (audio.currentTime > 3) audio.currentTime = 0;
    else changeTrack(-1, !audio.paused);
  },
  next: () => changeTrack(1, !audio.paused),
  mute: () => {
    audio.muted = !audio.muted;
    const button = document.querySelector('[data-action="mute"]');
    attachIcon(button, audio.muted ? "muted" : "volume");
    setButtonLabel(button, audio.muted ? "Unmute" : "Mute");
  },
  save: (_button, track) => toggleSaved(track),
  enqueue: (_button, track) => {
    if (queue.includes(track.id)) {
      notify("This track is already in the queue.");
      return;
    }
    queue.push(track.id);
    notify("Added to the queue.");
  },
  dequeue: (_button, track) => {
    queue = queue.filter((id) => id !== track.id);
    drawQueue();
    resetTrackListFocus(get("queue-list"), track, "dequeue");
  },
  "queue-up": (_button, track) => {
    const index = queue.indexOf(track.id);
    if (index <= 0) return;
    [queue[index - 1], queue[index]] = [queue[index], queue[index - 1]];
    drawQueue();
    resetTrackListFocus(get("queue-list"), track, "queue-up");
  },
  "pick-theme": (button) => selectAppearance(button.dataset.theme, button.closest("dialog")),
  "end-demo": endDemo,
  kindness: (_button, track) => {
    get("kindness-target").textContent = track
      ? "Write a note of encouragement for " + track.artist + "."
      : "Let an artist know what their music meant to you.";
    openDialog("kindness");
  },
  "copy-kindness": () => {
    const field = get("kindness-message");
    return copyText(field.value, "Kindness message copied.", field);
  },
  share: (_button, track) => shareTrack(track),
  "copy-share": () => {
    const field = get("share-text");
    return copyText(field.value, "Copied.", field);
  },
  "copy-logo": () => copyText(symbol, "Bandwidth symbol copied."),
};

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.open) {
    openDialog(button.dataset.open);
  } else if (button.dataset.switch) {
    button.closest("dialog").close();
    openDialog(button.dataset.switch);
  } else {
    const id = button.dataset.track ?? button.closest("[data-track]")?.dataset.track;
    actions[button.dataset.action]?.(button, trackById.get(id));
  }
});

get("genres").addEventListener("click", (event) => {
  const button = event.target.closest("[data-genre]");
  if (!button) return;
  queryGenre = button.dataset.genre;
  for (const chip of get("genres").querySelectorAll("button")) {
    chip.setAttribute("aria-pressed", String(chip === button));
  }
  drawTracks();
});
search.addEventListener("input", drawTracks);
balance.addEventListener("change", drawTracks);

function auditionPalette(event) {
  const option = event.target.closest('button[data-action="pick-theme"]');
  if (option) get("theme-preview").dataset.theme = option.dataset.theme;
}

get("palette-options").addEventListener("focusin", auditionPalette);
get("palette-options").addEventListener("pointerover", auditionPalette);

get("kindness-presets").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  get("kindness-message").value = button.textContent;
  updateKindness();
});
get("kindness-message").addEventListener("input", updateKindness);
get("earnings").addEventListener("input", updateFund);
get("contribution").addEventListener("input", updateFund);

get("starter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const artist = form.elements.artist.value.trim();
  const title = form.elements.title.value.trim();
  const file = form.elements.audio.files[0];
  const result = get("starter-result");
  if (!artist || !title) {
    result.textContent = "Enter an artist name and track title.";
    return;
  }
  if (!file || file.size === 0 || file.size > 20_000_000 || !/\.(mp3|wav|ogg|flac)$/i.test(file.name)) {
    result.textContent = "Choose a non-empty MP3, WAV, Ogg or FLAC file under 20 MB.";
    return;
  }
  result.textContent = "Demo catalogue entry ready for “" + title + "” by " + artist + ". The file stayed on this device.";
});

get("ballot").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const choice = form.elements.vote.value;
  if (!choice) return;
  get("ballot-result").textContent = "Demo choice recorded on this page: " + choice + ".";
  for (const element of form.elements) element.disabled = true;
});

for (const event of ["play", "pause", "ended"]) audio.addEventListener(event, renderPlayer);
for (const event of ["loadedmetadata", "durationchange", "timeupdate"]) audio.addEventListener(event, updateTimeline);
audio.addEventListener("ended", () => changeTrack(1, true));
audio.addEventListener("error", () => {
  if (audio.dataset.track) notify("This track could not load. Choose another track or press play to retry.");
});
seek.addEventListener("input", () => { audio.currentTime = seek.valueAsNumber; });
volume.addEventListener("input", () => { audio.volume = volume.valueAsNumber; });
audio.volume = volume.valueAsNumber;

function locateTrack() {
  const id = location.hash.slice(1);
  if (id.startsWith("track-") || id.startsWith("artist-")) {
    get(id)?.scrollIntoView({ block: "center" });
  }
  for (const link of document.querySelectorAll(".main-nav a")) {
    if (link.hash === location.hash) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

const footerMeter = document.querySelector(".site-footer .mark-meter");
const footerMeterObserver = new IntersectionObserver(([entry]) => {
  footerMeter.toggleAttribute("data-in-view", entry.isIntersecting);
});
footerMeterObserver.observe(footerMeter);

drawTracks();
renderPlayer();
updateFund();
locateTrack();
window.addEventListener("hashchange", locateTrack);
