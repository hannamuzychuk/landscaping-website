const offerBtn = document.getElementById('offer-btn');
const offerMenu = document.getElementById('offer-menu');

function openOfferMenu() {
    offerMenu.hidden = false;
    offerBtn.setAttribute('aria-expanded', 'true');
}

function closeOfferMenu() {
    offerMenu.hidden = true;
    offerBtn.setAttribute('aria-expanded', 'false');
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
const searchClose = document.getElementById('search-close');
const searchInput = document.getElementById('search-input');
const searchItem = document.getElementById('search');

function openSearch() {
    searchItem.classList.add('is-open');
    searchInput.focus();
}

function closeSearch() {
    searchItem.classList.remove('is-open');
    searchInput.value = '';
}

function toggleSearch() {
    if (searchItem.classList.contains('is-open')) {
        closeSearch();
    } else {
        openSearch();
    }
}

searchBtn.addEventListener('click', function (event) {
    event.stopPropagation();
    closeOfferMenu();
    toggleSearch();
});

searchClose.addEventListener('click', function (event) {
    event.stopPropagation();
    closeSearch();
});

searchItem.addEventListener('click', function (event) {
    event.stopPropagation();
});

document.addEventListener('click', function (){
    closeSearch();
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeSearch();
    }
});

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function openMobileMenu() {
    mobileMenu.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    menuToggle.classList.add('is-open');
}

function closeMobileMenu() {
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    menuToggle.classList.remove('is-open');
}

function toggleMobileMenu() {
    if (mobileMenu.hidden) {
        openMobileMenu();
    } else {
        closeMobileMenu();
    }
}

menuToggle.addEventListener('click', function (event) {
    event.stopPropagation();
    toggleMobileMenu();
});

document.addEventListener('click', function (){
    closeMobileMenu();
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeMobileMenu();
    }
});

mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
});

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