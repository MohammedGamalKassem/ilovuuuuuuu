# Valentine Site

Static site for GitHub Pages.

## What it does
- Shows “Will you be my Valentine?” with **Yes** and **No** buttons on a red background
- Displays `1.gif` above the question by default
- When you try to click **No**, it jumps to a random position and **Yes** grows
- Clicking **Yes** swaps the GIF to `2.gif`

## Deploy on GitHub Pages
1. Create a GitHub repo and push this folder to the `main` branch.
2. In GitHub: **Settings → Pages**
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push (or re-push) to `main`.

The workflow in `.github/workflows/deploy.yml` will publish the site.

## Local preview
Open `index.html` directly in your browser, or use VS Code “Live Server”.
