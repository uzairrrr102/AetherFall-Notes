# AetherFall website

A responsive static front-end with:
- Responsive navigation and mobile menu
- Search and category filters
- Book cards generated from one JavaScript data list
- A reusable detail page (`book.html?id=...`) for every book
- Free-download links and paid-product checkout placeholders
- Horizontally scrollable sample-page preview slider
- Small hover, entrance and floating animations
- Reduced-motion accessibility support

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Add your own PDFs
1. Create an `assets` folder beside the HTML files.
2. Put PDFs you own or are authorised to distribute inside it.
3. In `script.js`, update the relevant book's `downloadUrl`, for example:
   `downloadUrl: "assets/my-book.pdf"`
4. To add a book, copy one object in the `books` array and give it a unique `id`.

## Add real preview pages
The preview slider currently uses designed sample cards, not actual book pages. To show real page images, replace the generated `.preview-page` markup in `renderDetail()` with `<img>` elements and add an array of preview image paths to each book. Only publish pages you have permission to share.

## Paid downloads — important
The paid button is deliberately a placeholder. A static HTML/JS website cannot securely protect a paid PDF: visitors can inspect its source and copy public file URLs. For real paid downloads, connect a trusted checkout/payment provider and deliver the PDF from a backend after payment is verified. Put the checkout URL in `purchaseUrl` only if it is a real payment link. Do not place a paid PDF URL in `downloadUrl` or public JavaScript.

## Rights
Only upload and distribute ebooks/PDFs that you created, licensed, or have explicit permission to share. Do not use the site to distribute unauthorised copies of copyrighted books.
