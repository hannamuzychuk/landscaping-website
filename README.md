# giarddesign

Landing page odwzorowany z projektu Figma w ramach procesu rekrutacyjnego dla agencji [adRespect.pl](https://adrespect.pl).

**Live:** [giarddesign-landing.netlify.app](https://giarddesign-landing.netlify.app)

Projekt graficzny © adRespect. Kod jest własnością autora zadania.

## Stack

- HTML5
- [Tailwind CSS](https://tailwindcss.com/) (CDN + `tailwind.config.js`)
- CSS własny (`style.css`) — layouty i detale 1:1 z Figmą
- JavaScript (vanilla)
- [Swiper](https://swiperjs.com/) — slider hero
- [Masonry](https://masonry.desandro.com/) + [imagesLoaded](https://imagesloaded.desandro.com/) — galeria realizacji
- [GLightbox](https://biati-digital.github.io/glightbox/) — lightbox w sekcji projektów


## Struktura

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

## Funkcje

- responsywny układ (mobile / tablet / desktop)
- nawigacja desktop + menu mobilne, wyszukiwarka, dropdown oferty
- slider hero (Swiper)
- galeria masonry z rozwinięciem i lightboxem (GLightbox)
- sekcje: Oferta, O firmie, Realizacje, Instagram, Footer
