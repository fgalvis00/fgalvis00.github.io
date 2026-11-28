const buttons = document.querySelectorAll("[data-view]");
const titles = {
  tasks: "Household tasks",
  music: "Music controls",
  server: "Server status",
};
for (const button of buttons) {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    document.getElementById("frame-title").textContent = titles[view];
    for (const other of buttons) {
      const selected = other === button;
      other.setAttribute("aria-pressed", String(selected));
      document.getElementById("panel-" + other.dataset.view).hidden = !selected;
    }
  });
}
const play = document.getElementById("play");
play.addEventListener("click", () => {
  const playing = play.getAttribute("aria-pressed") !== "true";
  play.setAttribute("aria-pressed", String(playing));
  play.textContent = playing ? "Pause simulation" : "Simulate playback";
});
