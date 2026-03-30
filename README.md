# Museum Website

Static museum landing website created in a PM -> build -> QA workflow.

## Files
- `spec.md` — design/spec artifact
- `index.html` — single-page website
- `styles.css` — styling and responsive layout
- `script.js` — small interactions

## Run locally
From this folder:

```bash
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000`.

## Railway deployment
This repo can be deployed to Railway as a Dockerized static site.

### Files added for Railway
- `Dockerfile` — builds an Nginx container for the static site
- `nginx.conf` — serves the site and exposes `/health`
- `.dockerignore` — keeps deploy uploads minimal

