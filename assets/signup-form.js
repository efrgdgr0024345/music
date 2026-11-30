function preparePrivacyMessage(dialog) {
  let cue = 380;
  for (const phrase of dialog.querySelectorAll("[data-type]")) {
    const letters = Array.from(phrase.textContent, (letter) => {
      const span = document.createElement("span");
      span.className = "signup-type-letter";
      span.textContent = letter;
      span.style.setProperty("--privacy-cue", cue + "ms");
      cue += 68;
      return span;
    });
    phrase.replaceChildren(...letters);
    if (phrase.classList.contains("signup-privacy-lead")) cue += 400;
  }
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
