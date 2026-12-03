const scene = document.querySelector(".scene");
const stage = scene.querySelector(".stage");
const toggle = scene.querySelector(".motion-toggle");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

toggle.hidden = motionPreference.matches;
motionPreference.addEventListener("change", () => {
  toggle.hidden = motionPreference.matches;
});
toggle.addEventListener("click", () => {
  const paused = scene.toggleAttribute("data-paused");
  toggle.textContent = paused ? "Resume motion" : "Pause motion";
});

scene.addEventListener("pointermove", (event) => {
  if (motionPreference.matches || scene.hasAttribute("data-paused") || event.pointerType === "touch") return;

  const bounds = scene.getBoundingClientRect();
  const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
  const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
  stage.style.setProperty("--rx", `${-6 - vertical * 22}deg`);
  stage.style.setProperty("--ry", `${-12 + horizontal * 34}deg`);
});

scene.addEventListener("pointerleave", () => {
  stage.style.removeProperty("--rx");
  stage.style.removeProperty("--ry");
});
