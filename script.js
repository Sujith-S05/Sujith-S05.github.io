
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("js-ready");

  // 1. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });

  // 2. DARK / LIGHT THEME
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  function updateThemeIcon(theme) {
    themeIcon.textContent = theme === "dark" ? "☀" : "☾";
  }

  themeToggle.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
    updateThemeIcon(newTheme);
  });

  // 3. TYPING ANIMATION
  const typingText = document.getElementById("typingText");

  const roles = [
    "Computer Science Student",
    "Aspiring Software Developer",
    "Full Stack Learner",
    "Technology Enthusiast"
  ];

  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeEffect() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
      typingText.textContent =
        currentRole.substring(0, characterIndex + 1);
      characterIndex++;

      if (characterIndex === currentRole.length) {
        deleting = true;
        setTimeout(typeEffect, 1300);
        return;
      }
    } else {
      typingText.textContent =
        currentRole.substring(0, characterIndex - 1);
      characterIndex--;

      if (characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(typeEffect, deleting ? 45 : 85);
  }

  typeEffect();

  // 4. SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // 5. ANIMATED ACHIEVEMENT COUNTER
  const counters = document.querySelectorAll(".counter");

  function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    const decimals = Number(counter.dataset.decimals || 0);
    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = target * easedProgress;

      counter.textContent = currentValue.toFixed(decimals);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toFixed(decimals);
      }
    }

    requestAnimationFrame(updateCounter);
  }

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  } else {
    counters.forEach(counter => {
      counter.textContent = Number(counter.dataset.target).toFixed(
        Number(counter.dataset.decimals || 0)
      );
    });
  }

  // 6. SCROLL PROGRESS BAR
  const scrollProgress = document.getElementById("scrollProgress");

  function updateScrollProgress() {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

    scrollProgress.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", updateScrollProgress);
  updateScrollProgress();

  // 7. FOOTER YEAR
  document.getElementById("year").textContent =
    new Date().getFullYear();

  // 8. CONTACT FORM - OPENS EMAIL APPLICATION

  // 8. CONTACT FORM - REDIRECT TO WHATSAPP
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const message = document.getElementById("visitorMessage").value.trim();

    if (!name || !email || !message) {
      alert("Please complete all the fields.");
      return;
    }

    // Replace this with your WhatsApp number.
    // Include country code, without + or spaces.
    const whatsappNumber = "91YOURNUMBER";

    const whatsappMessage =
      `Hello Sujith!\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n\n` +
      `Message:\n${message}`;

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });


  // 9. MOUSE FOLLOWING SPOTLIGHT
  const interactiveCards = document.querySelectorAll(
    ".skill-card, .project-card, .education-card, " +
    ".education-highlight, .achievement-card, .mini-card, .timeline-card"
  );

  interactiveCards.forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  // 10. SUBTLE 3D CARD TILT ON DESKTOP
  const tiltCards = document.querySelectorAll(
    ".skill-card, .project-card, .education-card, .achievement-card"
  );

  const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (canHover) {
    tiltCards.forEach(card => {
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 7;
        const rotateX = (0.5 - y) * 7;

        card.style.transform =
          `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 11. LIVE GITHUB PUBLIC ACTIVITY TIMELINE
  const githubTimeline = document.getElementById("githubTimeline");

  async function loadGitHubActivity() {
    if (!githubTimeline) return;

    try {
      const response = await fetch(
        "https://api.github.com/users/Sujith-S05/events/public?per_page=10",
        {
          headers: { "Accept": "application/vnd.github+json" }
        }
      );

      if (!response.ok) {
        throw new Error("GitHub activity could not be loaded.");
      }

      const events = await response.json();

      if (!events.length) {
        githubTimeline.innerHTML =
          "<p>No recent public GitHub activity was found.</p>";
        return;
      }

      const eventNames = {
        PushEvent: "Pushed commits",
        CreateEvent: "Created a repository or branch",
        PullRequestEvent: "Worked on a pull request",
        IssuesEvent: "Updated an issue",
        IssueCommentEvent: "Commented on an issue",
        WatchEvent: "Starred a repository",
        ForkEvent: "Forked a repository",
        ReleaseEvent: "Published a release"
      };

      githubTimeline.innerHTML = events.map(event => {
        const action = eventNames[event.type] || "GitHub activity";
        const repoName = event.repo?.name || "GitHub repository";
        const repoUrl = `https://github.com/${repoName}`;
        const date = new Date(event.created_at);

        return `
          <article class="github-event">
            <strong>${action}</strong>
            <p>${repoName}</p>
            <a href="${repoUrl}" target="_blank"
               rel="noopener noreferrer">View repository ↗</a>
            <time datetime="${date.toISOString()}">
              ${date.toLocaleString()}
            </time>
          </article>
        `;
      }).join("");

    } catch (error) {
      githubTimeline.innerHTML = `
        <p>Unable to load the live activity right now.
        <a href="https://github.com/Sujith-S05?tab=activity"
           target="_blank" rel="noopener noreferrer">
           View your GitHub activity directly ↗
        </a></p>
      `;
    }
  }

  loadGitHubActivity();
  // Refresh the activity feed every 5 minutes while the page is open.
  setInterval(loadGitHubActivity, 5 * 60 * 1000);

});
