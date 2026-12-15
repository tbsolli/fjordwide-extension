const uwSettings = (() => {
  const defaults = { mode: "auto", lastMode: "auto", zoom: 100, offset: 0 };
  const state = { ...defaults };
  const labels = { auto: "Auto", fill: "Always fill", custom: "Custom", off: "Off" };
  const listeners = new Set();
  function notify() {
    for (const fn of listeners) fn(state);
  }
  function subscribe(fn) {
    listeners.add(fn);
    fn(state);
  }
  chrome.storage.local.get(defaults).then(values => {
    Object.assign(state, values);
    notify();
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    for (const key of Object.keys(defaults)) {
      if (changes[key]) state[key] = changes[key].newValue ?? defaults[key];
    }
    notify();
  });
  function save(mode, changes = {}) {
    const lastMode = mode === "off" ? (state.mode === "off" ? state.lastMode : state.mode) : mode;
    return chrome.storage.local.set({ mode, lastMode, ...changes });
  }
  function toggle() {
    return save(state.mode === "off" ? state.lastMode : "off");
  }
  function reset() {
    return chrome.storage.local.set(defaults);
  }
  function build(panel, onSelect = () => {}) {
    const title = document.createElement("strong");
    title.textContent = "Fjordwide";
    panel.append(title);
    for (const [value, label] of Object.entries(labels)) {
      const choice = document.createElement("button");
      choice.type = "button";
      choice.value = value;
      choice.textContent = label;
      choice.addEventListener("click", () => {
        save(value);
        onSelect(value);
      });
      subscribe(s => choice.setAttribute("aria-pressed", String(s.mode === value)));
      panel.append(choice);
    }
    const custom = document.createElement("div");
    custom.className = "uw21-custom";
    subscribe(s => custom.hidden = s.mode !== "custom");
    for (const [key, label, min, max] of [
      ["zoom", "Zoom", 100, 200], ["offset", "Vertical offset", -100, 100]
    ]) {
      const row = document.createElement("label");
      const output = document.createElement("span");
      const input = document.createElement("input");
      Object.assign(input, { type: "range", name: key, min, max, step: 1 });
      input.setAttribute("aria-label", label);
      input.addEventListener("input", () => save("custom", { [key]: input.valueAsNumber }));
      subscribe(s => {
        input.value = s[key];
        output.textContent = s[key] + "%";
        input.setAttribute("aria-valuetext", output.textContent);
      });
      row.append(label, output, input);
      custom.append(row);
    }
    panel.append(custom);
    const restore = document.createElement("button");
    restore.type = "button";
    restore.className = "uw21-reset";
    restore.textContent = "Reset defaults";
    restore.addEventListener("click", reset);
    panel.append(restore);
  }
  return { labels, state, subscribe, build, toggle, save, reset };
})();
