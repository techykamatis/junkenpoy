# Junk En Poy — Website

Single self-contained marketing site for Junk En Poy. 

## Editing

`index.html` and `assets/site/` are generated, so don't edit them by hand. The source is `src/bundle.html`, a single file holding the site's scripts, photos and fonts.

```bash
python3 tools/bundle.py list                  # what's in the bundle
python3 tools/bundle.py get <uuid> file.jsx   # take a file out, edit it
python3 tools/bundle.py put <uuid> file.jsx   # put it back
python3 tools/build.py                        # rebuild the site (needs Pillow and node)
```

Commit the source and the generated files together.

# Fun Fact
`llms.txt` is a plain-text file you put at the root of your website (e.g. `<website>/llms.txt`).

It is a proposed standard that acts as a curated "cheat sheet" or map to guide AI models and agents to a website's most important and clean content. It's a simple, emerging convention just like `robots.txt`, but aimed at AI instead of search crawlers.