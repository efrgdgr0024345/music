const topics = {
  music: [
    ["ambient", "Ambient", ["Drone", "Dark ambient", "Soundscapes", "Ambient dub"]],
    ["classical", "Classical", ["Chamber music", "Orchestral", "Choral", "Contemporary classical"]],
    ["country", "Country", ["Alt-country", "Bluegrass", "Honky-tonk", "Outlaw country"]],
    ["electronic", "Electronic", ["House", "Techno", "Drum and bass", "Downtempo", "Garage"]],
    ["folk", "Folk & acoustic", ["Traditional folk", "Singer-songwriter", "Folk revival", "Fingerstyle guitar"]],
    ["rap", "Hip-hop & rap", ["Boom bap", "Trap", "Conscious rap", "Jazz rap", "Grime"]],
    ["instrumental", "Instrumental", ["Piano", "Guitar", "Soundtracks", "Instrumental beats"]],
    ["jazz", "Jazz & blues", ["Bebop", "Vocal jazz", "Fusion", "Delta blues", "Electric blues"]],
    ["metal", "Metal", ["Heavy metal", "Thrash", "Doom", "Death metal", "Progressive metal"]],
    ["pop", "Pop", ["Indie pop", "Synth-pop", "Art pop", "Dream pop"]],
    ["reggae", "Reggae & dub", ["Roots reggae", "Dub", "Dancehall", "Ska"]],
    ["soul", "Soul & R&B", ["Neo-soul", "Contemporary R&B", "Funk", "Gospel"]],
    ["rock", "Rock & alternative", ["Indie rock", "Punk", "Post-punk", "Shoegaze", "Psychedelic rock"]],
  ],
  poetry: [
    ["page-poetry", "Poetry on the page", ["Free verse", "Sonnets", "Haiku", "Prose poetry"]],
    ["spoken-word", "Spoken word", ["Open mic", "Slam", "Storytelling", "Poetry with music"]],
    ["lyric-poetry", "Lyric poetry", ["Ballads", "Song lyrics", "Odes", "Elegies"]],
    ["experimental-poetry", "Experimental poetry", ["Found poetry", "Visual poetry", "Sound poetry", "Erasure"]],
    ["oral-traditions", "Oral traditions", ["Epic poetry", "Traditional verse", "Story-song"]],
  ],
  other: [
    ["politics", "Politics", ["Local issues", "Public policy", "Civic participation", "Political history"]],
    ["books", "Books & writing", ["Fiction", "Essays", "Memoir", "Writing craft"]],
    ["visual-art", "Art & design", ["Photography", "Illustration", "Design", "Film"]],
    ["culture", "Culture & community", ["Local stories", "Language", "Traditions", "Community projects"]],
    ["history", "History", ["Local history", "Oral history", "Social history", "Music history"]],
    ["environment", "Nature & environment", ["Conservation", "Climate", "Gardening", "Outdoor life"]],
    ["technology", "Science & technology", ["Computing", "Space", "Sound engineering", "Open source"]],
  ],
};

const detailThreshold = 85;

function interestButton(name, marker = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "chip";
  button.setAttribute("aria-pressed", "false");
  if (marker) {
    const icon = document.createElement("span");
    icon.className = "interest-marker";
    icon.setAttribute("aria-hidden", "true");
    button.append(icon);
  }
  button.append(name);
  return button;
}

function addInterest(topic, template, definition, stored, preferences, persist) {
  const [id, name, styles] = definition;
  const button = interestButton(name, true);
  const panel = template.content.firstElementChild.cloneNode(true);
  const slider = panel.querySelector("input");
  const label = panel.querySelector("label");
  const output = panel.querySelector("output");
  const details = panel.querySelector(".interest-styles");
  const styleGroup = details.querySelector('[role="group"]');

  panel.id = "interest-" + id;
  button.setAttribute("aria-controls", panel.id);
  slider.id = panel.id + "-level";
  label.htmlFor = slider.id;
  label.textContent = name + " interest";
  output.htmlFor.add(slider.id);
  styleGroup.setAttribute("aria-label", name + " details");

  const styleButtons = styles.map((style) => {
    const choice = interestButton(style);
    choice.addEventListener("click", () => {
      const preference = preferences.get(id);
      const selected = choice.getAttribute("aria-pressed") === "true";
      preference.styles = selected
        ? preference.styles.filter((item) => item !== style)
        : [...preference.styles, style];
      choice.setAttribute("aria-pressed", String(!selected));
      persist();
    });
    return choice;
  });
  styleGroup.append(...styleButtons);

  function updateLevel() {
    const level = slider.valueAsNumber;
    output.value = level + " / 100";
    slider.setAttribute("aria-valuetext", level + " out of 100");
    details.hidden = level < detailThreshold;
  }

  function showPreference() {
    const preference = preferences.get(id);
    const selected = Boolean(preference);
    button.setAttribute("aria-pressed", String(selected));
    panel.hidden = !selected;
    slider.value = preference?.level ?? 50;
    updateLevel();
    styleButtons.forEach((choice, index) => {
      choice.setAttribute("aria-pressed", String(preference?.styles.includes(styles[index]) ?? false));
    });
  }

  if (Number.isInteger(stored?.level) && stored.level >= 0 && stored.level <= 100 && stored.level % 5 === 0) {
    const savedStyles = Array.isArray(stored.styles) ? stored.styles : [];
    preferences.set(id, { level: stored.level, styles: styles.filter((style) => savedStyles.includes(style)) });
  }
  showPreference();

  button.addEventListener("click", () => {
    if (preferences.has(id)) preferences.delete(id);
    else preferences.set(id, { level: 50, styles: [] });
    showPreference();
    persist();
  });
  slider.addEventListener("input", () => {
    preferences.get(id).level = slider.valueAsNumber;
    updateLevel();
    persist();
  });

  topic.querySelector(".interest-options").append(button);
  topic.querySelector(".interest-panels").append(panel);
  return showPreference;
}

export function setupListeningInterests(dialog, template, stored, save) {
  const preferences = new Map();
  const persist = () => save(preferences.size ? Object.fromEntries(preferences) : null);
  const refresh = [];
  for (const topic of dialog.querySelectorAll("[data-topic]")) {
    for (const definition of topics[topic.dataset.topic]) {
      refresh.push(addInterest(topic, template, definition, stored?.[definition[0]], preferences, persist));
    }
  }

  return () => {
    preferences.clear();
    persist();
    for (const update of refresh) update();
    for (const topic of dialog.querySelectorAll("details[open]")) topic.open = false;
  };
}
