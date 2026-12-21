
/* =========================================
   SUJITH S. - PORTFOLIO ANIMATION ENGINE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. LOADER
    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hide");
        }, 700);
    });

    // Fallback for slow loading
    setTimeout(() => {
        loader?.classList.add("hide");
    }, 2500);


    // 2. MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });


    // 3. DARK / LIGHT THEME
    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light");
    }

    function updateThemeIcon() {
        themeToggle.textContent =
            document.body.classList.contains("light") ? "☾" : "☀";
    }

    updateThemeIcon();

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light");

        localStorage.setItem(
            "portfolio-theme",
            document.body.classList.contains("light") ? "light" : "dark"
        );

        updateThemeIcon();
    });


    // 4. TYPING ANIMATION
    const typingText = document.getElementById("typingText");

    const roles = [
        "Software Developer",
        "CSE Student",
        "Full Stack Learner",
        "Problem Solver",
        "Tech Enthusiast"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function typeEffect() {
        const current = roles[roleIndex];

        if (!deleting) {
            typingText.textContent =
                current.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === current.length) {
                deleting = true;
                setTimeout(typeEffect, 1400);
                return;
            }
        } else {
            typingText.textContent =
                current.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typeEffect, deleting ? 45 : 90);
    }

    if (reducedMotion) {
        typingText.textContent = roles[0];
    } else {
        typeEffect();
    }


    // 5. SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("show");
        });
    }


    // 6. MOUSE GLOW
    const cursorGlow = document.getElementById("cursorGlow");

    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("mousemove", event => {
            cursorGlow.style.left = event.clientX + "px";
            cursorGlow.style.top = event.clientY + "px";
        });
    }


    // 7. 3D PROJECT CARD TILT
    const projectCards = document.querySelectorAll(".project-card");

    if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
        projectCards.forEach(card => {

            card.addEventListener("mousemove", event => {
                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX = ((y / rect.height) - 0.5) * -10;
                const rotateY = ((x / rect.width) - 0.5) * 10;

                card.style.transform =
                    `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform =
                    "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
            });

        });
    }


    // 8. SCROLL PROGRESS AND BACK TO TOP
    const progressBar = document.getElementById("progressBar");
    const backToTop = document.getElementById("backToTop");

    let scrollTicking = false;

    function updateScroll() {
        const scrollTop = window.scrollY;
        const totalHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = totalHeight > 0
            ? (scrollTop / totalHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";

        backToTop.classList.toggle("show", scrollTop > 400);

        scrollTicking = false;
    }

    window.addEventListener("scroll", () => {
        if (!scrollTicking) {
            requestAnimationFrame(updateScroll);
            scrollTicking = true;
        }
    }, { passive: true });

    updateScroll();

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });
    });


    // 9. ACTIVE NAVIGATION LINK
    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".nav-links a");

    const activeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navigationLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => activeObserver.observe(section));


    // 10. ANIMATED PARTICLE BACKGROUND
    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");

    let particles = [];
    let animationId;
    let width = 0;
    let height = 0;

    const mouse = {
        x: -1000,
        y: -1000
    };

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
    }

    function createParticles() {
        particles = [];

        const count = Math.min(
            65,
            Math.floor((width * height) / 16000)
        );

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                radius: Math.random() * 1.8 + 0.5
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);

        const light = document.body.classList.contains("light");

        particles.forEach((particle, index) => {

            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > width) {
                particle.vx *= -1;
            }

            if (particle.y < 0 || particle.y > height) {
                particle.vy *= -1;
            }

            const dx = mouse.x - particle.x;
            const dy = mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                particle.x -= dx * 0.002;
                particle.y -= dy * 0.002;
            }

            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = light
                ? "rgba(0, 142, 174, 0.35)"
                : "rgba(0, 229, 255, 0.55)";

            ctx.fill();

            // Connect nearby particles
            for (let j = index + 1; j < particles.length; j++) {
                const other = particles[j];

                const ox = particle.x - other.x;
                const oy = particle.y - other.y;
                const distance = Math.sqrt(ox * ox + oy * oy);

                if (distance < 110) {
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(other.x, other.y);

                    ctx.strokeStyle = light
                        ? `rgba(0,142,174,${0.12 * (1 - distance / 110)})`
                        : `rgba(0,229,255,${0.16 * (1 - distance / 110)})`;

                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        });
    }

    function animateParticles() {
        drawParticles();
        animationId = requestAnimationFrame(animateParticles);
    }

    if (!reducedMotion) {
        resizeCanvas();
        animateParticles();

        window.addEventListener("resize", resizeCanvas);

        window.addEventListener("mousemove", event => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        });

        document.addEventListener("mouseleave", () => {
            mouse.x = -1000;
            mouse.y = -1000;
        });

        // Save resources when the browser tab is hidden
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                cancelAnimationFrame(animationId);
            } else {
                animateParticles();
            }
        });
    }


    // 11. CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("visitorName").value.trim();
        const email = document.getElementById("visitorEmail").value.trim();
        const message = document.getElementById("visitorMessage").value.trim();

        if (!name || !email || !message) {
            alert("Please complete all fields.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        const subject = encodeURIComponent(
            "Portfolio Enquiry from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailto =
            "mailto:sujithselvaraj2316@gmail.com" +
            "?subject=" + subject +
            "&body=" + body;

        window.location.href = mailto;
    });


    // 12. AUTOMATIC COPYRIGHT YEAR
    document.getElementById("year").textContent =
        new Date().getFullYear();


    console.log("🚀 Sujith Portfolio Initialized Successfully!");

});
