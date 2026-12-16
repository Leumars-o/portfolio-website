# Samuel Okechukwu — Portfolio

Personal site for Samuel Okechukwu, AI Software Engineer. React + Vite, styled with Tailwind, animated with GSAP (ScrollTrigger, SplitText, Draggable, DrawSVG) and Lenis smooth scrolling.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests (vitest)
npm run lint
npm run build    # outputs to dist/
```

## Edit content

All copy lives in `src/content.js`: hero, about, services, tech, projects, experience, education, contact and socials. Empty values are hidden on the page:

- `site.cvUrl` — put the PDF in `public/` and set e.g. `'/samuel-okechukwu-cv.pdf'` to show the "Download CV" buttons.
- `socials` — an empty `url` hides that link everywhere (hero, contact, menu, footer).

Portraits are in `src/assets/personal/` (WebP, converted from the originals with `cwebp`).

## Contact form

Copy `.env.example` to `.env` and add EmailJS keys to send messages directly. Without the keys, the form validates and then opens the visitor's email app with the message pre-filled.

## Deploy (cPanel)

`.cpanel.yml` copies the committed `dist/` into `/home/polyavtq/samuelokechukwu.dev/` (the addon domain's document root). cPanel does not build the site, so before pushing:

```bash
npm run build
git add dist && git commit -m "Build"
```

Then in cPanel → Git Version Control → this repo → Pull or Deploy: **Update from Remote**, then **Deploy HEAD Commit**. Old hashed files in `assets/` are not removed by the deploy; they are harmless.

## Motion notes

- Everything respects `prefers-reduced-motion`: no preloader, no smooth scroll, no scroll animations.
- The custom cursor only mounts on mouse/trackpad devices.

## License

MIT — originally based on [shaqdeff/Portfolio-Template](https://github.com/shaqdeff/Portfolio-Template); see `MIT.md`.
