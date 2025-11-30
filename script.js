// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navItems = document.getElementById("navItems");

menuBtn.addEventListener("click", () => {
    navItems.classList.toggle("show-menu");
    menuBtn.classList.toggle("open");
});

// ACTIVE NAV LINK ON SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const top = window.scrollY;
        const offset = section.offsetTop - 150;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (top >= offset && top < offset + height) {
            current = id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active-link");
        if (link.getAttribute("data-link") === current) {
            link.classList.add("active-link");
        }
    });
});

// SCROLL TO TOP BUTTON
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
