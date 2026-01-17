# System Administration & Maintenance — Static Website

Preview locally: open `index.html` in a browser or run a simple HTTP server.

Local preview commands:

```powershell
cd "d:\academics\4.1\System admin\Assignment"
python -m http.server 8000
```

Open http://localhost:8000

Deployment options:

- GitHub Pages: push repository to GitHub and enable Pages from `gh-pages` branch or `main` branch root. The site root is `index.html`.
- Netlify: drag-and-drop the project folder to Netlify or connect the Git repo; set build command none and publish directory `/`.
- AWS S3: create a bucket, enable static website hosting, upload files, set public-read for objects, and configure the bucket index document as `index.html`.

Notes:

- Replace `images/favicon.ico` with a real icon.
- Add your FontAwesome kit key in the script tag or use CDN link.
