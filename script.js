// Mobile Navigation

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Color Theme
document.addEventListener("DOMContentLoaded", () => {

    const colors = {
        blue: "#007BFF",
        gray: "#6C757D",
        orange: "#FF6B00",
        black: "#121212"
    };

    // Body
    document.body.style.backgroundColor = colors.black;
    document.body.style.color = "#ffffff";

    // Header
    const header = document.querySelector("header");
    if (header) {
        header.style.backgroundColor = colors.gray;
    }

    // Logo
    const logo = document.querySelector(".logo");
    if (logo) {
        logo.style.color = colors.orange;
    }

    // Section Titles
    document.querySelectorAll("h2").forEach(title => {
        title.style.color = colors.blue;
    });

    // Buttons
    document.querySelectorAll(".btn").forEach(btn => {
        btn.style.backgroundColor = colors.orange;
        btn.style.color = "#fff";
        btn.style.border = "none";
    });

    // Cards
    document.querySelectorAll(".card, .project-card").forEach(card => {
        card.style.backgroundColor = colors.gray;
        card.style.borderLeft = `4px solid ${colors.orange}`;
    });

    // Icons
    document.querySelectorAll(".card i").forEach(icon => {
        icon.style.color = colors.blue;
    });

    // Contact Button
    const submitBtn = document.querySelector(".contact button");
    if (submitBtn) {
        submitBtn.style.backgroundColor = colors.blue;
        submitBtn.style.color = "#fff";
    }
});

// Contact Form Demo

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Thank you for reaching out! I'll get back to you soon.");

    form.reset();
});
