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

const search = document.getElementById('search');