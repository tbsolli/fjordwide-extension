(() => {
  const { labels } = uwSettings;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ytp-button uw21-button";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "uw21-panel");

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svg.namespaceURI, "path");
  path.setAttribute("d", "M4 6H20Q22 6 22 8V16Q22 18 20 18H4Q2 18 2 16V8Q2 6 4 6Z M8.5 10L6.5 12 8.5 14 M15.5 10L17.5 12 15.5 14");
  svg.append(path);
  button.append(svg);

  const panel = document.createElement("div");
  panel.id = "uw21-panel";
  panel.hidden = true;
  panel.setAttribute("role", "group");
  panel.setAttribute("aria-label", "Fjordwide fullscreen mode");
  uwSettings.build(panel, value => {
    if (value !== "custom") close(true);
  });
  uwSettings.subscribe(({ mode }) => {
    button.dataset.mode = mode;
    button.setAttribute("aria-label", "Fjordwide · " + labels[mode] + " (fullscreen) · Double-click to toggle");
  });
  const tip = document.createElement("div");
  tip.id = "uw21-tip";
  tip.textContent = "Fjordwide";
  tip.hidden = true;
  tip.setAttribute("aria-hidden", "true");
  function showTip() {
    if (!panel.hidden || !tip.isConnected) return;
    const bounds = tip.parentElement.getBoundingClientRect();
    const icon = svg.getBoundingClientRect();
    tip.hidden = false;
    const left = icon.left - bounds.left + (icon.width - tip.offsetWidth) / 2;
    tip.style.left = Math.max(4, Math.min(left, bounds.width - tip.offsetWidth - 4)) + "px";
    tip.style.bottom = (bounds.bottom - icon.top + 30) + "px";
  }
  function hideTip() { tip.hidden = true; }
  button.addEventListener("mouseenter", showTip);
  button.addEventListener("mouseleave", hideTip);
  button.addEventListener("focus", () => {
    if (button.matches(":focus-visible")) showTip();
  });
  button.addEventListener("blur", hideTip);
  button.addEventListener("dblclick", event => {
    event.preventDefault();
    close(true);
    uwSettings.toggle();
  });
  function close(focus = false) {
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    if (focus) button.focus({ preventScroll: true });
    hideTip();
  }

  button.addEventListener("click", event => {
    event.stopPropagation();
    hideTip();
    if (!panel.hidden) return close();
    const bounds = panel.parentElement.getBoundingClientRect();
    const icon = button.getBoundingClientRect();
    panel.hidden = false;
    panel.style.maxHeight = Math.max(72, icon.top - bounds.top - 24) + "px";
    panel.style.left = Math.max(8, Math.min(icon.left - bounds.left +
      (icon.width - panel.offsetWidth) / 2, bounds.width - panel.offsetWidth - 8)) + "px";
    panel.style.bottom = (bounds.bottom - icon.top + 16) + "px";
    button.setAttribute("aria-expanded", "true");
    panel.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  });
  for (const el of [button, panel]) {
    el.addEventListener("dblclick", event => event.stopPropagation());
    el.addEventListener("keydown", event => {
      if (event.key === "Escape" && (!panel.hidden || !tip.hidden)) {
        event.preventDefault();
        close(true);
      } else if (event.target.type === "range") {
        event.stopPropagation();
        return;
      } else if (!["Enter", " "].includes(event.key)) return;
      event.stopPropagation();
    });
  }
  panel.addEventListener("click", event => event.stopPropagation());
  function dismiss(event) {
    if (!panel.hidden && !button.contains(event.target) && !panel.contains(event.target)) close();
  }
  document.addEventListener("pointerdown", dismiss, true);
  document.addEventListener("focusin", dismiss, true);
  window.addEventListener("resize", () => close());
  document.addEventListener("fullscreenchange", () => close());

  // YouTube varies the vertical padding of its controls between layouts.
  function alignIcon() {
    const gear = button.nextElementSibling;
    if (!gear) return;
    const reference = gear.querySelector("svg") || gear;
    const target = reference.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    if (!target.height || !box.height) return;
    const delta = target.top - box.top + (target.height - box.height) / 2;
    button.style.setProperty("--uw21-offset", Math.round(delta) + "px");
  }
  const sizes = new ResizeObserver(alignIcon);
  function mount() {
    const player = document.getElementById("movie_player");
    const gear = player?.querySelector(".ytp-right-controls .ytp-settings-button");
    if (!gear || (button.nextElementSibling === gear && panel.parentElement === player && tip.parentElement === player)) return;
    close();
    gear.before(button);
    player.append(panel, tip);
    sizes.disconnect();
    sizes.observe(button);
    sizes.observe(gear);
    alignIcon();
  }
  mount();
  document.addEventListener("yt-navigate-finish", mount);
  // YouTube sometimes rebuilds the controls after navigation finishes.
  setInterval(() => {
    if (!button.isConnected || !panel.isConnected || !tip.isConnected) mount();
  }, 1500);
})();

