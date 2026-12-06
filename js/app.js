/* ============================================================
   Edige Ilesbek — Resume & Portfolio
   js/app.js — language switching, theme, menu, form, reveal
   Depends on window.I18N (loaded first via js/i18n.js).
   ============================================================ */

(function () {
  "use strict";

  var LANG_KEY = "ei-lang";
  var THEME_KEY = "ei-theme";
  var GREETINGS = { kk: "Сәлеметсіз бе, мен", ru: "Привет, я", en: "Hi, I'm" };
  var MAIL_TO = "edige.15377@gmail.com";
  var GITHUB_BASE = "https://github.com/Hard15377/";

  var PROJECT_LINKS = [
    "https://github.com/Hard15377/Software_SIS",
    "https://github.com/Hard15377/kbtu-dsa-visualizer",
    "https://github.com/Hard15377/football-match-tracker"
  ];

  var SKILL_TAGS = [
    "HTML5", "CSS3", "JavaScript", "Git & GitHub",
    "Algorithms & Data Structures", "Responsive Design", "i18n / l10n"
  ];

  var GH_ICON =
    '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">' +
    '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>' +
    "</svg>";

  /* ---------- i18n helpers ---------- */

  function t(path, lang) {
    var parts = path.split(".");
    var node = window.I18N[lang || currentLang];
    for (var i = 0; i < parts.length; i++) {
      if (node == null) return "";
      node = node[parts[i]];
    }
    return typeof node === "string" ? node : "";
  }

  function detectLang() {
    var saved = null;
    try {
      saved = localStorage.getItem(LANG_KEY);
    } catch (e) { /* storage unavailable */ }
    if (saved && window.I18N[saved]) return saved;
    var nav = (navigator.language || "kk").toLowerCase();
    if (nav.indexOf("kk") === 0) return "kk";
    if (nav.indexOf("ru") === 0) return "ru";
    return window.I18N.meta.defaultLang;
  }

  function applyLang(lang, keepScroll) {
    if (!window.I18N[lang]) lang = window.I18N.meta.defaultLang;
    currentLang = lang;

    var scrollY = window.scrollY;
    document.documentElement.setAttribute("lang", lang);
    document.title = window.I18N.titles[lang];

    var dict = window.I18N[lang];

    // Simple text swaps
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      var val = t(key, lang);
      if (val) el.textContent = val;
    }

    // aria-label swaps
    var arias = document.querySelectorAll("[data-i18n-aria-label]");
    for (var a = 0; a < arias.length; a++) {
      var val2 = t(arias[a].getAttribute("data-i18n-aria-label"), lang);
      if (val2) arias[a].setAttribute("aria-label", val2);
    }

    // Group aria-labels (lang switcher)
    var groups = document.querySelectorAll("[data-i18n-aria]");
    for (var g = 0; g < groups.length; g++) {
      var val3 = t(groups[g].getAttribute("data-i18n-aria"), lang);
      if (val3) groups[g].setAttribute("aria-label", val3);
    }

    // Placeholder swaps
    var phs = document.querySelectorAll("[data-i18n-placeholder]");
    for (var p = 0; p < phs.length; p++) {
      var val4 = t(phs[p].getAttribute("data-i18n-placeholder"), lang);
      if (val4) phs[p].setAttribute("placeholder", val4);
    }

    // Greeting kicker
    var kicker = document.querySelector(".hero-kicker");
    if (kicker) kicker.textContent = GREETINGS[lang] + " ";

    renderSubjects(dict);
    renderProjects(dict, lang);
    renderSkills();
    updateLangButtons(lang);

    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) { /* ignore */ }

    if (keepScroll) window.scrollTo(0, scrollY);
  }

  function updateLangButtons(lang) {
    var btns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-lang") === lang ? "true" : "false");
    }
  }

  /* ---------- Renderers (rebuilt on language change) ---------- */

  function renderSubjects(dict) {
    var grid = document.getElementById("subjects-grid");
    if (!grid) return;
    grid.innerHTML = "";
    dict.education.subjects.forEach(function (s) {
      var li = document.createElement("li");
      li.className = "subject-card reveal visible";
      var h = document.createElement("h4");
      h.textContent = s.name;
      var p = document.createElement("p");
      p.textContent = s.desc;
      li.appendChild(h);
      li.appendChild(p);
      grid.appendChild(li);
    });
  }

  function renderProjects(dict, lang) {
    var list = document.getElementById("project-list");
    if (!list) return;
    list.innerHTML = "";
    dict.projects.items.forEach(function (proj, idx) {
      var card = document.createElement("article");
      card.className = "project-card reveal visible";

      var h = document.createElement("h3");
      h.textContent = proj.name;
      card.appendChild(h);

      var p = document.createElement("p");
      p.textContent = proj.desc;
      card.appendChild(p);

      if (proj.tags && proj.tags.length) {
        var tags = document.createElement("ul");
        tags.className = "tags";
        proj.tags.forEach(function (tag) {
          var li = document.createElement("li");
          li.className = "tag";
          li.textContent = tag;
          tags.appendChild(li);
        });
        card.appendChild(tags);
      }

      var link = document.createElement("a");
      link.className = "project-link";
      link.href = PROJECT_LINKS[idx] || GITHUB_BASE;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.innerHTML = GH_ICON;
      link.appendChild(
        document.createTextNode(t("projects.viewOnGithub", lang))
      );
      link.setAttribute("aria-label", t("a11y.projectIcon", lang).replace("{name}", proj.name));
      card.appendChild(link);

      list.appendChild(card);
    });
  }

  function renderSkills() {
    var wrap = document.getElementById("skills-tags");
    if (!wrap) return;
    wrap.innerHTML = "";
    SKILL_TAGS.forEach(function (skill) {
      var li = document.createElement("li");
      li.className = "tag";
      li.textContent = skill;
      wrap.appendChild(li);
    });
  }

  /* ---------- Theme ---------- */

  function detectTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) { /* ignore */ }
    if (saved === "light" || saved === "dark") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) { /* ignore */ }
  }

  /* ---------- Mobile menu ---------- */

  function setupMenu() {
    var toggle = document.getElementById("menu-toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- Contact form (client-side only) ---------- */

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, errorEl, message) {
    var field = input.closest(".form-field");
    if (message) {
      if (field) field.classList.add("invalid");
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      if (field) field.classList.remove("invalid");
      errorEl.textContent = "";
      errorEl.hidden = true;
      input.removeAttribute("aria-invalid");
    }
  }

  function validateForm(lang) {
    var nameInput = document.getElementById("cf-name");
    var emailInput = document.getElementById("cf-email");
    var msgInput = document.getElementById("cf-message");
    var nameErr = document.getElementById("cf-name-error");
    var emailErr = document.getElementById("cf-email-error");
    var msgErr = document.getElementById("cf-message-error");

    var ok = true;
    var firstBad = null;

    var nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setError(nameInput, nameErr, t("contact.errors.name", lang));
      ok = false;
      firstBad = firstBad || nameInput;
    } else {
      setError(nameInput, nameErr, null);
    }

    if (!EMAIL_RE.test(emailInput.value.trim())) {
      setError(emailInput, emailErr, t("contact.errors.email", lang));
      ok = false;
      firstBad = firstBad || emailInput;
    } else {
      setError(emailInput, emailErr, null);
    }

    if (msgInput.value.trim().length < 10) {
      setError(msgInput, msgErr, t("contact.errors.message", lang));
      ok = false;
      firstBad = firstBad || msgInput;
    } else {
      setError(msgInput, msgErr, null);
    }

    if (firstBad) firstBad.focus();
    return ok;
  }

  function buildMailto(name, email, message) {
    var subject = "Edige Ilesbek — " + name;
    var body = message + "\n\n--\n" + name + " <" + email + ">";
    return (
      "mailto:" + MAIL_TO +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body)
    );
  }

  function setupForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var successEl = document.getElementById("cf-success");
    var panel = document.getElementById("preview-panel");
    var pvName = document.getElementById("pv-name");
    var pvEmail = document.getElementById("pv-email");
    var pvMessage = document.getElementById("pv-message");
    var pvMailto = document.getElementById("pv-mailto");
    var pvBack = document.getElementById("pv-back");
    var clearBtn = document.getElementById("cf-clear");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      successEl.hidden = true;

      if (!validateForm(currentLang)) {
        panel.hidden = true;
        return;
      }

      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var message = document.getElementById("cf-message").value.trim();

      pvName.textContent = name;
      pvEmail.textContent = email;
      pvMessage.textContent = message;
      pvMailto.href = buildMailto(name, email, message);

      form.hidden = true;
      panel.hidden = false;
      successEl.textContent = t("contact.success", currentLang);
      successEl.hidden = false;
      pvBack.focus();
    });

    function resetForm() {
      form.reset();
      form.hidden = false;
      panel.hidden = true;
      successEl.hidden = true;
      ["cf-name", "cf-email", "cf-message"].forEach(function (id) {
        var input = document.getElementById(id);
        setError(input, document.getElementById(id + "-error"), null);
      });
      document.getElementById("cf-name").focus();
    }

    pvBack.addEventListener("click", resetForm);
    clearBtn.addEventListener("click", resetForm);
  }

  /* ---------- Scroll reveal ---------- */

  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("visible"); });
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
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Init ---------- */

  var currentLang = window.I18N.meta.defaultLang;

  function init() {
    currentLang = detectLang();

    applyTheme(detectTheme());

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next =
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "light"
            : "dark";
        applyTheme(next);
      });
    }

    var printBtn = document.getElementById("print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    var langBtns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-lang"), true);
      });
    }

    setupMenu();
    setupForm();
    applyLang(currentLang, false);
    setupReveal();

    var yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
