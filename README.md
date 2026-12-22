# Zen portfolio

Vite + React + Framer Motion.

    npm install
    npm run dev      # local dev server
    npm run build    # production build in dist/

Edit `src/data.js` for projects, skills, links. Set `email` there to show an email button; the WhatsApp number is set there too.
Deploy `dist/` to Vercel, Netlify or any static host.

## Launch notes

- `public/` ships `robots.txt`, `sitemap.xml`, `404.html`, `og-image.png`, `_headers` (Netlify) and `.htaccess` (Apache). `vercel.json` sets the same security headers on Vercel.
- Canonical/OG URLs assume `https://bijen-shrestha.com.np`. Change them in `index.html`, `public/robots.txt` and `public/sitemap.xml` if the domain differs.
- After deploying: submit the sitemap in Google Search Console, run PageSpeed Insights, test in Safari/Firefox/Edge, add uptime monitoring.
