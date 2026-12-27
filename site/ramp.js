(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const setIcon = (el, name) => $("use", el).setAttribute("href", "#i-" + name);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width:720px)");

  // Pick an initial shortcut only. All packages remain available on every device.
  const source = navigator.userAgentData?.platform || navigator.platform || "";
  const onPhone = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) ||
    (source === "MacIntel" && navigator.maxTouchPoints > 1);
  const os = onPhone ? "" : /Win/i.test(source) ? "windows" :
    /Mac/i.test(source) ? "macos" : /Linux/i.test(source) ? "linux" : "";
  const quick = $("#quick-download");
  if (os === "windows" || os === "macos") {
    const anchor = $("#" + os + " a[download]");
    quick.href = anchor.href;
    quick.download = "";
    $("span", quick).textContent = anchor.textContent;
    setIcon(quick, os);
  } else if (os === "linux") {
    quick.href = "#terminal";
    $("span", quick).textContent = "Get RAMP for Linux";
    setIcon(quick, "terminal");
  }

  const nav = $("#navigation");
  const menu = $(".menu-toggle");
  const chooser = $(".chooser");
  const platforms = $("#platforms");
  chooser.hidden = false;
  menu.hidden = false;
  function toggle(button, open) {
    button.setAttribute("aria-expanded", String(open));
    if (button === menu) {
      nav.classList.toggle("open", open);
      menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    } else platforms.hidden = !open;
  }
  for (const button of [menu, chooser]) {
    const panel = $("#" + button.getAttribute("aria-controls"));
    button.addEventListener("click", () => {
      toggle(button, button.getAttribute("aria-expanded") !== "true");
      if (button === menu && nav.classList.contains("open")) $("a", nav).focus();
    });
    document.addEventListener("click", event => {
      if (!button.contains(event.target)) toggle(button, false);
    });
    document.addEventListener("focusin", event => {
      if (!button.contains(event.target) && !panel.contains(event.target)) toggle(button, false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        toggle(button, false);
        button.focus();
      }
    });
  }
  mobile.addEventListener("change", () => toggle(menu, false));

  // Autoplay the explanation only while the graph is on screen.
  const graph = $(".monitor");
  const steps = all(".steps button");
  const playback = $("#playback");
  const line = $("#levels");
  const clip = $("#window rect");
  const point = $("#point");
  const phases = [
    {x:194, value:"6.38 m", trend:"Steady", color:"#9addc9",
      detail:"The river is within its usual range."},
    {x:378, value:"7.02 m", trend:"Rising fast", color:"#f5cd7d",
      detail:"A rise of 64 cm in two hours triggers a rapid rise alert."},
    {x:470, value:"7.16 m", trend:"Above watch", color:"#ffa76c",
      detail:"The water has passed 7.10 m. RAMP sends a watch alert."}
  ];
  let phase = 0;
  let playing = !reduced.matches;
  let inView = false;
  let timer, frame;
  function draw(x) {
    // Match the point to the piecewise linear graph between quarter-hour readings.
    let lo = 0, hi = line.getTotalLength();
    for (let n = 0; n < 14; n++) {
      const mid = (lo + hi) / 2;
      if (line.getPointAtLength(mid).x < x) lo = mid;
      else hi = mid;
    }
    const {y} = line.getPointAtLength(hi);
    clip.setAttribute("width", x);
    point.setAttribute("transform", "translate(" + x + " " + y + ")");
  }
  function showPhase(index, animate = true) {
    phase = index;
    const next = phases[phase];
    graph.style.setProperty("--signal", next.color);
    steps.forEach((step, i) => step.setAttribute("aria-pressed", String(i === phase)));
    $("#metres").textContent = next.value;
    $("#trend").textContent = next.trend;
    $("#example-note").textContent = next.detail;
    cancelAnimationFrame(frame);
    if (!animate || reduced.matches) return draw(next.x);
    const from = Number(clip.getAttribute("width"));
    const start = performance.now();
    function move(now) {
      const t = Math.min(1, (now - start) / 920);
      draw(from + (next.x - from) * (.5 - .5 * Math.cos(t * Math.PI)));
      if (t < 1) frame = requestAnimationFrame(move);
    }
    frame = requestAnimationFrame(move);
  }
  function schedule() {
    clearInterval(timer);
    setIcon(playback, playing ? "pause" : "play");
    playback.setAttribute("aria-label", playing ? "Pause the example" : "Play the example");
    if (playing && inView && !document.hidden) {
      timer = setInterval(() => showPhase((phase + 1) % phases.length), 5100);
    } else showPhase(phase, false);
  }
  playback.hidden = false;
  playback.addEventListener("click", () => {
    playing = !playing;
    schedule();
  });
  steps.forEach((step, i) => step.addEventListener("click", () => {
    playing = false;
    schedule();
    showPhase(i);
  }));
  reduced.addEventListener("change", () => {
    playing = !reduced.matches;
    schedule();
  });
  document.addEventListener("visibilitychange", schedule);
  schedule();
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }, {threshold:.3}).observe(graph);

  function setupSwitch(parent, selector, initial) {
    const group = $(".switch", parent);
    const buttons = all("button", group);
    const panels = all(selector, parent);
    function select(index) {
      panels.forEach((panel, i) => {
        panel.hidden = i !== index;
        buttons[i].setAttribute("aria-pressed", String(i === index));
      });
    }
    group.hidden = false;
    buttons.forEach((button, i) => button.addEventListener("click", () => select(i)));
    select(initial);
  }
  setupSwitch($(".gallery"), "figure", 0);
  setupSwitch($(".installer"), ".os", os === "linux" ? 2 : os === "macos" ? 1 : 0);
  all(".os h3").forEach(heading => heading.hidden = true);

  const dialog = $("dialog");
  if (dialog.showModal) {
    all(".enlarge").forEach(link => link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const shot = $("img", dialog);
      shot.src = link.href;
      shot.alt = $("img", link).alt;
      dialog.showModal();
    }));
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  }

  for (const code of all(".os pre code")) {
    const copy = document.createElement("button");
    copy.className = "copy";
    copy.textContent = "Copy commands";
    copy.setAttribute("aria-live", "polite");
    let reset;
    copy.addEventListener("click", async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(code.textContent);
        copy.textContent = "Copied ✓";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = "Selected — copy manually";
      }
      reset = setTimeout(() => copy.textContent = "Copy commands", 2400);
    });
    code.parentElement.after(copy);
  }
  const commands = $("#commands");
  function openCommands() {
    if (location.hash === "#commands") commands.open = true;
  }
  openCommands();
  window.addEventListener("hashchange", openCommands);
  $('a[href="#commands"]').addEventListener("click", () => commands.open = true);
})();
