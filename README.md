# Citizens for Immigration Progress — ciprogress.org

One React Native (Expo) codebase that powers both:

- **The website** (React via `react-native-web`), deployed to GitHub Pages at https://ciprogress.org
- **The iOS / Android app**

## Editing the copy

All site text lives in [`src/content.ts`](src/content.ts). The layout is in [`App.tsx`](App.tsx).

## Run locally

```bash
npm install
npm run web       # website in your browser
npm run ios       # iOS simulator / Expo Go
npm run android   # Android emulator / Expo Go
```

## Checks

```bash
npm run lint
npm run typecheck
npm run build:web   # outputs the static site to dist/
```

## CI/CD (GitHub Actions)

| Workflow | When | What |
| --- | --- | --- |
| `CI` | every push and pull request | lint, typecheck, web build |
| `Deploy website` | push to `main` (or run manually) | builds the web export and publishes it to GitHub Pages |

The custom domain is set by `public/CNAME` (`ciprogress.org`), which is copied into every build.

### DNS (Porkbun)

| Type | Host | Answer |
| --- | --- | --- |
| A | (blank / @) | 185.199.108.153 |
| A | (blank / @) | 185.199.109.153 |
| A | (blank / @) | 185.199.110.153 |
| A | (blank / @) | 185.199.111.153 |
| CNAME | www | ciprogress.github.io |
