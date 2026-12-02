# Portfolio site

The site uses plain HTML, CSS, and JavaScript and runs without a build step. `index.html` contains the home page and its top-level sections. `assets/css/style.css` and `assets/js/main.js` handle the main layout and interactions. Vendor libraries live under `assets/vendor/`.

## Add a Medium article

- In `index.html`, add the new `<article>` at the top of `.article-list` in `#articles`. Use the existing card as the template.
- Link directly to the published Medium post. Include the article title in the link's accessible label, use a `<time>` element for the publication date, and add a short summary. Include the reading time when available.
- Keep article links outside the project and artwork lightboxes. A post that covers a code or research project can also appear in Portfolio with its own project card and details page.

## Edit a project or artwork

- Project cards use `.portfolio-details-lightbox` and `data-glightbox="type: external"`. Their `detail-*.html` pages open inside the dialog's iframe.
- Put shared `.rn-*` styles and behavior in `assets/css/project-page.css` and `assets/js/project-page.js`. Keep `<style>` blocks and inline scripts out of detail pages.
- Keep `data-close-detail` on the `a.rn-crumb` breadcrumb. From a same-origin iframe it calls `window.parent.portfolioDetailsLightbox.close()`. From a `file://` iframe it may need to post `{ type: 'close-detail' }` for `main.js` to handle. The breadcrumb's `href` is the fallback for standalone detail pages. Use the breadcrumb as the sole return control to avoid loading the portfolio inside the iframe.
- Artwork such as Chess Pieces uses `.portfolio-lightbox` and links directly to the image. Both lightboxes share `.glightbox-container`. Scope the white dialog panel with `:has(.gslide-media.gslide-external)` and keep image slides transparent and caption-free.

## Check changes

- When editing a local stylesheet or script, bump its `?version=N` in the HTML that uses the change.
- Check layout and navigation on desktop and mobile. For lightbox changes, check that a detail page opens and its breadcrumb closes the dialog over both HTTP and `file://`. Check an artwork slide separately when editing shared lightbox styles.

## Existing content notes

- `detail-room.html` and `detail-weather.html` are currently unlinked from `index.html`.
- `detail-room.html` and `detail-rooms.html` share the title “Rooms” and describe distinct projects.
