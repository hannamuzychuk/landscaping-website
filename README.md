# giarddesign

## Polski

Landing page odwzorowany z projektu Figma w ramach procesu rekrutacyjnego dla agencji [adRespect.pl](https://adrespect.pl).

**Live:** [giarddesign-landing.netlify.app](https://giarddesign-landing.netlify.app)

Projekt graficzny © adRespect. Kod jest własnością autora zadania.

### Stack

- HTML5
- [Tailwind CSS](https://tailwindcss.com/) (CDN + `tailwind.config.js`)
- CSS własny (`style.css`) — layouty i detale 1:1 z Figmą
- JavaScript (vanilla)
- [Swiper](https://swiperjs.com/) — slider hero
- [Masonry](https://masonry.desandro.com/) + [imagesLoaded](https://imagesloaded.desandro.com/) — galeria realizacji
- [GLightbox](https://biati-digital.github.io/glightbox/) — lightbox w sekcji projektów

### Struktura

```
├── index.html
├── style.css
├── script.js
├── tailwind.config.js
└── images/
    ├── hero/
    ├── projects/
    └── …
```

### Funkcje

- responsywny układ (mobile / tablet / desktop)
- nawigacja desktop + menu mobilne, wyszukiwarka, dropdown oferty
- slider hero (Swiper)
- galeria masonry z rozwinięciem i lightboxem (GLightbox)
- scroll-reveal sekcji (Intersection Observer) + hovery / sticky header
- sekcje: Oferta, O firmie, Realizacje, Instagram, Footer

---

## English

Landing page built from a Figma design as part of the recruitment process for [adRespect.pl](https://adrespect.pl).

**Live:** [giarddesign-landing.netlify.app](https://giarddesign-landing.netlify.app)

Design © adRespect. Code belongs to the author of this assignment.

### Stack

- HTML5
- [Tailwind CSS](https://tailwindcss.com/) (CDN + `tailwind.config.js`)
- Custom CSS (`style.css`) — layouts and pixel-close Figma details
- Vanilla JavaScript
- [Swiper](https://swiperjs.com/) — hero slider
- [Masonry](https://masonry.desandro.com/) + [imagesLoaded](https://imagesloaded.desandro.com/) — projects gallery
- [GLightbox](https://biati-digital.github.io/glightbox/) — lightbox for project images

### Structure

```
├── index.html
├── style.css
├── script.js
├── tailwind.config.js
└── images/
    ├── hero/
    ├── projects/
    └── …
```

### Features

- responsive layout (mobile / tablet / desktop)
- desktop nav + mobile menu, search, offer dropdown
- hero slider (Swiper)
- masonry gallery with expand/collapse and lightbox (GLightbox)
- scroll-reveal sections (Intersection Observer) + hovers / sticky header
- sections: Offer, About, Projects, Instagram, Footer
