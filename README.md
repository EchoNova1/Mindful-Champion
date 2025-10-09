# Mindful-Champion
Static marketing and coaching experience for Mindful Champion.

## Preview

Open `index.html` directly in your browser or run a simple HTTP server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/index.html to browse the site.

## Share a public link

Because this project is a static site, you can host it for free using any static hosting provider. Two easy options are outlined below, along with a helper script that can push the repository to GitHub for you.

### Quick push helper

If you already created an empty repository on GitHub (for example `your-user/mindful-champion`), you can publish everything in one command:

```bash
scripts/publish_to_github.sh your-user/mindful-champion
```

The script will initialise git (if necessary), create/checkout the `main` branch, commit any changes, configure the `origin` remote, and push to GitHub over HTTPS. You will be prompted for your GitHub credentials if they are not cached. Pass a second argument to choose a different branch, e.g. `scripts/publish_to_github.sh your-user/mindful-champion gh-pages`.

After the push completes, open the repository on GitHub and enable Pages if you want a live URL.

### GitHub Pages

1. Commit the repository to GitHub.
2. In your repository settings, open **Pages** and choose the branch that contains `index.html` (typically `main`) with the `/ (root)` folder.
3. Save the settings—GitHub Pages will build automatically and provide a public URL such as `https://<your-user>.github.io/<repo-name>/`.

### Netlify Drop (no account required)

1. Visit https://app.netlify.com/drop and drag the entire project folder (or a zipped copy) into the page.
2. Netlify will upload the files and return a public `.netlify.app` URL that you can share immediately.
3. If you create a Netlify account you can customize the site name and manage future deployments.

Both options serve the existing `index.html` without any configuration—no framework build step is required.
