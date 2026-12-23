# fjgtalampas.github.io

Personal site for Francis Jason Talampas, hosted on GitHub Pages. It is plain HTML, CSS and JavaScript with no build step.

| Page | Purpose |
| --- | --- |
| [`index.html`](index.html) | Link hub: apps, then professional profile, then social accounts |
| [`profile.html`](profile.html) | Professional profile: impact, experience, capabilities, credentials |
| [`apps/`](apps/) | Single-file apps: TropaTyme, PesoBryde, JettoLaggo, TiempoMano (published copies) |
| [`404.html`](404.html) | Not-found page served by GitHub Pages |

## Layout

```
index.html, profile.html, 404.html   pages
css/styles.css                       shared design tokens and profile styles (light, dark and print)
css/links.css                        link hub styles (also used by 404.html)
js/site.js                           shared behaviour: year, mobile menu, nav highlighting, print expansion
js/theme.js                          light by default; optional dark theme, remembered in the browser
fonts/                               self-hosted Inter (SIL OFL, see Inter-LICENSE.txt)
images/                              optimized portraits (WebP + JPEG) and the 1200x630 social card
images/icons/                        favicon.svg, apple-touch-icon.png
favicon.ico, robots.txt, sitemap.xml kept in the root, where browsers and crawlers look for them
```

## Colors

The light theme uses the apps' palette (warm neutrals and teal). The tokens are at the top of `css/styles.css`. The apps themselves are light only, so the dark theme stops at the portfolio pages.

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Publishing the apps

The files in `apps/` are copies of each app's `showcase/<name>.html`. The app repositories are private, cloned into `projects/` and ignored by this one, so GitHub Pages only serves what is in `apps/`. Don't edit the copies: change the app in its own repository, then copy it over, commit and push.

```sh
for app in tropatyme pesobryde jettolaggo tiempomano; do cp "projects/$app/showcase/$app.html" apps/; done
```

## Updating content

- **Years of experience** are computed in the browser from `data-years-since="2013-08"` on the stat in `profile.html`. The text inside is the no-JavaScript fallback; update it when the number changes.
- **Images:** keep the `-288/-432` (avatar) and `-400/-800` (profile) sizes, each as `.webp` and `.jpeg`. The social card is `images/og-image.jpeg` (1200x630).
- **New pages** need an entry in `sitemap.xml`.

## Checks

`.github/workflows/checks.yml` runs on every push, pull request and weekly:

- HTML validation with [html-validate](https://html-validate.org) (rules in `.htmlvalidate.json`)
- Link checking with [lychee](https://github.com/lycheeverse/lychee)
