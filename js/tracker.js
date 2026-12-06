/**
 * tracker.js — Football Match Tracker with localStorage persistence.
 * Requires app.js to be loaded first (sets document language and
 * dispatches "langchange").
 */
(function () {
  "use strict";

  var STORAGE_KEY = "portfolio.matches";
  var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  var matches = [];

  function t(key) {
    var lang = document.documentElement.getAttribute("lang") || "en";
    var d = (window.I18N && window.I18N[lang]) || window.I18N["en"];
    return (d && d[key]) || key;
  }

  function months() {
    return t("months") || [];
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      var clean = [];
      for (var i = 0; i < parsed.length; i++) {
        var m = parsed[i] || {};
        if (typeof m.id !== "string") continue;
        if (typeof m.opponent !== "string" || !m.opponent.trim()) continue;
        if (!DATE_RE.test(m.date || "")) continue;
        var us = Number(m.scoreUs);
        var them = Number(m.scoreThem);
        if (!isFinite(us) || !isFinite(them)) continue;
        clean.push({ id: m.id, opponent: m.opponent.trim(), scoreUs: us, scoreThem: them, date: m.date });
      }
      return clean;
    } catch (e) {
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(matches));
    } catch (e) {
      /* storage unavailable (private mode / quota) — keep working in-memory */
    }
  }

  function formatShortDate(iso) {
    var parts = iso.split("-");
    if (parts.length !== 3) return iso;
    var monthNames = months();
    var monthIdx = parseInt(parts[1], 10) - 1;
    var month = monthNames[monthIdx] || parts[1];
    return parseInt(parts[2], 10) + " " + month + " " + parts[0];
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function render() {
    var list = document.getElementById("match-list");
    var emptyEl = document.getElementById("match-empty");
    var countEl = document.getElementById("match-count");
    if (!list || !emptyEl || !countEl) return;

    list.innerHTML = "";

    if (countEl) {
      countEl.textContent = t("track.count") + ": " + matches.length;
    }

    if (!matches.length) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    matches.forEach(function (match) {
      var li = document.createElement("li");
      li.className = "match-item";

      var outcomeKey =
        match.scoreUs > match.scoreThem ? "track.won" :
        match.scoreUs < match.scoreThem ? "track.lost" : "track.draw";
      var outcomeClass =
        match.scoreUs > match.scoreThem ? "won" :
        match.scoreUs < match.scoreThem ? "lost" : "draw";

      var info = document.createElement("div");
      info.className = "match-info";
      info.innerHTML =
        '<span class="match-opponent">' + escapeHtml(match.opponent) + "</span>" +
        '<span class="match-result ' + outcomeClass + '">' +
          match.scoreUs + " : " + match.scoreThem + " — " + t(outcomeKey) +
        "</span>" +
        '<time class="match-date" datetime="' + match.date + '">' + formatShortDate(match.date) + "</time>";

      var del = document.createElement("button");
      del.type = "button";
      del.className = "icon-btn match-delete";
      del.setAttribute("aria-label", t("track.delete") + ": " + match.opponent);
      del.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      del.addEventListener("click", function () {
        matches = matches.filter(function (m) { return m.id !== match.id; });
        save();
        render();
      });

      li.appendChild(info);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  function setError(input, key) {
    var errorEl = document.getElementById(input.getAttribute("aria-describedby"));
    if (key) {
      input.classList.add("invalid");
      if (errorEl) {
        errorEl.textContent = t(key);
        errorEl.hidden = false;
      }
    } else {
      input.classList.remove("invalid");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    }
  }

  function initForm() {
    var form = document.getElementById("match-form");
    if (!form) return;

    var opponent = document.getElementById("mf-opponent");
    var scoreUs = document.getElementById("mf-score-us");
    var scoreThem = document.getElementById("mf-score-them");
    var date = document.getElementById("mf-date");

    function maxDate() {
      var d = new Date();
      var mm = String(d.getMonth() + 1).padStart(2, "0");
      var dd = String(d.getDate()).padStart(2, "0");
      return d.getFullYear() + "-" + mm + "-" + dd;
    }

    date.max = maxDate();

    function validate() {
      var ok = true;
      var invalid = [];

      if (opponent.value.trim().length < 2) {
        setError(opponent, "track.err.opponent");
        invalid.push(opponent);
        ok = false;
      } else setError(opponent, null);

      var us = Number(scoreUs.value);
      var them = Number(scoreThem.value);
      var validScore =
        scoreUs.value !== "" &&
        Number.isInteger(us) && us >= 0 && us <= 99 &&
        Number.isInteger(them) && them >= 0 && them <= 99;
      if (!validScore) {
        setError(scoreUs, "track.err.score");
        invalid.push(scoreUs);
        ok = false;
      } else setError(scoreUs, null);

      if (!DATE_RE.test(date.value) || date.value > date.max) {
        setError(date, "track.err.date");
        invalid.push(date);
        ok = false;
      } else setError(date, null);

      return { ok: ok, invalid: invalid };
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var result = validate();
      if (!result.ok) {
        result.invalid[0].focus();
        return;
      }
      matches.unshift({
        id: "m" + Date.now() + Math.random().toString(36).slice(2, 7),
        opponent: opponent.value.trim(),
        scoreUs: Number(scoreUs.value),
        scoreThem: Number(scoreThem.value),
        date: date.value
      });
      save();
      render();
      form.reset();
      date.max = maxDate();
      opponent.focus();
    });

    [opponent, scoreUs, scoreThem, date].forEach(function (input) {
      input.addEventListener("input", function () {
        if (input.classList.contains("invalid")) validate();
      });
    });
  }

  function init() {
    matches = load();
    initForm();
    render();
  }

  window.MatchTracker = {
    init: init,
    refresh: function () {
      document.getElementById("match-form").reset();
      render();
    }
  };
})();
