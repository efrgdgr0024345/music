const starters = [
  { name: "Wave", shape: "wave" },
  { name: "Orbit", shape: "orbit" },
  { name: "Spark", shape: "spark" },
];

const money = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", currencyDisplay: "narrowSymbol" });
const hexColour = /^#[0-9a-f]{6}$/i;

async function previewImage(file) {
  if (!file?.size || file.size > 5 * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/.test(file.type)) {
    throw new Error("Choose a PNG, JPEG or WebP image up to 5 MB.");
  }
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.src = url;
  try {
    await image.decode();
    return url;
  } catch {
    URL.revokeObjectURL(url);
    throw new Error("This image could not be opened. Try another file.");
  }
}

function paintAvatar(element, avatar) {
  if (avatar.image) {
    const image = document.createElement("img");
    image.src = avatar.image;
    image.alt = "";
    element.removeAttribute("data-shape");
    element.replaceChildren(image);
  } else {
    element.replaceChildren();
    element.dataset.shape = avatar.shape;
  }
}

export function setupPersonalisation(tracks, applyColour) {
  const get = (id) => document.getElementById(id);
  const root = document.documentElement;
  const slot = get("settings-slot");
  const gear = get("header-settings");
  const tip = get("settings-tip");
  const settings = get("personal-settings");
  const picker = get("personal-colour");
  const pickerValue = get("personal-colour-value");
  const placement = get("colour-placement");
  const avatarOptions = get("avatar-options");
  const profilePhoto = get("profile-photo");
  const photoStatus = get("profile-photo-status");
  const shop = get("avatar-listings");
  const shopStatus = get("avatar-shop-status");
  const listingForm = get("avatar-listing-form");
  const listingStatus = get("avatar-listing-status");
  const sampleListings = tracks.map((track, index) => ({
    name: track.title,
    artist: track.artist,
    image: track.cover,
    price: [4, 3.5, 5][index],
  }));
  const orders = new Set();
  const localListings = [];
  let revision = 0;
  let photoRequest = 0;
  let photoUrl;
  function showProfile(avatar) {
    paintAvatar(get("profile-avatar"), avatar);
    get("profile-avatar-name").textContent = avatar.name;
    for (const [index, button] of [...avatarOptions.children].entries()) {
      button.setAttribute("aria-pressed", String(starters[index] === avatar));
    }
  }

  for (const avatar of starters) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "avatar-option";
    const preview = document.createElement("span");
    preview.className = "avatar";
    preview.setAttribute("aria-hidden", "true");
    paintAvatar(preview, avatar);
    button.append(preview, avatar.name);
    button.addEventListener("click", () => {
      photoRequest += 1;
      photoStatus.textContent = "";
      showProfile(avatar);
    });
    avatarOptions.append(button);
  }
  showProfile(starters[0]);

  profilePhoto.addEventListener("change", async () => {
    const [file] = profilePhoto.files;
    if (!file) return;
    profilePhoto.value = "";
    const request = ++photoRequest;
    photoStatus.textContent = "Opening profile picture…";
    try {
      const url = await previewImage(file);
      if (request !== photoRequest) {
        URL.revokeObjectURL(url);
        return;
      }
      if (photoUrl) URL.revokeObjectURL(photoUrl);
      photoUrl = url;
      showProfile({ name: "Profile picture", image: url });
      photoStatus.textContent = "Profile picture updated.";
    } catch (error) {
      if (request === photoRequest) photoStatus.textContent = error.message;
    }
  });

  function drawShop() {
    const listings = [...localListings, ...sampleListings].map((listing) => {
      const card = get("avatar-listing-template").content.firstElementChild.cloneNode(true);
      card.querySelector("img").src = listing.image;
      card.querySelector("h3").textContent = listing.name;
      card.querySelector(".avatar-listing-artist").textContent = listing.artist;
      card.querySelector(".avatar-listing-price").textContent = money.format(listing.price) + " AUD";
      const button = card.querySelector("button");
      const sales = card.querySelector(".avatar-listing-sales");
      const label = () => {
        const owned = orders.has(listing);
        button.textContent = owned ? "Use avatar" : "Buy in demo";
        button.setAttribute("aria-label", (owned ? "Use avatar " : "Buy in demo ") + listing.name);
        if (listing.local && owned) {
          sales.textContent = "1 demo sale · " + money.format(listing.price) + " AUD";
          sales.hidden = false;
        }
      };
      label();
      button.addEventListener("click", () => {
        const owned = orders.has(listing);
        orders.add(listing);
        photoRequest += 1;
        photoStatus.textContent = "";
        showProfile(listing);
        label();
        shopStatus.textContent = owned
          ? listing.name + " is now your avatar."
          : "Demo purchase complete. " + listing.name + " is now your avatar.";
      });
      return card;
    });
    shop.replaceChildren(...listings);
  }
  drawShop();

  const addListing = listingForm.querySelector('[type="submit"]');
  listingForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (addListing.disabled) return;
    const fields = listingForm.elements;
    const name = fields.title.value.trim();
    const artist = fields.artist.value.trim();
    if (!name || !artist) {
      listingStatus.textContent = "Enter an avatar name and artist or brand.";
      (artist ? fields.title : fields.artist).focus();
      return;
    }
    const price = fields.price.valueAsNumber;
    const activeRevision = revision;
    addListing.disabled = true;
    listingStatus.textContent = "Opening artwork…";
    try {
      const image = await previewImage(fields.image.files[0]);
      if (activeRevision !== revision) {
        URL.revokeObjectURL(image);
        return;
      }
      localListings.unshift({ name, artist, price, image, local: true });
      drawShop();
      listingForm.reset();
      listingStatus.textContent = name + " is listed in this demo shop.";
    } catch (error) {
      if (activeRevision === revision) listingStatus.textContent = error.message;
    } finally {
      if (activeRevision === revision) addListing.disabled = false;
    }
  });

  function updateColourValue() {
    pickerValue.value = picker.value.toUpperCase();
  }
  function showSettings() {
    tip.hidden = true;
    const accent = root.style.getPropertyValue("--custom-colour") || getComputedStyle(root).getPropertyValue("--accent").trim();
    if (hexColour.test(accent)) picker.value = accent;
    updateColourValue();
    settings.showModal();
  }
  picker.addEventListener("input", updateColourValue);
  get("choose-colour-point").addEventListener("click", () => {
    settings.close();
    placement.showModal();
  });
  get("colour-point").addEventListener("click", (event) => {
    const point = event.detail ? { x: event.clientX, y: event.clientY } : { x: innerWidth / 2, y: innerHeight / 2 };
    applyColour(picker.value, placement, point);
  });
  function cancelColour() {
    placement.close();
    showSettings();
  }
  get("cancel-colour-point").addEventListener("click", cancelColour);
  placement.addEventListener("cancel", (event) => {
    event.preventDefault();
    cancelColour();
  });
  get("settings-tip-dismiss").addEventListener("click", () => {
    tip.hidden = true;
    gear.focus();
  });

  return {
    showSettings,
    complete() {
      if (!slot.inert) return;
      slot.inert = false;
      slot.removeAttribute("aria-hidden");
      root.dataset.profileReady = "true";
      tip.hidden = false;
      gear.closest("header").scrollIntoView({ block: "nearest", behavior: "instant" });
    },
    reset() {
      slot.inert = true;
      slot.setAttribute("aria-hidden", "true");
      delete root.dataset.profileReady;
      tip.hidden = true;
      revision += 1;
      photoRequest += 1;
      showProfile(starters[0]);
      if (photoUrl) URL.revokeObjectURL(photoUrl);
      photoUrl = undefined;
      for (const listing of localListings) URL.revokeObjectURL(listing.image);
      localListings.length = 0;
      orders.clear();
      drawShop();
      listingForm.reset();
      addListing.disabled = false;
      profilePhoto.value = "";
      photoStatus.textContent = "";
      shopStatus.textContent = "";
      listingStatus.textContent = "";
    },
  };
}
