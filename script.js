
// Display a welcome message in the browser console
console.log("Welcome to Sujith's Portfolio!");

// Highlight the active navigation link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});
