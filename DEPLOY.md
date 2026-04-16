# Deployment to GitHub Pages

## Prerequisites

1. Repository must be public
2. Git must be configured locally
3. Node.js and npm/yarn/pnpm installed

## Steps

### 1. Update package.json (if needed)

The `homepage` field should match your GitHub Pages URL:

```json
{
  "homepage": "https://YOUR_USERNAME.github.io/24hr-Story-Feature"
}
```

Or if using a custom domain:

```json
{
  "homepage": "https://yourdomain.com/24hr-Story-Feature"
}
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Build the project

```bash
npm run build
```

This creates a `dist` folder with optimized production build.

### 4. Deploy to GitHub Pages

#### Option A: Using GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Then push to main branch to trigger automatic deployment.

#### Option B: Manual Deployment

Install `gh-pages`:

```bash
npm install --save-dev gh-pages
```

Add to `package.json` scripts:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

Then run:

```bash
npm run deploy
```

### 5. Enable GitHub Pages

1. Go to your repository settings
2. Navigate to **Pages** section
3. Select `gh-pages` branch as source
4. Save

### 6. Verify Deployment

After deployment, your site should be available at:
- `https://YOUR_USERNAME.github.io/24hr-Story-Feature`

---

## Troubleshooting

- **Styles not loading?** Check that `vite.config.ts` has correct `base` path
- **Images not showing?** Ensure all asset paths are relative, not absolute
- **Build errors?** Run `npm run lint` and `npm run build` locally first

## Notes

- The site uses client-side storage (localStorage)
- No backend/database required
- Fully responsive for mobile devices
- Works offline after first load
