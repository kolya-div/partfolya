# Atabek Shamshetovich — Portfolio

Static one-page portfolio site (HTML, CSS, JavaScript). No build step, no dependencies.

## Structure

```
index.html      page markup
style.css       styles (Graphite #242321, Bronze #92764F, Muted Gold #B9A17D)
script.js       projects data, project modal, photo carousel
assets/         logos and photos
favicon.svg, robots.txt, .nojekyll
```

## Edit content

- **Projects, order and texts:** `script.js` (`ventures` array, `order` line).
- **Contact links:** `index.html`, footer. Replace each `href="#"` (LinkedIn, WhatsApp, Gmail, Instagram).
- **Photos in the carousel:** `index.html`, `.carousel__frame`.

## Run locally

```
python -m http.server 8000
```

Open http://localhost:8000

## Deploy

Upload the folder as is to any static host.

- **GitHub Pages:** repo Settings > Pages > Deploy from branch > `main` / root.
- **Netlify / Vercel / Cloudflare Pages:** connect the repo, no build command, publish directory `/`.
- **Own server (nginx):** copy the files to the web root, e.g. `/var/www/shamshetovich.com`.
