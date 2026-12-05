# Sri Veda Handlooms

An independent storefront concept for Sri Veda Handlooms, Mangalagiri. Product photographs and prices are illustrative. Replace them with the business’s approved photographs, inventory and prices for an official storefront.

## Preview locally

Open `index.html` in a browser, or run a static server from this folder for the browser’s clipboard integration.

```sh
python3 -m http.server 4178
```

Open `http://localhost:4178`. The page uses plain HTML, CSS and JavaScript. It does not need a build step.

## Publish on GitHub Pages

The repository can publish from the root of the `main` branch. Keep `.nojekyll` and use relative asset paths so the site also works at a project URL.

The catalogue supports four categories and sorting by price. Products, descriptions and illustrative INR prices live in `script.js`. The enquiry button copies a category- and colour-specific message on the visitor’s device. The Instagram link opens the supplied public profile. The site is a static showcase without checkout or customer data collection.

## Credits

- Regional craft information comes from the [Guntur District Government](https://guntur.ap.gov.in/odop2023/).
- The phone and shop location come from the [business’s public Instagram profile](https://www.instagram.com/sriveda_handlooms_mangalagiri/).
- The locally hosted Cormorant Garamond and Manrope fonts are distributed under their included SIL Open Font Licenses in `assets/`.
