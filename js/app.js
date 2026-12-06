/**
 * app.js — shared behaviors, i18n renderer, theme, forms.
 * Dependencies: i18n.js must be loaded first (defines global I18N).
 * Using var/function so this file can load as a classic script
 * on static hosting without module MIME support.
 */

(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var LANG_KEY = "portfolio.lang";
  var THEME_KEY = "portfolio.theme";
  var dict = window.I18N || {};

  /* ---------------- Language helpers ---------------- */

  function normalizeLang(value) {
    if (!value) return null;
    var code = String(value).toLowerCase();
    if (code.indexOf("kk") === 0) return "kk";
    if (code.indexOf("ru") === 0) return "ru";
    if (code.indexOf("en") === 0) return "en";
    return null;
  }

  function getSavedLang() {
    try {
      return normalizeLang(localStorage.getItem(LANG_KEY));
    } catch (e) {
      return null;
    }
  }

  function detectBrowserLang() {
    if (navigator.language) return normalizeLang(navigator.language);
    if (navigator.languages && navigator.languages.length) {
      return normalizeLang(navigator.languages[0]);
    }
    return null;
  }

  function getCurrentLang() {
    return document.documentElement.getAttribute("lang") || DEFAULT_LANG;
  }

  /* ---------------- i18n renderer ---------------- */

  function t(key) {
    var lang = getCurrentLang();
    var langDict = dict[lang] || {};
    if (Object.prototype.hasOwnProperty.call(langDict, key)) {
      return langDict[key];
    }
    return key;
  }

  function translatePage() {
    var lang = getCurrentLang();
    var langDict = dict[lang] || {};
    var fallback = dict[DEFAULT_LANG] || {};

    document.documentElement.setAttribute("lang", lang);
    document.title = langDict["doc.title"] || fallback["doc.title"] || document.title;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var value = langDict[key] || fallback[key];
      if (typeof value === "string") nodes[i].textContent = value;
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var a = 0; a < ariaNodes.length; a++) {
      var akey = ariaNodes[a].getAttribute("data-i18n-aria");
      var avalue = langDict[akey] || fallback[akey];
      if (typeof avalue === "string") ariaNodes[a].setAttribute("aria-label", avalue);
    }

    var phNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var p = 0; p < phNodes.length; p++) {
      var pkey = phNodes[p].getAttribute("data-i18n-placeholder");
      var pvalue = langDict[pkey] || fallback[pkey];
      if (typeof pvalue === "string") phNodes[p].setAttribute("placeholder", pvalue);
    }

    updateLangSwitcher(lang);
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function updateLangSwitcher(lang) {
    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-lang") === lang ? "true" : "false");
    }
  }

  function setLang(lang, save) {
    var normalized = normalizeLang(lang) || DEFAULT_LANG;
    var current = getCurrentLang();
    if (normalized === current) return;
    if (save) {
      try { localStorage.setItem(LANG_KEY, normalized); } catch (e) { /* private mode */ }
    }
    document.documentElement.setAttribute("lang", normalized);
    translatePage();
    if (window.MatchTracker) window.MatchTracker.refresh();
  }

  /* ---------------- Header controls ---------------- */

  function initLangSwitcher() {
    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        setLang(this.getAttribute("data-lang"), true);
      });
    }
  }

  function initTheme() {
    var toggle = document.getElementById("theme-toggle");
    var root = document.documentElement;

    function apply(theme, save) {
      root.setAttribute("data-theme", theme);
      if (save) {
        try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* private mode */ }
      }
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next, true);
      });
    }

    var stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch (e) { /* private mode */ }
    if (stored === "dark" || stored === "light") {
      apply(stored, false);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      apply("dark", false);
    }
  }

  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function close() {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("open", !isOpen);
    });

    nav.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") close();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) close();
    });
  }

  /* ---------------- Modals ---------------- */

  function initModals() {
    var openers = document.querySelectorAll("[data-open-modal]");
    for (var i = 0; i < openers.length; i++) {
      openers[i].addEventListener("click", function () {
        var dialog = document.getElementById(this.getAttribute("data-open-modal"));
        if (dialog && typeof dialog.showModal === "function") dialog.showModal();
      });
    }

    var closers = document.querySelectorAll("[data-close-modal]");
    for (var c = 0; c < closers.length; c++) {
      closers[c].addEventListener("click", function () {
        var dialog = this.closest("dialog");
        if (dialog && dialog.open) dialog.close();
      });
    }

    document.addEventListener("click", function (e) {
      if (e.target instanceof HTMLDialogElement && e.target.open) e.target.close();
    });
  }

  /* ---------------- Scroll reveal ---------------- */

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add("visible");
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    for (var j = 0; j < items.length; j++) observer.observe(items[j]);
  }

  /* ---------------- Helpers shared by forms ---------------- */

  function setFieldError(input, messageKey) {
    var errorEl = document.getElementById(input.getAttribute("aria-describedby"));
    if (messageKey) {
      input.classList.add("invalid");
      if (errorEl) {
        errorEl.textContent = t(messageKey);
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

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  /* ---------------- Contact form (client-side only) ---------------- */

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var preview = document.getElementById("contact-preview");
    var nameInput = document.getElementById("cf-name");
    var emailInput = document.getElementById("cf-email");
    var messageInput = document.getElementById("cf-message");

    function validate() {
      var ok = true;
      if (nameInput.value.trim().length < 2) {
        setFieldError(nameInput, "form.err.name");
        ok = false;
      } else setFieldError(nameInput, null);

      if (!isEmail(emailInput.value.trim())) {
        setFieldError(emailInput, "form.err.email");
        ok = false;
      } else setFieldError(emailInput, null);

      if (messageInput.value.trim().length < 10) {
        setFieldError(messageInput, "form.err.message");
        ok = false;
      } else setFieldError(messageInput, null);

      return ok;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        preview.hidden = true;
        preview.textContent = "";
        var firstInvalid = form.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      preview.textContent =
        t("form.preview.title") + "\n" +
        t("form.name") + ": " + nameInput.value.trim() + "\n" +
        t("form.email") + ": " + emailInput.value.trim() + "\n" +
        t("form.message") + ": " + messageInput.value.trim();
      preview.hidden = false;
    });

    [nameInput, emailInput, messageInput].forEach(function (input) {
      input.addEventListener("input", function () {
        if (input.classList.contains("invalid")) validate();
      });
    });

    document.addEventListener("langchange", function () {
      var hasErrors = form.querySelector(".invalid");
      if (hasErrors) validate();
      if (!preview.hidden && preview.textContent) {
        preview.hidden = true;
        preview.textContent = "";
      }
    });
  }

  /* ---------------- Boot ---------------- */

  document.addEventListener("DOMContentLoaded", function () {
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    var initial = getSavedLang() || detectBrowserLang() || DEFAULT_LANG;
    document.documentElement.setAttribute("lang", initial);
    translatePage();

    initTheme();
    initLangSwitcher();
    initNav();
    initModals();
    initReveal();
    initContactForm();

    if (window.SortingVisualizer) window.SortingVisualizer.init();
    if (window.MatchTracker) window.MatchTracker.init();
  });
})();
