(() => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const width = canvas.width = 160;
  const height = canvas.height = 90;
  let mode = "auto";
  let previousTranslate, translatePriority, translated;
  let video, source, previousScale, previousPriority, applied;
  let timer, lastFrame, matches = 0, misses = 0, pictureRatio = 0;
  const adObserver = new MutationObserver(update);

  function restore() {
    if (translated && video.style.translate === translated) {
      video.style.setProperty("translate", previousTranslate, translatePriority);
    }
    translated = null;
    if (applied && video.style.scale === applied) {
      video.style.setProperty("scale", previousScale, previousPriority);
    }
    applied = null;
  }

  function reset() {
    adObserver.disconnect();
    restore();
    video = null;
    lastFrame = undefined;
    matches = misses = pictureRatio = 0;
  }

  // A dark scene alone is insufficient. Look for matching black bands
  // with a visibly brighter picture between them.
  function measure(ratio) {
    try {
      ctx.drawImage(video, 0, 0, width, height);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      function dark(y) {
        let lit = 0;
        for (let x = 8; x < width - 8; x++) {
          const i = (y * width + x) * 4;
          if (Math.max(pixels[i], pixels[i + 1], pixels[i + 2]) > 25 && ++lit > 7)
            return false;
        }
        return true;
      }
      let top = 0, bottom = 0;
      while (top < 22 && dark(top)) top++;
      while (bottom < 22 && dark(height - 1 - bottom)) bottom++;
      if (Math.min(top, bottom) < 4 || Math.abs(top - bottom) > 2) return 0;
      const active = ratio * height / (height - top - bottom);
      return active >= 2.1 && active <= 2.6 ? active : 0;
    } catch {
      // Some protected or cross-origin streams disallow pixel reads.
      canvas.width = width;
      return 0;
    }
  }

  function update() {
    clearTimeout(timer);
    const root = document.fullscreenElement;
    if (!root || mode === "off") return reset();
    timer = setTimeout(update, 700);
    const player = root.closest("#movie_player") || root.querySelector("#movie_player");
    const current = player?.querySelector("video.html5-main-video");
    if (!current || player.matches(".ad-showing, .ad-interrupting") ||
        current.readyState < 2 || !current.videoHeight) return reset();
    if (current !== video || source !== current.currentSrc) {
      reset();
      video = current;
      source = current.currentSrc;
      adObserver.observe(player, { attributes: true, attributeFilter: ["class"] });
    }

    const screenRatio = innerWidth / innerHeight;
    const ratio = video.videoWidth / video.videoHeight;
    if (mode === "auto") {
      if (screenRatio < 2 || ratio < 1.5 || ratio > 2.6) return reset();
      if (ratio < 2.1 && lastFrame !== video.currentTime) {
        lastFrame = video.currentTime;
        const detected = measure(ratio);
        if (detected) {
          misses = 0;
          if (++matches >= 2 && !pictureRatio) pictureRatio = detected;
        } else {
          matches = 0;
          if (++misses >= 4) pictureRatio = 0;
        }
      }
      if (ratio < 2.1 && !pictureRatio) return restore();
    }

    // YouTube can size either the video box or the image inside it.
    // Use untransformed dimensions to avoid compounding the zoom.
    const imageWidth = Math.min(video.clientWidth, video.clientHeight * ratio);
    if (!imageWidth) return restore();
    const activeRatio = mode === "auto" && ratio < 2.1 ? pictureRatio : ratio;
    const factor = mode === "custom" ? uwSettings.state.zoom / 100 :
      Math.max(innerWidth, innerHeight * activeRatio) / imageWidth;
    if (factor <= 1.001 || factor > 3) return restore();
    if (!applied) {
      previousScale = video.style.scale;
      previousPriority = video.style.getPropertyPriority("scale");
    }
    video.style.setProperty("scale", factor.toFixed(5), "important");
    applied = video.style.scale;
    if (mode === "custom") {
      if (!translated) {
        previousTranslate = video.style.translate;
        translatePriority = video.style.getPropertyPriority("translate");
      }
      const travel = Math.max(0, (imageWidth * factor / ratio - innerHeight) / 2);
      video.style.setProperty("translate", "0px " + (travel * uwSettings.state.offset / 100) + "px", "important");
      translated = video.style.translate;
    }
  }

  uwSettings.subscribe(state => {
    if (state.mode !== mode) reset();
    mode = state.mode;
    update();
  });
  window.addEventListener("keydown", event => {
    if (!document.fullscreenElement || !event.shiftKey || event.ctrlKey || event.altKey ||
        event.metaKey || event.isComposing || event.target.isContentEditable ||
        event.target.closest?.("input,textarea,select,[role=textbox]")) return;
    const root = document.fullscreenElement;
    if (!root.closest("#movie_player") && !root.querySelector("#movie_player")) return;
    const key = event.code;
    if (!["KeyU", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (key === "KeyU") {
      if (!event.repeat) uwSettings.toggle();
      return;
    }
    const state = uwSettings.state;
    const zoom = mode === "custom" ? state.zoom : Math.round(Number(applied || 1) * 100);
    const offset = mode === "custom" ? state.offset : 0;
    const dx = (key === "ArrowRight") - (key === "ArrowLeft");
    const dy = (key === "ArrowDown") - (key === "ArrowUp");
    uwSettings.save("custom", {
      zoom: Math.min(200, Math.max(100, zoom + dx * 5)),
      offset: Math.min(100, Math.max(-100, offset + dy * 5))
    });
  }, true);
  document.addEventListener("fullscreenchange", update);
  window.addEventListener("resize", update);
  document.addEventListener("yt-navigate-start", reset);
  document.addEventListener("loadeddata", update, true);
})();
