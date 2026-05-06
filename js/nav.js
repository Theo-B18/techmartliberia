// nav.js — Mobile nav toggle + sticky header + active link

document.addEventListener("DOMContentLoaded", () => {


    const header = document.querySelector(".header");
    const nav = document.querySelector(".nav");

    if (!header || !nav) return;

    // ── Mobile Menu Toggle ────────────────────────────────────────────────────
    const menuToggle = document.createElement("button");
    menuToggle.className = "menu-toggle";
    menuToggle.setAttribute("aria-label", "Toggle navigation");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = `< span class="bar" ></span ><span class="bar"></span><span class="bar"></span>`;
    header.appendChild(menuToggle);

    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("nav-open");
        menuToggle.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close nav when any link is clicked
    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("nav-open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Close nav when clicking outside
    document.addEventListener("click", (e) => {
        if (!header.contains(e.target) && nav.classList.contains("nav-open")) {
            nav.classList.remove("nav-open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    // Close nav on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && nav.classList.contains("nav-open")) {
            nav.classList.remove("nav-open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.focus();
        }
    });

    // ── Sticky / Hide-on-scroll Header ───────────────────────────────────────
    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 60) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.classList.add("header-hidden");
        } else {
            header.classList.remove("header-hidden");
        }

        lastScrollY = currentScrollY;
    }, { passive: true });

    // ── Active Nav Link ───────────────────────────────────────────────────────
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    nav.querySelectorAll("a").forEach((link) => {
        const linkPage = link.getAttribute("href");
        link.classList.remove("active");
        if (
            linkPage === currentPage ||
            (currentPage === "" && linkPage === "index.html") ||
            (currentPage === "index.html" && linkPage === "index.html")
        ) {
            link.classList.add("active");
        }
    });


});