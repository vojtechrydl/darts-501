# 501 Šipky

Mobilní aplikace pro rychlé počítání skóre v šipkách (501 double-out).

## Lokální spuštění

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Vystavený obsah najdeš v `dist/`.

## Nasazení

### Vercel (doporučeno)

1. Pushni repo na GitHub
2. Jdi na [vercel.com](https://vercel.com) → New Project → Import z GitHubu
3. Vercel detekuje Vite automaticky, jen klikni Deploy
4. Hotovo, dostaneš `*.vercel.app` doménu

### Netlify

Stejně jako Vercel — propojit GitHub, build command `npm run build`, publish directory `dist`.

### GitHub Pages

Přidej do `vite.config.js` `base: '/jmeno-repa/'` a nasaď přes GitHub Actions.
