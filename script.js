
/* ==========================================
   SUJITH S. — PORTFOLIO INTERACTIONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // 1. THEME SWITCH
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  root.dataset.theme = savedTheme === "dark" ? "dark" : "light";

  function updateThemeButton() {
    const dark = root.dataset.theme === "dark";
    themeToggle.textContent = dark ? "☀" : "☾";
    themeToggle.setAttribute(
      "aria-label",
      dark ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    root.dataset.theme =
      root.dataset.theme === "dark" ? "light" : "dark";

    localStorage.setItem("portfolio-theme", root.dataset.theme);
    updateThemeButton();
  });

  // 2. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.textContent =
      navLinks.classList.contains("open") ? "✕" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });

  // 3. TYPING EFFECT
  const typingText = document.getElementById("typingText");

  const roles = [
    "Software Developer",
    "Full Stack Developer",
    "Web Developer",
    "Problem Solver"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    if (!typingText) return;

    const role = roles[roleIndex];

    charIndex += deleting ? -1 : 1;
    typingText.textContent = role.substring(0, charIndex);

    let delay = deleting ? 45 : 85;

    if (!deleting && charIndex === role.length) {
      deleting = true;
      delay = 1500;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    setTimeout(typeEffect, delay);
  }

  if (!reducedMotion) {
    typeEffect();
  } else {
    typingText.textContent = roles[0];
  }

  // 4. SCROLL REVEAL
  const revealItems = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("revealed"));
  }

  // 5. ANIMATED ACHIEVEMENT COUNTER
  const counters = document.querySelectorAll("[data-count]");

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.count);
      const decimals = Number(element.dataset.decimals || 0);
      const duration = reducedMotion ? 0 : 1600;
      const startTime = performance.now();

      function updateCounter(now) {
        const progress = duration === 0
          ? 1
          : Math.min((now - startTime) / duration, 1);

        const eased = 1 - Math.pow(1 - progress, 4);
        const value = target * eased;

        element.textContent = value.toFixed(decimals);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
      counterObserver.unobserve(element);
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // 6. SCROLL PROGRESS + HEADER
  const progressBar = document.getElementById("scrollProgress");
  const header = document.getElementById("header");
  const backToTop = document.getElementById("backToTop");

  function onScroll() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progressBar.style.width = `${progress}%`;
    header.classList.toggle("scrolled", window.scrollY > 30);
    backToTop.classList.toggle("show", window.scrollY > 500);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
    });
  });

  // 7. ACTIVE NAVIGATION
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      navItems.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => sectionObserver.observe(section));

  // 8. PROJECT CARD TILT — DESKTOP
  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".project-card").forEach(card => {
      card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 7;
        const rotateX = (0.5 - y) * 7;

        card.style.transform =
          `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 9. CURSOR GLOW
  const glow = document.getElementById("cursorGlow");

  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", event => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });
  } else {
    glow.style.display = "none";
  }

  // 10. PARTICLE BACKGROUND
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");

  let particles = [];
  let width = 0;
  let height = 0;
  let animationFrame;

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(
      45,
      Math.floor(width / 28)
    );

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.5,
      speed: Math.random() * 0.25 + 0.08,
      drift: (Math.random() - 0.5) * 0.25
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, width, height);

    const dark = root.dataset.theme === "dark";
    const color = dark
      ? "rgba(228,182,95,.38)"
      : "rgba(180,122,25,.28)";

    particles.forEach(particle => {
      particle.y -= particle.speed;
      particle.x += particle.drift;

      if (particle.y < -5) {
        particle.y = height + 5;
        particle.x = Math.random() * width;
      }

      if (particle.x < -5) particle.x = width + 5;
      if (particle.x > width + 5) particle.x = -5;

      ctx.beginPath();
      ctx.arc(
        particle.x,
        particle.y,
        particle.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = color;
      ctx.fill();
    });

    animationFrame = requestAnimationFrame(drawParticles);
  }

  resizeCanvas();

  if (!reducedMotion) {
    drawParticles();
  }

  window.addEventListener("resize", resizeCanvas);

  // 11. CONTACT LINKS
  // Email links use the user's email address directly.

  // 12. CURRENT YEAR
  document.getElementById("year").textContent =
    new Date().getFullYear();

});
