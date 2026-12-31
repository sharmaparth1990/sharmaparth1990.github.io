# Parth Sharma — Personal Portfolio

Personal branding and work portfolio hosted on GitHub Pages at [sharmaparth1990.github.io](https://sharmaparth1990.github.io/).

Built with semantic HTML5, vanilla CSS, and zero-dependency JavaScript for fast load times and straightforward maintenance—no build step required.

## Structure

- `index.html` — Page structure, SEO metadata, Open Graph tags, and JSON-LD `Person` schema
- `styles.css` — Design system tokens, responsive grid layouts, drawer styles, and print-inspired editorial styling
- `script.js` — Case study filtering, accessible slide-over detail drawer, scroll spy, reveal animations, and one-click email copy
- `assets/` — Custom editorial illustrations and `favicon.svg`
- `robots.txt` / `sitemap.xml` — Search engine discovery files
- `.nojekyll` — Serves static assets directly on GitHub Pages

## Privacy Note

Your personal phone number and raw resume PDF are intentionally excluded from this public repository. Only your contact email (`sharmaaparth@outlook.com`) is published.

## Easy Customizations

- **Add LinkedIn / Tableau Public / GitHub links**: Add items inside the `.contact-details` list or `.hero-meta` section in `index.html`.
- **Add a headshot photo**: Place a cropped photo in `assets/` and swap or pair it with `assets/hero-analytics.jpg`.
- **Add a downloadable resume**: Save a web-safe PDF (e.g., without your phone number) to `assets/Parth_Sharma_Resume.pdf` and add a download button in the hero or contact band.
- **Update case studies**: Edit the `CASE_STUDIES` array in `script.js` and matching card summaries in `index.html`.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
