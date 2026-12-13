(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById("themeToggle");
  const languageButton = document.getElementById("languageToggle");
  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  // Theme preference is saved locally in the visitor's browser.
  const savedTheme = localStorage.getItem("cjaa-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.dataset.theme = savedTheme;
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.dataset.theme = "dark";
  }

  function updateThemeButton() {
    const dark = root.dataset.theme === "dark";
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", dark ? "#000000" : "#f7f7f4");
  }

  themeButton.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("cjaa-theme", root.dataset.theme);
    updateThemeButton();
  });
  updateThemeButton();

  // Language switch changes all elements carrying data-en and data-hi.
  let currentLanguage = localStorage.getItem("cjaa-language") || "en";
  function setLanguage(language) {
    currentLanguage = language;
    root.lang = language;
    document.querySelectorAll("[data-en][data-hi]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    languageButton.textContent = language === "en" ? "हिंदी" : "English";
    languageButton.setAttribute("aria-label", language === "en" ? "Switch to Hindi" : "Switch to English");
    localStorage.setItem("cjaa-language", language);
  }
  languageButton.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "hi" : "en"));
  setLanguage(currentLanguage === "hi" ? "hi" : "en");

  // Mobile navigation.
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("open", !isOpen);
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });

  // Reveal sections once, with a reduced-motion fallback.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Tagline words illuminate in reading order as the section enters view.
  const tagline = document.querySelector(".word-reveal");
  if (tagline) {
    const language = currentLanguage;
    const text = tagline.dataset[language] || tagline.textContent;
    tagline.textContent = "";
    text.split(/\s+/).forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = word;
      span.style.transitionDelay = `${index * 75}ms`;
      tagline.appendChild(span);
      tagline.appendChild(document.createTextNode(" "));
    });
    const words = tagline.querySelectorAll(".word");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const wordObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("lit");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      words.forEach((word) => wordObserver.observe(word));
    } else {
      words.forEach((word) => word.classList.add("lit"));
    }
  }
})();
