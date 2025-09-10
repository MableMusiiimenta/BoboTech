# BoboTech Website

A modern, responsive marketing website for BoboTech — an AI and innovation company that builds software for organizations.

## Local Preview

Use any static server. Examples:

```bash
# Python 3
cd /home/bobo/BoboTech && python3 -m http.server 8080
# or using npx
npx serve -s /home/bobo/BoboTech -l 8080 --yes
```

Then open `http://localhost:8080`.

## Structure

- `index.html`: Homepage with hero, features, testimonials, and CTA
- `services.html`: Services overview
- `about.html`: About, mission, values, process
- `contact.html`: Contact form with client-side validation
- `assets/css/styles.css`: Global styles, responsive, dark mode support
- `assets/js/main.js`: Navigation, theme toggle, newsletter demo
- `assets/img/logo.svg`: Logo asset

## Customization

- Update copy in HTML files
- Adjust theme colors in `assets/css/styles.css` under `:root`
- Replace `assets/img/logo.svg` with your brand if desired

## Deployment

Any static hosting works (GitHub Pages, Netlify, Vercel, Cloudflare Pages). For Apache/Nginx, serve the folder root.

## License

Proprietary © BoboTech
