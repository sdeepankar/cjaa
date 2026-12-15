(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById("themeToggle");
  const languageButton = document.getElementById("languageToggle");
  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const backToTop = document.querySelector(".back-to-top");
  const year = document.getElementById("year");
  const safeGet = (key) => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const safeSet = (key, value) => { try { localStorage.setItem(key, value); } catch (_) { /* Storage may be unavailable. */ } };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (year) year.textContent = String(new Date().getFullYear());

  const savedTheme = safeGet("cjaa-theme");
  if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
  else root.dataset.theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  function updateThemeButton() {
    const dark = root.dataset.theme === "dark";
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = dark ? "#10141d" : "#f7f6f2";
  }

  themeButton.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    safeSet("cjaa-theme", root.dataset.theme);
    updateThemeButton();
  });
  updateThemeButton();

  let currentLanguage = safeGet("cjaa-language") === "hi" ? "hi" : "en";
  function setLanguage(language) {
    currentLanguage = language;
    root.lang = language;
    document.querySelectorAll("[data-en][data-hi]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    languageButton.textContent = language === "en" ? "हिन्दी" : "English";
    languageButton.setAttribute("aria-label", language === "en" ? "Switch to Hindi" : "Switch to English");
    languageButton.lang = language === "en" ? "hi" : "en";
    safeSet("cjaa-language", language);
  }
  languageButton.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "hi" : "en"));
  setLanguage(currentLanguage);

  function closeMenu() {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", currentLanguage === "en" ? "Open navigation" : "मुख्य मेनू खोलें");
  }
  menuButton.addEventListener("click", () => {
    const opening = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(opening));
    menuButton.setAttribute("aria-label", opening ? (currentLanguage === "en" ? "Close navigation" : "मुख्य मेनू बंद करें") : (currentLanguage === "en" ? "Open navigation" : "मुख्य मेनू खोलें"));
    nav.classList.toggle("open", opening);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

  if (backToTop) {
    const onScroll = () => backToTop.classList.toggle("visible", window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else revealItems.forEach((item) => item.classList.add("visible"));

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach((section) => activeObserver.observe(section));
  }
})();
