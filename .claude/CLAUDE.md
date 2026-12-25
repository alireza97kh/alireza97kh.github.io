# Portfolio site (alireza97kh.github.io)

Static site, published by GitHub Pages straight from the root of `main`. Pushing `main` publishes it.

## How to change it

- All words, facts and links live in `_src/content.mjs`. Page structure lives in `_src/templates.mjs`. Styles and script live in `assets/site.css` and `assets/site.js`.
- After any change in `_src/`, run `node _src/build.mjs`. It rewrites `index.html`, `work/*.html`, `tools/*.html`, `404.html`, `sitemap.xml` and `robots.txt`.
- Never edit the generated HTML by hand: the next build overwrites it.
- To add a project, add an entry to the `work` array in `_src/content.mjs` (copy an existing one), then build. To add a ZeroToGame tool, add an entry to `tools`.
- Images are kept in the site, never hot-linked: put stills in `assets/stills/` as 1280 by 720 JPEGs (or give the still its own `w` and `h`). Visitors who cannot reach YouTube must still see them.

## Design direction ("Field notes", agreed with the owner)

- Warm paper background, ink text, one gold accent. IBM Plex Serif for headlines, Plex Sans for reading, Plex Mono for figures and meta. Weights 400 and 500 only.
- Colour comes from gameplay stills and the lag-compensation figure, not from the chrome. The tick ruler is for section breaks only.
- Copy is plain and specific: no hype words, no exclamation marks, sentence case, no claim the owner has not confirmed.
- The personal name leads the brand. ZeroToGame is the label for the Unity tools and the YouTube channel.

## Notes

- `zerotogame-docs/` and `zerotogame-platform/` are separate git repos that sit in this folder and are ignored here.
- Preview locally with `python -m http.server 4173` and open `http://localhost:4173/`.
