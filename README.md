# Junk En Poy — Website

Marketing site for Junk En Poy, hosted on GitHub Pages.

## Editing

The site is built from `src/`. `index.html`, `assets/app.js` and `assets/img/` are generated, so don't edit them by hand.

- `src/*.jsx`: the sections of the page
- `src/images/`: full-size originals (the build makes the WebP copies)
- `src/index.html`, `src/site.css`: page shell, meta tags, crawler text and styles

After a change, run `npm install` once, then `npm run build`, and commit the result.

# Fun Fact
`llms.txt` is a plain-text file you put at the root of your website (e.g. `<website>/llms.txt`).

It is a proposed standard that acts as a curated "cheat sheet" or map to guide AI models and agents to a website's most important and clean content. It's a simple, emerging convention just like `robots.txt`, but aimed at AI instead of search crawlers.