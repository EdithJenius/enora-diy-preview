(() => {
  const storageKey = "enora-interaction-sound";
  let audio;
  function preference(fallback) {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored === null ? fallback : stored === "true";
    } catch { return fallback; }
  }
  function setEnabled(enabled) {
    try { localStorage.setItem(storageKey, String(enabled)); } catch {}
  }
  window.EnoraSound = {preference, setEnabled};
  function playClick() {
    let fallback = true;
    if (typeof sound === "boolean") fallback = sound;
    else {
      try { fallback = localStorage.getItem("enora-woo-sound") !== "false"; } catch {}
    }
    if (!preference(fallback)) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      audio ??= new Audio();
      const strike = () => {
        const tone = audio.createOscillator(), gain = audio.createGain(), start = audio.currentTime;
        tone.type = "sine";
        tone.frequency.setValueAtTime(1150, start);
        tone.frequency.exponentialRampToValueAtTime(740, start + 0.032);
        gain.gain.setValueAtTime(0.09, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.04);
        tone.connect(gain).connect(audio.destination);
        tone.start(start); tone.stop(start + 0.045);
        tone.onended = () => { tone.disconnect(); gain.disconnect(); };
      };
      if (audio.state === "running") strike();
      else audio.resume().then(strike).catch(() => {});
    } catch {}
  }
  // These controls already play the bead strike on successful addition or unmuting.
  const ownSound = new Set(["rf-add","rf-collection-add","rf-live-add","rf-match","rf-sound"]);
  document.addEventListener("click", event => {
    if (!event.isTrusted) return;
    const control = event.target.closest("a[href],button,[role=button],summary,input[type=submit]");
    if (!control || control.matches(":disabled,[aria-disabled=true],.rfSample") || ownSound.has(control.dataset.act)) return;
    playClick();
  });
  document.addEventListener("change", event => {
    if (event.isTrusted && event.target.matches("select,input[type=checkbox],input[type=radio]")) playClick();
  });
})();

