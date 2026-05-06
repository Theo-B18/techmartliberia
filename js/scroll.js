// scroll.js — Scroll reveal, hero slider, scroll-to-top, counters, newsletter

document.addEventListener("DOMContentLoaded", () => {


    // ── Intersection Observer for fade animations ─────────────────────────────
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(".fade, .fade-up").forEach((el) => {
        fadeObserver.observe(el);
    });

    // ── Staggered children animation ──────────────────────────────────────────
    const staggerParents = document.querySelectorAll(
        ".why-grid, .about-grid, .services-grid, .team-grid, .different-grid, .values-grid, .process-grid"
    );

    staggerParents.forEach((parent) => {
        parent.querySelectorAll(
            ".why-card, .about-card, .service-card, .team-member, .different-card, .value-card, .process-card"
        ).forEach((child, index) => {
            child.style.transitionDelay = `${index * 80} ms`;
        });
    });

    // ── Scroll-to-top button ──────────────────────────────────────────────────
    const scrollTopBtn = document.createElement("button");
    scrollTopBtn.className = "scroll-top-btn";
    scrollTopBtn.setAttribute("aria-label", "Scroll to top");
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(scrollTopBtn);

    window.addEventListener("scroll", () => {
        scrollTopBtn.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // ── Hero image slider ─────────────────────────────────────────────────────
    const heroSlider = document.querySelector(".hero-slider");
    if (heroSlider) {
        const slides = heroSlider.querySelectorAll("img");
        let slideIndex = 0;

        if (slides.length > 1) {
            setInterval(() => {
                slides[slideIndex].classList.remove("active");
                slideIndex = (slideIndex + 1) % slides.length;
                slides[slideIndex].classList.add("active");
            }, 5000);
        }
    }

    // ── Smooth scroll for anchor links ────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const targetId = anchor.getAttribute("href");
            if (targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector(".header")?.offsetHeight || 0;
                const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
                window.scrollTo({ top, behavior: "smooth" });
            }
        });
    });

    // ── Counter animation ─────────────────────────────────────────────────────
    function animateCounter(el) {
        const target = parseInt(el.getAttribute("data-target"), 10);
        if (isNaN(target)) return;
        const step = Math.ceil(target / (1800 / 16));
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = current.toLocaleString();
        }, 16);
    }

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll("[data-target]").forEach((el) => {
        counterObserver.observe(el);
    });

    // ── Newsletter form feedback ──────────────────────────────────────────────
    document.querySelectorAll(".newsletter-form").forEach((form) => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const input = form.querySelector("input[type='email']");
            const btn = form.querySelector("button");
            const original = btn.textContent;

            btn.textContent = "✅ Subscribed!";
            btn.disabled = true;
            btn.style.background = "#22c55e";

            setTimeout(() => {
                btn.textContent = original;
                btn.disabled = false;
                btn.style.background = "";
                input.value = "";
            }, 3000);
        });
    });


});