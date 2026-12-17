
/* =========================================
   SUJITH S. - PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");

            menuToggle.textContent =
                navLinks.classList.contains("open") ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.textContent = "☰";
            });
        });
    }

    // =====================================
    // 2. DARK / LIGHT THEME
    // =====================================

    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    function updateThemeIcon() {
        if (!themeToggle) return;

        themeToggle.textContent =
            document.body.classList.contains("light-theme") ? "☀" : "☾";
    }

    updateThemeIcon();

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");

            const theme = document.body.classList.contains("light-theme")
                ? "light"
                : "dark";

            localStorage.setItem("portfolio-theme", theme);
            updateThemeIcon();
        });
    }

    // =====================================
    // 3. TYPING ANIMATION
    // =====================================

    const typingText = document.getElementById("typingText");

    if (typingText) {
        const words = [
            "Full Stack Developer",
            "Software Developer",
            "CSE Student",
            "Tech Enthusiast"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typingText.textContent =
                currentWord.substring(0, charIndex);

            let delay = deleting ? 55 : 100;

            if (!deleting && charIndex === currentWord.length) {
                deleting = true;
                delay = 1300;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delay = 350;
            }

            setTimeout(typeEffect, delay);
        }

        typeEffect();
    }

    // =====================================
    // 4. PROJECT FILTER
    // =====================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const selectedFilter = button.dataset.filter;

            projectCards.forEach(card => {
                const category = card.dataset.category;

                if (
                    selectedFilter === "all" ||
                    category === selectedFilter
                ) {
                    card.classList.remove("hide");
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });

    // =====================================
    // 5. SCROLL REVEAL ANIMATION
    // =====================================

    document.body.classList.add("js-enabled");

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
                threshold: 0.12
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

    // =====================================
    // 6. BACK TO TOP BUTTON
    // =====================================

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        if (backToTop) {
            backToTop.classList.toggle("show", window.scrollY > 400);
        }
    });

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // =====================================
    // 7. CURRENT YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // =====================================
    // 8. ACTIVE NAVIGATION ON SCROLL
    // =====================================

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }
        });

        navigationLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );
        });
    });

    // =====================================
    // 9. CONTACT FORM -> WHATSAPP
    // =====================================

    const contactForm = document.getElementById("contactForm");

    /*
       IMPORTANT:
       Replace this with your WhatsApp number.
       Include country code 91.
       Do not include +, spaces or hyphens.

       Example: 919876543210
    */

    const WHATSAPP_NUMBER = "91YOURNUMBER";

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            if (WHATSAPP_NUMBER === "91YOURNUMBER") {
                alert(
                    "Please add your WhatsApp number in script.js first."
                );
                return;
            }

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            const whatsappMessage =
                "Hello Sujith!%0A%0A" +
                "Name: " + encodeURIComponent(name) + "%0A" +
                "Email: " + encodeURIComponent(email) + "%0A" +
                "Subject: " + encodeURIComponent(subject) + "%0A" +
                "Message: " + encodeURIComponent(message);

            const whatsappURL =
                "https://wa.me/" +
                WHATSAPP_NUMBER +
                "?text=" +
                whatsappMessage;

            window.open(whatsappURL, "_blank", "noopener,noreferrer");
        });
    }

});
