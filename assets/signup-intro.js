const fadeDuration = 700;

export function setupSignupIntro(dialog, openInterests) {
  const scenes = Array.from(dialog.querySelectorAll("[data-intro-scene]"));
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let animation;
  let exitAnimation;
  let timer;

  function clearScene() {
    clearTimeout(timer);
    animation?.cancel();
    exitAnimation?.cancel();
    animation = null;
    exitAnimation = null;
  }

  function advance() {
    if (!dialog.open) return;
    if (current === scenes.length - 1) {
      clearScene();
      dialog.close();
      openInterests();
    } else {
      showScene(current + 1);
    }
  }

  function showScene(index) {
    clearScene();
    current = index;
    scenes.forEach((scene, position) => { scene.hidden = position !== index; });
    const scene = scenes[index];
    const duration = Number(scene.dataset.introScene);
    if (reducedMotion.matches || !scene.animate) {
      timer = setTimeout(advance, duration);
      return;
    }

    const fade = fadeDuration / duration;
    const active = scene.animate([
      { opacity: 0, offset: 0 },
      { opacity: 1, offset: fade },
      { opacity: 1, offset: 1 - fade },
      { opacity: 0, offset: 1 },
    ], { duration, fill: "both", id: "signup-scene" });
    if (index === scenes.length - 1) {
      exitAnimation = dialog.animate([
        { opacity: 1 },
        { opacity: 1, offset: 1 - fade / 2 },
        { opacity: 0 },
      ], { duration, fill: "both", id: "signup-exit" });
    }
    animation = active;
    active.finished.then(() => {
      if (animation === active) advance();
    }, () => {});
  }

  dialog.addEventListener("close", () => {
    if (!dialog.open) clearScene();
  });
  reducedMotion.addEventListener("change", () => {
    if (dialog.open) showScene(current);
  });

  return () => {
    showScene(0);
    dialog.showModal();
  };
}
