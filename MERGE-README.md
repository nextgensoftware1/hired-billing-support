# HBS Website — final merged project

## Merge decisions
- The HBS merged project remains the base so its existing routes, API handlers, page content, SEO metadata, and compliance features are retained.
- The VS Code archive’s Navigation and Footer components/styles take priority. Shared navigation, footer, and shell CSS are consolidated into `app/globals.css`; the separate `app/vscode-shell.css` import/file has been removed.
- Homepage audience and service-card destinations now match the corresponding destinations in the VS Code archive and point to routes present in this project.
- The complete VS Code `public/` tree is merged into the main `public/` tree without deleting the main project’s additional assets.
- Video frames use a fixed 16:9 container and contain-fit rules so the full frame is visible rather than zoom-cropped.
- The `/videos` page and YouTube links remain available. Individual YouTube embeds are only added when their exact video IDs are verified; the source archives do not provide a complete verified list of IDs for every banner.

## Run
```bash
npm ci
npm run dev
```

## Validate
```bash
npm run typecheck
npm run build
```

Before production, resolve the existing compliance/legal TODO placeholders and configure the environment variables documented in `env.example`.
