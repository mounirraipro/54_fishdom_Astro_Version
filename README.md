# Fishdom Astro Version

Standalone Astro website for fishdom.xyz.

## Game Source

- Main game: Eat a smaller fish on Playgama
- Embed URL: https://playgama.com/export/game/eat-a-smaller-fish?clid=p_eb5ee739-3023-44bb-875d-81fe60b91666
- Old reference repo: https://github.com/mounirraipro/54_Fishdom
- Old repo iframe was a non-Playgama provider and is not used.

## Commands

```bash
npm install
npm run build
npm run preview
```

## Notes

The site keeps the reusable Astro game-library routes:

- /
- /play/
- /games/
- /games/[slug]/
- /sitemap.xml
- /robots.txt

All iframe game sources in this build are Playgama URLs.
