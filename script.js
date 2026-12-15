(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById("themeToggle");
  const languageButton = document.getElementById("languageToggle");
  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const header = document.querySelector(".header");
  const heroArt = document.querySelector(".hero-art");
  const footer = document.querySelector(".footer");
  const backToTop = document.querySelector(".back-to-top");
  const year = document.getElementById("year");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = motionPreference.matches;

  const safeGet = (key) => {
    try { return localStorage.getItem(key); }
    catch (_) { return null; }
  };
  const safeSet = (key, value) => {
    try { localStorage.setItem(key, value); }
    catch (_) { /* Storage may be unavailable. */ }
  };

  if (year) year.textContent = String(new Date().getFullYear());

  function updateThemeButton() {
    const dark = root.dataset.theme === "dark";
    const themeLabel = root.lang === "hi"
      ? (dark ? "लाइट थीम पर जाएँ" : "डार्क थीम पर जाएँ")
      : (dark ? "Switch to light theme" : "Switch to dark theme");
    themeButton.setAttribute("aria-label", themeLabel);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = dark ? "#10151d" : "#f6f3ec";
  }

  const savedTheme = safeGet("cjaa-theme");
  if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
  else root.dataset.theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  updateThemeButton();

  themeButton.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    safeSet("cjaa-theme", root.dataset.theme);
    updateThemeButton();
  });

  let currentLanguage = safeGet("cjaa-language") === "hi" ? "hi" : "en";
  function setLanguage(language) {
    currentLanguage = language;
    root.lang = language;
    document.querySelectorAll("[data-en][data-hi]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    document.querySelectorAll("[data-en-label][data-hi-label]").forEach((element) => {
      element.setAttribute("aria-label", element.dataset[`${language}Label`]);
    });
    languageButton.textContent = language === "en" ? "हिन्दी" : "English";
    languageButton.setAttribute("aria-label", language === "en" ? "Switch to Hindi" : "भाषा अंग्रेज़ी में बदलें");
    languageButton.lang = language === "en" ? "hi" : "en";
    updateThemeButton();
    const menuOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-label", language === "en"
      ? (menuOpen ? "Close navigation" : "Open navigation")
      : (menuOpen ? "मुख्य मेनू बंद करें" : "मुख्य मेनू खोलें"));
    safeSet("cjaa-language", language);
  }
  languageButton.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "hi" : "en"));
  setLanguage(currentLanguage);

  function closeMenu(returnFocus = false) {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", currentLanguage === "en" ? "Open navigation" : "मुख्य मेनू खोलें");
    if (returnFocus) {
      try { menuButton.focus({ preventScroll: true }); }
      catch (_) { menuButton.focus(); }
    }
  }

  menuButton.addEventListener("click", () => {
    const opening = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(opening));
    menuButton.setAttribute("aria-label", opening
      ? (currentLanguage === "en" ? "Close navigation" : "मुख्य मेनू बंद करें")
      : (currentLanguage === "en" ? "Open navigation" : "मुख्य मेनू खोलें"));
    nav.classList.toggle("open", opening);
  });
  const mobileViewport = window.matchMedia("(max-width: 980px)");
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu(mobileViewport.matches)));
  document.addEventListener("pointerdown", (event) => {
    if (menuButton.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") closeMenu(true);
  });
  const onViewportChange = (event) => {
    if (!event.matches) closeMenu();
  };
  if (mobileViewport.addEventListener) mobileViewport.addEventListener("change", onViewportChange);
  else mobileViewport.addListener(onViewportChange);

  if (backToTop) {
    let isVisible = null;
    const onScroll = () => {
      const nextVisibility = window.scrollY > 420;
      if (nextVisibility === isVisible) return;
      isVisible = nextVisibility;
      backToTop.classList.toggle("visible", isVisible);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (footer) {
    const updateFooterVisibility = (visible) => root.classList.toggle("footer-visible", visible);
    if ("IntersectionObserver" in window) {
      const footerObserver = new IntersectionObserver(([entry]) => {
        updateFooterVisibility(entry.isIntersecting);
      }, { threshold: 0 });
      footerObserver.observe(footer);
    } else {
      const onScroll = () => {
        const bounds = footer.getBoundingClientRect();
        updateFooterVisibility(bounds.top < window.innerHeight && bounds.bottom > 0);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      onScroll();
    }
  }

  let heroArtVisible = false;
  function updateHeroArtMotion() {
    if (!heroArt) return;
    heroArt.toggleAttribute("data-motion-paused", reducedMotion || document.hidden || !heroArtVisible);
  }
  if (heroArt && "IntersectionObserver" in window) {
    const heroArtObserver = new IntersectionObserver(([entry]) => {
      heroArtVisible = entry.isIntersecting;
      updateHeroArtMotion();
    }, { threshold: 0.05 });
    heroArtObserver.observe(heroArt);
  }
  document.addEventListener("visibilitychange", updateHeroArtMotion);
  updateHeroArtMotion();

  const faqCloseTimers = new WeakMap();
  const onMotionPreferenceChange = (event) => {
    reducedMotion = event.matches;
    updateHeroArtMotion();
    if (reducedMotion) {
      document.querySelectorAll('.faq-list details[data-faq-state="closing"]').forEach((details) => {
        const timer = faqCloseTimers.get(details);
        if (timer) window.clearTimeout(timer);
        faqCloseTimers.delete(details);
        details.open = false;
        details.dataset.faqState = "closed";
      });
    }
  };
  if (motionPreference.addEventListener) motionPreference.addEventListener("change", onMotionPreferenceChange);
  else motionPreference.addListener(onMotionPreferenceChange);

  document.querySelectorAll(".faq-list details").forEach((details) => {
    const summary = details.querySelector("summary");
    const answer = details.querySelector(".faq-answer");
    details.dataset.faqState = details.open ? "open" : "closed";

    const finishClosing = () => {
      if (details.dataset.faqState !== "closing") return;
      const closeTimer = faqCloseTimers.get(details);
      if (closeTimer) window.clearTimeout(closeTimer);
      faqCloseTimers.delete(details);
      details.open = false;
      details.dataset.faqState = "closed";
    };
    answer.addEventListener("transitionend", (transitionEvent) => {
      if (transitionEvent.target === answer && transitionEvent.propertyName === "grid-template-rows") finishClosing();
    });

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      const previousTimer = faqCloseTimers.get(details);
      if (previousTimer) {
        window.clearTimeout(previousTimer);
        faqCloseTimers.delete(details);
      }

      if (!details.open || details.dataset.faqState === "closing") {
        details.open = true;
        details.dataset.faqState = "open";
        return;
      }

      if (motionPreference.matches) {
        details.open = false;
        details.dataset.faqState = "closed";
        return;
      }
      details.dataset.faqState = "closing";
      // Safety net for browsers that skip transitionend; CSS disclosure motion is 180ms.
      faqCloseTimers.set(details, window.setTimeout(finishClosing, 220));
    });
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver((entries) => {
      const activeEntry = entries
        .filter((entry) => entry.isIntersecting)
        .reduce((best, entry) => !best || entry.intersectionRatio > best.intersectionRatio ? entry : best, null);
      if (!activeEntry) return;
      navLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${activeEntry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach((section) => activeObserver.observe(section));
  }
})();
