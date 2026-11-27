
/* =========================================
   WEBHOOK WARNING
   Interaction and visual effects
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // =====================================
    // 1. SCROLL PROGRESS INDICATOR
    // =====================================

    const progress = document.createElement("div");

    progress.className = "scroll-progress";

    progress.innerHTML = `
        <div class="scroll-progress-bar"></div>
    `;

    document.body.appendChild(progress);

    const progressBar = progress.querySelector(
        ".scroll-progress-bar"
    );

    function updateProgress() {

        const scrollable =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

        progressBar.style.width = `${percentage}%`;
    }

    window.addEventListener("scroll", updateProgress, {
        passive: true
    });

    updateProgress();


    // =====================================
    // 2. SECTION REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(
        ".exposure-content, .impact-item, .action-item, .prevention-content"
    );

    if (!reducedMotion && "IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    }


    // =====================================
    // 3. HERO ENTRANCE
    // =====================================

    const hero = document.querySelector(".hero-content");

    if (hero && !reducedMotion) {

        hero.classList.add("hero-loaded");

    }


    // =====================================
    // 4. LIVE WARNING INDICATOR
    // =====================================

    const statusDot = document.querySelector(".status-dot");

    if (statusDot) {

        statusDot.setAttribute(
            "aria-label",
            "Security advisory indicator"
        );

    }


    // =====================================
    // 5. HEADER SCROLL EFFECT
    // =====================================

    const header = document.querySelector(".topbar");

    function updateHeader() {

        if (window.scrollY > 40) {

            header.classList.add("header-scrolled");

        } else {

            header.classList.remove("header-scrolled");

        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // =====================================
    // 6. FOOTER YEAR
    // =====================================

    const footer = document.querySelector(".footer");

    if (footer) {

        const year = document.createElement("span");

        year.className = "footer-year";

        year.textContent = `© ${new Date().getFullYear()}`;

        const footerBottom = footer.querySelector(
            ".footer-bottom"
        );

        if (footerBottom) {

            footerBottom.appendChild(year);

        }

    }


    // =====================================
    // 7. PAGE READY
    // =====================================

    document.body.classList.add("page-ready");

});
