import { previewImage } from "./personalisation.js";

function sampleWork(path, title, creator, city, medium, description) {
  const portfolio = new URL("../artists/" + path + "/index.html", import.meta.url);
  return {
    title, creator, city, medium, description, portfolio: portfolio.href,
    image: new URL("cover.webp", portfolio).href, craft: "visual", sample: true,
  };
}

const artwork = [
  sampleWork("coastline", "A tide in print", "Nia Calder", "Perth", "Illustration", "A small figure stands on a cliff above waves printed in rust, ochre and indigo."),
  sampleWork("after-hours", "After hours", "Ellis Rowe", "London", "Photography", "An instrumentalist’s silhouette sits in streaks of blue and rose light."),
];
const sampleCollaborators = [
  ...artwork,
  { creator: "Jules Miro", city: "Perth", craft: "music", medium: "Singer-songwriter", sample: true },
  { creator: "Amani Vale", city: "London", craft: "music", medium: "Vocalist and producer", sample: true },
  { creator: "Mara Fen", city: "Melbourne", craft: "writing", medium: "Poetry and spoken word", sample: true },
];

function artistLink(value) {
  if (!value) return "";
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("Use a complete HTTPS address for your portfolio and shop links.");
  }
  if (url?.protocol !== "https:" || url.username || url.password) {
    throw new Error("Use an HTTPS address for your portfolio and shop links.");
  }
  return url.href;
}

export function setupCreators(openCollaboration) {
  const get = (id) => document.getElementById(id);
  const gallery = get("visual-gallery");
  const card = get("visual-card");
  const listing = get("visual-listing");
  const visualForm = get("visual-form");
  const addArtwork = visualForm.querySelector('button[type="submit"]');
  const listingStatus = get("visual-form-status");
  const filters = get("collaborator-filters");
  const brief = get("collaboration-form");
  const briefStatus = get("collaboration-status");
  const briefCopy = get("collaboration-copy");
  const entries = [];
  let recipient;
  let listingRun = 0;

  function selectRecipient(person) {
    recipient = person;
    get("collaboration-recipient").textContent = person ? "For " + person.creator + (person.sample ? " · Example creator" : "") : "";
    briefStatus.textContent = "";
    briefCopy.hidden = true;
    if (person) brief.elements.title.focus();
  }

  function renderGallery() {
    gallery.replaceChildren(...[...entries, ...artwork].map((work) => {
      const node = card.content.firstElementChild.cloneNode(true);
      const image = node.querySelector("img");
      const title = node.querySelector("h3");
      const byline = node.querySelector(".visual-byline");
      image.src = work.image;
      image.alt = work.description + (work.sample ? " AI created placeholders." : "");
      node.querySelector(".visual-medium").textContent = work.medium;
      title.textContent = work.title;
      byline.textContent = [work.creator, work.city, work.sample ? "Example creator" : "Your preview"].filter(Boolean).join(" · ");
      for (const [selector, url] of [[".visual-portfolio", work.portfolio], [".visual-shop", work.shop]]) {
        const link = node.querySelector(selector);
        if (url) link.href = url;
        else link.remove();
      }
      node.querySelector(".visual-connect").addEventListener("click", () => {
        openCollaboration();
        selectRecipient(work);
      });
      const remove = node.querySelector(".visual-remove");
      if (work.sample) remove.remove();
      else remove.addEventListener("click", () => {
        URL.revokeObjectURL(work.image);
        entries.splice(entries.indexOf(work), 1);
        renderGallery();
        renderMatches();
        get("visual-gallery-status").textContent = work.title + " removed.";
        document.querySelector('[data-open="visual-listing"]').focus();
      });
      return node;
    }));
  }

  visualForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const fields = new FormData(visualForm);
    const data = Object.fromEntries(["creator", "title", "city", "medium", "description", "portfolio", "shop"].map(
      (key) => [key, fields.get(key).trim()]
    ));
    if (!data.creator || !data.title || !data.description) {
      listingStatus.textContent = "Enter a creator name, title and image description.";
      return;
    }
    const run = ++listingRun;
    addArtwork.disabled = true;
    try {
      const portfolio = artistLink(data.portfolio);
      const shop = artistLink(data.shop);
      const image = await previewImage(fields.get("image"));
      if (run !== listingRun || !listing.open) {
        URL.revokeObjectURL(image);
        return;
      }
      entries.unshift({ ...data, portfolio, shop, image, craft: "visual" });
      renderGallery();
      renderMatches();
      get("visual-gallery-status").textContent = data.title + " added to your gallery preview.";
      visualForm.reset();
      listingStatus.textContent = "";
      listing.close();
      const first = gallery.firstElementChild;
      first.tabIndex = -1;
      first.focus();
    } catch (error) {
      if (run === listingRun && listing.open) listingStatus.textContent = error.message;
    } finally {
      if (run === listingRun) addArtwork.disabled = false;
    }
  });

  function renderMatches() {
    const local = filters.elements.scope.value === "local";
    const practice = filters.elements.craft.value;
    const city = filters.elements.city.value.trim().toLocaleLowerCase();
    get("collaborator-region").hidden = !local;
    const matches = [...entries, ...sampleCollaborators].filter((person) =>
      (!practice || person.craft === practice) && (!local || (city && person.city.toLocaleLowerCase().includes(city)))
    );
    get("collaborator-status").textContent = local && !city ? "Enter a city or region to look nearby."
      : matches.length ? matches.length + (matches.length === 1 ? " match" : " matches") : "No matches in this preview.";
    get("collaborator-results").replaceChildren(...matches.map((person) => {
      const item = document.createElement("li");
      const details = document.createElement("div");
      const name = document.createElement("strong");
      const description = document.createElement("small");
      const action = document.createElement("button");
      name.textContent = person.creator;
      description.textContent = [person.medium, person.city, person.sample ? "Example" : "Your preview"].filter(Boolean).join(" · ");
      details.append(name, description);
      action.type = "button";
      action.className = "button button-outline";
      action.textContent = "Draft brief";
      action.setAttribute("aria-label", "Draft brief for " + person.creator);
      action.addEventListener("click", () => selectRecipient(person));
      item.append(details, action);
      return item;
    }));
  }

  filters.addEventListener("submit", (event) => event.preventDefault());
  filters.addEventListener("input", renderMatches);
  brief.addEventListener("submit", async (event) => {
    event.preventDefault();
    const { title, idea, terms } = brief.elements;
    if (!title.value.trim() || !idea.value.trim()) {
      briefStatus.textContent = "Add a title and a description before copying.";
      return;
    }
    const location = filters.elements.scope.value === "local"
      ? "Near " + (filters.elements.city.value.trim() || recipient?.city || "my area") : "Worldwide";
    const text = [
      title.value.trim(), recipient && "For " + recipient.creator, location, "", idea.value.trim(),
      ...(terms.value.trim() ? ["", "Budget, credit or rights", terms.value.trim()] : []),
    ].filter((line) => line !== undefined).join("\n");
    briefCopy.hidden = true;
    try {
      await navigator.clipboard.writeText(text);
      briefStatus.textContent = "Brief copied. Share it wherever you choose.";
    } catch {
      briefCopy.value = text;
      briefCopy.hidden = false;
      briefCopy.select();
      briefStatus.textContent = "Select and copy your brief below.";
    }
  });

  renderGallery();
  renderMatches();
  function openShowcase() {
    listingRun += 1;
    addArtwork.disabled = false;
    listingStatus.textContent = "";
  }
  return {
    openCollaboration() { selectRecipient(undefined); },
    openShowcase,
    reset() {
      openShowcase();
      visualForm.reset();
      for (const item of entries) URL.revokeObjectURL(item.image);
      entries.length = 0;
      filters.reset();
      brief.reset();
      selectRecipient(undefined);
      renderGallery();
      renderMatches();
    },
  };
}
