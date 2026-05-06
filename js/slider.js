// slider.js — Services slider + Testimonials carousel

document.addEventListener("DOMContentLoaded", () => {


    /* ══════════════════════════════════════════════════════════════════════
       SERVICES SLIDER
    ══════════════════════════════════════════════════════════════════════ */
    const slider = document.querySelector(".services-slider");
    const prevBtn = document.querySelector(".services-slider-wrapper .slider-btn.prev");
    const nextBtn = document.querySelector(".services-slider-wrapper .slider-btn.next");

    if (slider && prevBtn && nextBtn) {
        const cards = slider.querySelectorAll(".service-card");
        const totalCards = cards.length;
        let currentIndex = 0;

        function visibleCount() {
            if (window.innerWidth <= 768) return 1;
            if (window.innerWidth <= 1024) return 2;
            return 3;
        }

        function maxIndex() {
            return Math.max(0, totalCards - visibleCount());
        }

        function getCardWidth() {
            return cards[0].offsetWidth + 24; // 24px = CSS gap
        }

        function slideTo(index) {
            currentIndex = Math.max(0, Math.min(index, maxIndex()));
            slider.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
            prevBtn.style.opacity = currentIndex === 0 ? "0.4" : "1";
            nextBtn.style.opacity = currentIndex >= maxIndex() ? "0.4" : "1";
        }

        // Allow the slider track to overflow, clip on the wrapper
        slider.style.overflow = "visible";
        slider.style.transition = "transform 0.42s ease";

        const wrapper = slider.closest(".services-slider-wrapper");
        if (wrapper) wrapper.style.overflow = "hidden";

        prevBtn.addEventListener("click", () => slideTo(currentIndex - 1));
        nextBtn.addEventListener("click", () => slideTo(currentIndex + 1));

        window.addEventListener("resize", () => slideTo(currentIndex), { passive: true });

        // Init
        slideTo(0);

        // Auto-advance every 4 seconds
        setInterval(() => {
            slideTo(currentIndex >= maxIndex() ? 0 : currentIndex + 1);
        }, 4000);
    }


    /* ══════════════════════════════════════════════════════════════════════
       TESTIMONIALS CAROUSEL
    ══════════════════════════════════════════════════════════════════════ */
    const testimonialCards = document.querySelectorAll(".testimonial-card");
    const dots = document.querySelectorAll(".testimonial-dots .dot");
    const tPrev = document.querySelector(".testimonial-carousel .prev");
    const tNext = document.querySelector(".testimonial-carousel .next");

    if (testimonialCards.length && tPrev && tNext) {
        let current = 0;

        function showTestimonial(index) {
            testimonialCards.forEach((card, i) => card.classList.toggle("active", i === index));
            dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
            current = index;
        }

        tPrev.addEventListener("click", () => {
            showTestimonial(current === 0 ? testimonialCards.length - 1 : current - 1);
        });

        tNext.addEventListener("click", () => {
            showTestimonial(current === testimonialCards.length - 1 ? 0 : current + 1);
        });

        dots.forEach((dot, i) => dot.addEventListener("click", () => showTestimonial(i)));

        // Auto-advance every 5 seconds
        setInterval(() => {
            showTestimonial(current === testimonialCards.length - 1 ? 0 : current + 1);
        }, 5000);

        // Init
        showTestimonial(0);
    }


});