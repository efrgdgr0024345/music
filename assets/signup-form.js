function preparePrivacyMessage(dialog) {
  const cadence = [68, 46, 57, 80, 53, 73, 49, 86, 59];
  let cue = 360;
  let keystroke = 0;
  const phrases = [...dialog.querySelectorAll("[data-type]")];
  for (const phrase of phrases) {
    const text = [...phrase.textContent];
    const letters = text.map((letter, index) => {
      const span = document.createElement("span");
      span.className = "signup-type-letter";
      span.textContent = letter;
      let pause = cadence[keystroke++ % cadence.length];
      if (letter === ",") pause = 325;
      else if (index === text.length - 1) pause = 126;
      else if (letter === " ") pause = 86;
      span.style.setProperty("--privacy-cue", cue + "ms");
      span.style.setProperty("--privacy-key-hold", pause + "ms");
      cue += pause;
      return span;
    });
    phrase.replaceChildren(...letters);
  }
  cue += 340;
  for (const word of dialog.querySelectorAll(".signup-privacy-word")) {
    word.style.setProperty("--privacy-cue", cue + "ms");
    cue += 300;
  }
}

export function setupSignupForm(dialog, onComplete) {
  const form = dialog.querySelector("form");
  const methods = form.querySelector(".signup-methods");
  const fields = [...methods.querySelectorAll("input")];
  const [email, phone] = fields;
  const feedback = dialog.querySelector("#signup-feedback");
  preparePrivacyMessage(dialog);

  methods.addEventListener("focusin", (event) => {
    if (!fields.includes(event.target)) return;
    for (const field of fields) {
      field.closest("label").toggleAttribute("data-active", field === event.target);
    }
  });
  form.addEventListener("input", () => {
    phone.setCustomValidity("");
    feedback.textContent = "";
  });
  function clearForm() {
    form.reset();
    phone.setCustomValidity("");
    feedback.textContent = "";
    methods.querySelector("[data-active]")?.removeAttribute("data-active");
  }
  dialog.addEventListener("close", () => { if (!dialog.open) clearForm(); });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!fields.some((field) => field.value.trim())) {
      feedback.textContent = "Choose email, phone number or wallet ID.";
      email.focus();
      return;
    }
    const phoneValue = phone.value.trim();
    if (phoneValue && (!/^\+?[0-9(). -]+$/.test(phoneValue) || !/^\d{7,15}$/.test(phoneValue.replace(/\D/g, "")))) {
      phone.setCustomValidity("Enter a phone number with 7 to 15 digits.");
      phone.reportValidity();
      return;
    }
    clearForm();
    dialog.close();
    onComplete();
  });
}
