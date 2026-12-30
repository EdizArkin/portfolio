# Ediz Arkın Kobak: portfolio

Source of my personal site: machine learning projects, publications and experience.

Built with React, Vite and Tailwind CSS.

## Development

```bash
npm install
npm run dev       # local server
npm run lint
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Text, links and project data are in `src/constants/`. The build prerenders the page, so its content is readable without JavaScript. Set `SITE_URL` when building for a domain:

```bash
SITE_URL=https://example.com npm run build
```

This adds the canonical link, the sitemap and an absolute address for the preview image.

## The sky

The background shows the real sky over Samsun on 30 December 2026 from 20:30 local time, turning 60 times faster than in reality. The shooting stars are decoration. `scripts/sky.py` makes the data from the [HYG Database](https://github.com/astronexus/HYG-Database). `src/assets/sky.svg`, `src/assets/stars.json` and `public/og.jpg` are derived from that data and are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## License

[MIT](LICENSE), except for the sky images described above.
