const offerBtn = document.getElementById('offer-btn');
const offerMenu = document.getElementById('offer-menu');
let offerMenuCloseTimer = null;

function openOfferMenu() {
    clearTimeout(offerMenuCloseTimer);
    offerMenu.hidden = false;
    requestAnimationFrame(function () {
        offerMenu.classList.add('is-open');
    });
    offerBtn.setAttribute('aria-expanded', 'true');
}

function closeOfferMenu() {
    offerMenu.classList.remove('is-open');
    offerBtn.setAttribute('aria-expanded', 'false');
    offerMenuCloseTimer = setTimeout(function () {
        offerMenu.hidden = true;
    }, 180);
}

function toggleOfferMenu() {
    if (offerMenu.hidden) {
        openOfferMenu();
    } else {
        closeOfferMenu();
    }
}

offerBtn.addEventListener('click', function (event) {
    event.stopPropagation();
    toggleOfferMenu();
});

document.addEventListener('click', function (){
    closeOfferMenu();
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeOfferMenu();
    }
});

const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const searchItem = document.getElementById('search');
const searchClose = document.getElementById('search-close');
const mobileSearchInput = document.getElementById('mobile-search-input');
const mobileSearchClose = document.getElementById('mobile-search-close');

function openSearch() {
    if (!searchItem || !searchInput) return;
    searchItem.classList.add('is-open');
    searchInput.focus();
}

function closeSearch() {
    if (!searchItem || !searchInput) return;
    searchItem.classList.remove('is-open');
    searchInput.value = '';
}

function toggleSearch() {
    if (!searchItem) return;
    if (searchItem.classList.contains('is-open')) {
        closeSearch();
    } else {
        openSearch();
    }
}

if (searchBtn) {
    searchBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        closeOfferMenu();
        toggleSearch();
    });
}

if (searchClose) {
    searchClose.addEventListener('click', function (event) {
        event.stopPropagation();
        closeSearch();
    });
}

if (searchItem) {
    searchItem.addEventListener('click', function (event) {
        event.stopPropagation();
    });
}

if (mobileSearchClose) {
    mobileSearchClose.addEventListener('click', function (event) {
        event.stopPropagation();
        if (mobileSearchInput) {
            mobileSearchInput.value = '';
            mobileSearchInput.focus();
        }
    });
}

document.addEventListener('click', function () {
    closeSearch();
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeSearch();
    }
});

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuPanel = document.querySelector('.mobile-menu__panel');
let scrollY = 0;

function openMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    scrollY = window.scrollY;
    mobileMenu.hidden = false;
    document.body.classList.add('menu-open');
    document.body.style.top = `-${scrollY}px`;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    menuToggle.classList.add('is-open');
}

function closeMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.hidden = true;
    document.body.classList.remove('menu-open');
    document.body.style.top = '';
    window.scrollTo(0, scrollY);
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    menuToggle.classList.remove('is-open');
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
    menuToggle.addEventListener('click', function (event) {
        event.stopPropagation();
        toggleMobileMenu();
    });
}

document.addEventListener('click', function () {
    closeMobileMenu();
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeMobileMenu();
    }
});

if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMobileMenu);
    });
}

if (mobileMenuPanel) {
    mobileMenuPanel.addEventListener('click', function (event) {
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

const grid = document.querySelector(".projects-gallery");
const projectsExpand = document.getElementById("projects-expand");
const projectsFade = document.querySelector(".projects-fade");
let msnry = null;

function getProjectsGutter() {
    if (window.innerWidth >= 1024) return 43;
    if (window.innerWidth >= 640) return 24;
    return 16;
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

function expandProjects() {
    if (!grid) return;

    grid.querySelectorAll(".projects-item--extra").forEach(function (item) {
        item.hidden = false;
    });

    if (projectsFade) {
        projectsFade.hidden = true;
    }

    if (projectsExpand) {
        projectsExpand.hidden = true;
    }

    if (!msnry) return;

    msnry.reloadItems();
    msnry.option({
        itemSelector: ".projects-item:not([hidden])",
        gutter: getProjectsGutter(),
    });
    msnry.layout();
}

initProjectsMasonry();

if (projectsExpand) {
    projectsExpand.addEventListener("click", expandProjects);
}

window.addEventListener("resize", function () {
    if (!msnry) return;
    msnry.option({ gutter: getProjectsGutter() });
    msnry.layout();
});