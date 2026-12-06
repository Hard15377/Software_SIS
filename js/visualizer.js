/**
 * visualizer.js — Sorting Algorithm Visualizer (Bubble & Selection Sort).
 * Requires app.js to be loaded first (sets document language and
 * dispatches "langchange").
 */
(function () {
  "use strict";

  var PALETTES = {
    light: { bar: "#0f766e", active: "#f59e0b", done: "#15803d", track: "#e2e5e9" },
    dark: { bar: "#2dd4bf", active: "#fbbf24", done: "#4ade80", track: "#2c3238" }
  };

  var state = {
    values: [],
    total: 40,
    active: null,   // index currently being compared/checked
    doneCount: 0,   // number of final-position bars from the right
    comparisons: 0,
    running: false,
    timer: null,
    speed: 25,      // steps per second (1..100)
    palette: PALETTES.light
  };

  var canvas, ctx, statusText, comparisonEl;

  function dpr() {
    return window.devicePixelRatio || 1;
  }

  function setupCanvas() {
    var ratio = dpr();
    var cssWidth = canvas.clientWidth || 640;
    canvas.width = Math.round(cssWidth * ratio);
    canvas.height = Math.round(280 * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }

  function shuffle() {
    stopTimer();
    state.values = [];
    for (var i = 0; i < state.total; i++) {
      state.values.push(Math.floor(Math.random() * 100) + 1);
    }
    state.comparisons = 0;
    state.active = null;
    state.doneCount = 0;
    updateComputation("vis.status.ready");
    draw();
  }

  function updateComputation(key) {
    if (statusText) statusText.textContent = t(key);
    updateCount();
  }

  function updateCount() {
    if (comparisonEl) comparisonEl.textContent = String(state.comparisons);
  }

  function draw() {
    if (!ctx) return;
    var cssWidth = canvas.clientWidth || 640;
    var cssHeight = 280;
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    var values = state.values;
    if (!values.length) return;

    var gap = 2;
    var barWidth = (cssWidth - gap * (values.length + 1)) / values.length;
    var maxValue = 100;
    var padding = 12;

    for (var i = 0; i < values.length; i++) {
      var h = (values[i] / maxValue) * (cssHeight - padding * 2);
      var x = gap + i * (barWidth + gap);
      var y = cssHeight - padding - h;

      if (i >= values.length - state.doneCount) ctx.fillStyle = state.palette.done;
      else if (i === state.active) ctx.fillStyle = state.palette.active;
      else ctx.fillStyle = state.palette.bar;

      ctx.fillRect(x, y, barWidth, h);
    }
  }

  function stopTimer() {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
    state.running = false;
  }

  function finish() {
    stopTimer();
    state.active = null;
    state.doneCount = state.values.length;
    updateComputation("vis.status.done");
    draw();
  }

  function selectionSortStep(pos) {
    // One pass = find the minimum in [pos..end] and swap it into place.
    var minIdx = pos;
    for (var j = pos + 1; j < state.values.length; j++) {
      state.comparisons++;
      if (state.values[j] < state.values[minIdx]) minIdx = j;
    }
    if (minIdx !== pos) {
      var tmp = state.values[pos];
      state.values[pos] = state.values[minIdx];
      state.values[minIdx] = tmp;
    }
    state.active = pos;
    state.doneCount = Math.max(state.doneCount, pos + 1);
    updateCount();
    draw();
    return pos + 1;
  }

  function bubbleSortStep(pass) {
    // One full bubble pass; returns true if any swap happened.
    var swapped = false;
    for (var i = 0; i < state.values.length - 1 - pass; i++) {
      state.comparisons++;
      if (state.values[i] > state.values[i + 1]) {
        var tmp = state.values[i];
        state.values[i] = state.values[i + 1];
        state.values[i + 1] = tmp;
        swapped = true;
      }
      state.active = i + 1;
    }
    state.doneCount = Math.min(state.values.length, pass + 1);
    updateCount();
    draw();
    return swapped;
  }

  function run() {
    if (state.running) return;
    if (!state.values.length) shuffle();

    state.running = true;
    var algorithm = document.getElementById("vis-algorithm").value;
    var step = 0;
    var pass = 0;

    updateComputation("vis.status.sorting");

    state.timer = setInterval(function () {
      if (algorithm === "selection") {
        if (step >= state.values.length) {
          finish();
          return;
        }
        step = selectionSortStep(step);
      } else {
        if (!bubbleSortStep(pass) || pass >= state.values.length) {
          finish();
          return;
        }
        pass++;
      }
    }, Math.max(10, Math.round(1000 / state.speed)));
  }

  function applySpeed() {
    state.speed = Number(document.getElementById("vis-speed").value) || 25;
    if (state.running) {
      stopTimer();
      run();
    }
  }

  function t(key) {
    var lang = document.documentElement.getAttribute("lang") || "en";
    var d = (window.I18N && window.I18N[lang]) || window.I18N["en"];
    return (d && d[key]) || key;
  }

  function init() {
    canvas = document.getElementById("vis-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    statusText = document.getElementById("vis-status-text");
    comparisonEl = document.getElementById("vis-comparison-count");

    function refreshPalette() {
      var theme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      state.palette = PALETTES[theme];
      draw();
    }

    document.getElementById("vis-shuffle").addEventListener("click", shuffle);
    document.getElementById("vis-sort").addEventListener("click", run);
    document.getElementById("vis-speed").addEventListener("input", applySpeed);

    document.getElementById("vis-algorithm").addEventListener("change", function () {
      shuffle();
    });

    document.addEventListener("langchange", function () {
      if (!state.running) {
        statusText.textContent = state.doneCount >= state.values.length && state.values.length
          ? t("vis.status.done")
          : t("vis.status.ready");
      }
    });

    window.addEventListener("resize", function () {
      setupCanvas();
    });

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      // wait for data-theme attribute change applied by app.js
      setTimeout(refreshPalette, 0);
    });

    refreshPalette();
    setupCanvas();
    shuffle();
  }

  window.SortingVisualizer = { init: init };
})();
