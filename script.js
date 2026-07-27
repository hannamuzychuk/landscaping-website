const HERO_COPY = {
    title: 'Nowoczesna aranżacja <span class="hero-br"></span>Twojego ogrodu',
    text: 'Marka GiardDesign to wieloletnie doświadczenie i wysoka <span class="hero-br"></span>estetyka realizacji. Oferujemy kompleksowy zakres usług <span class="hero-br"></span>z indywidualnym podejściem do każdego projektu.',
};

const HERO_SLIDES = [
    { src: "images/hero/hero-2.webp", alt: "Projekt ogrodu" },
    { src: "images/hero/hero-3.webp", alt: "Realizacja ogrodu" },
    { src: "images/hero/hero-4.webp", alt: "Aranżacja przestrzeni zielonej" },
    { src: "images/hero/hero-5.webp", alt: "Nowoczesny ogród" },
    { src: "images/hero/hero-6.webp", alt: "Projektowanie ogrodów" },
    { src: "images/hero/hero-7.webp", alt: "Ogród GiardDesign" },
];

function buildHeroSlides() {
    const wrapper = document.getElementById("hero-slides");
    if (!wrapper) return;

    wrapper.insertAdjacentHTML(
        "beforeend",
        HERO_SLIDES.map(function (slide) {
            return (
                '<div class="swiper-slide">' +
                '<div class="hero-layout">' +
                '<div class="hero-content">' +
                '<div class="hero-text-block">' +
                '<p class="hero-title font-display">' + HERO_COPY.title + "</p>" +
                '<p class="hero-text">' + HERO_COPY.text + "</p>" +
                "</div>" +
                '<div class="hero-actions">' +
                '<a href="#contact" class="btn btn--primary">Skontaktuj się z nami</a>' +
                '<a href="#projects" class="btn btn--outline">Zobacz nasze realizacje ' +
                '<svg class="btn-arrow" width="16" height="16" aria-hidden="true">' +
                '<use href="images/icons.svg#icon-arrow-down"></use>' +
                "</svg></a>" +
                "</div>" +
                "</div>" +
                '<div class="hero-media">' +
                '<img class="hero-image" src="' + slide.src + '" alt="' + slide.alt + '" width="688" height="737">' +
                "</div>" +
                "</div>" +
                "</div>"
            );
        }).join("")
    );
}

buildHeroSlides();

const offerBtn = document.getElementById("offer-btn");
const offerMenu = document.getElementById("offer-menu");
let offerMenuCloseTimer = null;

function openOfferMenu() {
    if (!offerBtn || !offerMenu) return;
    clearTimeout(offerMenuCloseTimer);
    offerMenu.hidden = false;
    requestAnimationFrame(function () {
        offerMenu.classList.add("is-open");
    });
    offerBtn.setAttribute("aria-expanded", "true");
}

function closeOfferMenu() {
    if (!offerBtn || !offerMenu || offerMenu.hidden) return;
    offerMenu.classList.remove("is-open");
    offerBtn.setAttribute("aria-expanded", "false");
    offerMenuCloseTimer = setTimeout(function () {
        offerMenu.hidden = true;
    }, 180);
}

function toggleOfferMenu() {
    if (!offerMenu) return;
    if (offerMenu.hidden) {
        openOfferMenu();
    } else {
        closeOfferMenu();
    }
}

if (offerBtn) {
    offerBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        toggleOfferMenu();
    });
}

const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");
const searchItem = document.getElementById("search");
const searchClose = document.getElementById("search-close");
const mobileSearchInput = document.getElementById("mobile-search-input");
const mobileSearchClose = document.getElementById("mobile-search-close");

function openSearch() {
    if (!searchItem || !searchInput) return;
    searchItem.classList.add("is-open");
    searchInput.focus();
}

function closeSearch() {
    if (!searchItem || !searchInput || !searchItem.classList.contains("is-open")) return;
    searchItem.classList.remove("is-open");
    searchInput.value = "";
}

function toggleSearch() {
    if (!searchItem) return;
    if (searchItem.classList.contains("is-open")) {
        closeSearch();
    } else {
        openSearch();
    }
}

if (searchBtn) {
    searchBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        closeOfferMenu();
        toggleSearch();
    });
}

if (searchClose) {
    searchClose.addEventListener("click", function (event) {
        event.stopPropagation();
        closeSearch();
    });
}

if (searchItem) {
    searchItem.addEventListener("click", function (event) {
        event.stopPropagation();
    });
}

if (mobileSearchClose) {
    mobileSearchClose.addEventListener("click", function (event) {
        event.stopPropagation();
        if (mobileSearchInput) {
            mobileSearchInput.value = "";
            mobileSearchInput.focus();
        }
    });
}

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuPanel = document.querySelector(".mobile-menu__panel");
let scrollY = 0;

function openMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    scrollY = window.scrollY;
    mobileMenu.hidden = false;
    document.body.classList.add("menu-open");
    document.body.style.top = `-${scrollY}px`;
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    menuToggle.classList.add("is-open");
}

function closeMobileMenu() {
    if (!mobileMenu || !menuToggle || mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    document.body.classList.remove("menu-open");
    document.body.style.top = "";
    window.scrollTo(0, scrollY);
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.classList.remove("is-open");
}

function toggleMobileMenu() {
    if (!mobileMenu) return;
    if (mobileMenu.hidden) {
        openMobileMenu();
    } else {
        closeMobileMenu();
    }
}

if (menuToggle) {
    menuToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        toggleMobileMenu();
    });
}

if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMobileMenu);
    });
}

if (mobileMenuPanel) {
    mobileMenuPanel.addEventListener("click", function (event) {
        event.stopPropagation();
    });
}

if (typeof Swiper !== "undefined") {
    new Swiper(".hero-swiper", {
        loop: true,
        speed: 700,
        slidesPerView: 1,
        autoHeight: false,
        watchOverflow: true,
        navigation: {
            prevEl: "#hero-prev",
            nextEl: "#hero-next",
        },
        pagination: {
            el: ".hero-pagination",
            clickable: true,
        },
        a11y: {
            prevSlideMessage: "Poprzedni slajd",
            nextSlideMessage: "Następny slajd",
            paginationBulletMessage: "Przejdź do slajdu {{index}}",
        },
    });
}

const siteHeader = document.querySelector(".site-header");

function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
}

updateHeaderScroll();
window.addEventListener("scroll", updateHeaderScroll, { passive: true });

function initScrollReveals() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll("[data-reveal], [data-reveal-stagger]");

    if (!targets.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
        targets.forEach(function (el) {
            el.classList.add("is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.14,
            rootMargin: "0px 0px -6% 0px",
        }
    );

    targets.forEach(function (el) {
        observer.observe(el);
    });
}

initScrollReveals();

const grid = document.querySelector(".projects-gallery");
const projectsStage = document.querySelector(".projects-stage");
const projectsExpand = document.getElementById("projects-expand");
const projectsFade = document.querySelector(".projects-fade");
let msnry = null;
let projectsLightbox = null;

function getProjectsGutter() {
    if (window.innerWidth >= 1024) return 43;
    if (window.innerWidth >= 640) return 24;
    return 16;
}

function initProjectsLightbox() {
    if (!grid || typeof GLightbox === "undefined") return;

    const elements = Array.prototype.map.call(
        grid.querySelectorAll(".projects-item img"),
        function (img) {
            return {
                href: img.getAttribute("src"),
                type: "image",
                alt: img.getAttribute("alt") || "",
            };
        }
    );

    projectsLightbox = GLightbox({
        elements: elements,
        touchNavigation: true,
        loop: true,
        zoomable: true,
        openEffect: "fade",
        closeEffect: "fade",
    });
}

function openProjectsLightbox(index) {
    if (!projectsLightbox || Number.isNaN(index)) return;
    projectsLightbox.openAt(index);
}

function initProjectsMasonry() {
    if (!grid || typeof Masonry === "undefined" || typeof imagesLoaded === "undefined") {
        return;
    }

    imagesLoaded(grid, function () {
        if (msnry) {
            msnry.destroy();
        }

        msnry = new Masonry(grid, {
            itemSelector: ".projects-item:not([hidden])",
            columnWidth: ".projects-item",
            percentPosition: true,
            gutter: getProjectsGutter(),
        });
    });
}

function setProjectsToggle(expanded) {
    if (!projectsExpand) return;

    const label = projectsExpand.querySelector(".projects-expand__label");
    const icon = projectsExpand.querySelector(".projects-expand__icon");

    projectsExpand.setAttribute("aria-expanded", expanded ? "true" : "false");

    if (label) {
        label.textContent = expanded ? "Zwiń" : "Rozwiń";
    }

    if (icon) {
        icon.setAttribute(
            "href",
            expanded ? "images/icons.svg#icon-arrow-up" : "images/icons.svg#icon-arrow-down"
        );
    }
}

function expandProjects() {
    if (!grid || !projectsStage) return;

    grid.querySelectorAll(".projects-item--extra").forEach(function (item) {
        item.hidden = false;
    });

    projectsStage.classList.add("is-expanded");
    setProjectsToggle(true);

    if (projectsFade) {
        projectsFade.hidden = true;
    }

    if (!msnry) return;

    imagesLoaded(grid, function () {
        msnry.reloadItems();
        msnry.option({
            itemSelector: ".projects-item:not([hidden])",
            gutter: getProjectsGutter(),
        });
        msnry.layout();
    });
}

function collapseProjects() {
    if (!grid || !projectsStage) return;

    grid.querySelectorAll(".projects-item--extra").forEach(function (item) {
        item.hidden = true;
    });

    projectsStage.classList.remove("is-expanded");
    setProjectsToggle(false);

    if (projectsFade) {
        projectsFade.hidden = false;
    }

    if (!msnry) return;

    msnry.reloadItems();
    msnry.option({
        itemSelector: ".projects-item:not([hidden])",
        gutter: getProjectsGutter(),
    });
    msnry.layout();

    projectsStage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleProjects() {
    if (!projectsStage) return;

    if (projectsStage.classList.contains("is-expanded")) {
        collapseProjects();
    } else {
        expandProjects();
    }
}

initProjectsMasonry();
initProjectsLightbox();

if (projectsExpand) {
    projectsExpand.addEventListener("click", toggleProjects);
}

if (grid) {
    grid.addEventListener("click", function (event) {
        const item = event.target.closest(".projects-item");
        if (!item || item.hidden) return;

        const index = Number(item.getAttribute("data-lightbox-index"));
        openProjectsLightbox(index);
    });
}

document.addEventListener("click", function () {
    closeOfferMenu();
    closeSearch();
    closeMobileMenu();
});

document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;

    if (mobileMenu && !mobileMenu.hidden) {
        closeMobileMenu();
        return;
    }

    if (searchItem && searchItem.classList.contains("is-open")) {
        closeSearch();
        return;
    }

    closeOfferMenu();
});

window.addEventListener("resize", function () {
    if (!msnry) return;
    msnry.option({ gutter: getProjectsGutter() });
    msnry.layout();
});
