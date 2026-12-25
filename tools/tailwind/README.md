# Tailwind build

These pages used the **Tailwind Play CDN** (`cdn.tailwindcss.com`), which Tailwind
explicitly says is **not for production** — it ships a ~400 KB in-browser compiler
that recompiles on every page load. They now link a small pre-compiled CSS file
instead (a few KB each), generated from each page's own markup.

## Files

Each `<page>/tw.css` (or `islamic/tw-*.css`, `calendar/tw-index.css`) is a generated
build. **Do not edit them by hand** — edit the Tailwind classes in the page, then
rebuild.

## Rebuild

```bash
cd tools/tailwind
npm install        # installs tailwindcss v3 locally (dev-only, git-ignored)
npm run build
```

The script scans each page for the utility classes it uses and emits only those,
replicating the old inline `tailwind.config` (custom colors, fonts, `darkMode:'class'`
for asetku, `preflight:false` for support/codevault).

## When you must rebuild

After adding or changing any Tailwind utility class in one of these pages:
`music-instruments`, `randomizer`, `notepad`, `calc`, `asetku`, `choropleth`,
`support`, `codevault`, `geocalc`, `islamic/{index,waktu-shalat,imsakiyah}`,
`calendar/index`. If you add classes built dynamically in JS (string concatenation
rather than full literal class names), add them to a `safelist` in `build.mjs`.
