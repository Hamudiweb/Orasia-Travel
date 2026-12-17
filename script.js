const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// Close the phone menu after tapping a link
document.querySelectorAll("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll(
    ".service-card, .package-card, .gallery img, .about, .booking, .contact"
).forEach((el) => {
    observer.observe(el);
});

// Highlight the active menu link while scrolling
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach((link) => {
        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active-link");
        }
    });
});

// Ripple effect on buttons
const buttons = document.querySelectorAll(
    ".hero-btn, .submit, .package-card a"
);

buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);
        const radius = diameter / 2;
        const rect = this.getBoundingClientRect();

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${e.clientX - rect.left - radius}px`;
        circle.style.top = `${e.clientY - rect.top - radius}px`;

        circle.classList.add("ripple");

        const oldRipple = this.querySelector(".ripple");
        if (oldRipple) {
            oldRipple.remove();
        }

        this.appendChild(circle);
    });
});

window.addEventListener("load", () => {
    console.log("Welcome to ORASIA AGENT 🚀");
});

// Send the booking to WhatsApp
document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.querySelector('input[type="text"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const phone = document.querySelector('input[type="tel"]').value;
    const destination = document.querySelector("select").value;
    const date = document.querySelector('input[type="date"]').value;

    const message =
`Booking Request

Name: ${name}
Email: ${email}
Phone: ${phone}
Destination: ${destination}
Date: ${date}`;

    window.open(
        `https://wa.me/25377397140?text=${encodeURIComponent(message)}`,
        "_blank"
    );
});