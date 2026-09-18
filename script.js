/* =========================================================
   ATTAR PRIBADI — VANILLA JS
   ========================================================= */

(() => {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const menuToggle = document.querySelector(".menu-toggle");
  const navWrap = document.querySelector(".nav-wrap");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];

  // ---------------------------------------------------------
  // DARK / LIGHT MODE — pilihan disimpan di localStorage
  // ---------------------------------------------------------
  const savedTheme = localStorage.getItem("attar-theme");
  if (savedTheme === "light") root.dataset.theme = "light";

  const syncThemeColor = () => {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", root.dataset.theme === "light" ? "#f4f7fb" : "#050811");
    }
  };

  syncThemeColor();

  themeToggle?.addEventListener("click", () => {
    const isLight = root.dataset.theme === "light";
    if (isLight) {
      delete root.dataset.theme;
      localStorage.setItem("attar-theme", "dark");
    } else {
      root.dataset.theme = "light";
      localStorage.setItem("attar-theme", "light");
    }
    syncThemeColor();
  });

  // ---------------------------------------------------------
  // MOBILE MENU
  // ---------------------------------------------------------
  menuToggle?.addEventListener("click", () => {
    const open = navWrap.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navWrap.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Buka menu");
    });
  });

  // ---------------------------------------------------------
  // SCROLL REVEAL — IntersectionObserver
  // ---------------------------------------------------------
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");

  if (!reducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // ---------------------------------------------------------
  // ACTIVE NAV ITEM
  // ---------------------------------------------------------
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Close menu if viewport becomes desktop-sized.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      navWrap?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
  });

  // ---------------------------------------------------------
  // SUBTLE AMBIENT PARTICLES
  // ---------------------------------------------------------
  const particleLayer = document.querySelector(".particles");
  if (!reducedMotion && particleLayer) {
    const count = window.innerWidth < 700 ? 14 : 24;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("span");
      particle.className = "particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.setProperty("--duration", `${7 + Math.random() * 9}s`);
      particle.style.setProperty("--delay", `${-Math.random() * 10}s`);
      particle.style.setProperty("--drift", `${-18 + Math.random() * 36}px`);
      fragment.appendChild(particle);
    }
    particleLayer.appendChild(fragment);
  }

  // ---------------------------------------------------------
  // DESKTOP CURSOR GLOW — intentionally very subtle
  // ---------------------------------------------------------
  const cursorGlow = document.querySelector(".cursor-glow");
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (!reducedMotion && finePointer && cursorGlow) {
    let targetX = -300;
    let targetY = -300;
    let currentX = targetX;
    let currentY = targetY;

    window.addEventListener("pointermove", (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursorGlow.style.opacity = "1";
    }, { passive: true });

    window.addEventListener("pointerleave", () => {
      cursorGlow.style.opacity = "0";
    });

    const animateGlow = () => {
      currentX += (targetX - currentX) * 0.10;
      currentY += (targetY - currentY) * 0.10;
      cursorGlow.style.left = `${currentX}px`;
      cursorGlow.style.top = `${currentY}px`;
      requestAnimationFrame(animateGlow);
    };
    animateGlow();
  }

})();
