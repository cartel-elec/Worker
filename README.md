# CARTEL Mult • Engineering Ltd — Website

Static website template configured with the **CARTEL Mult • Engineering Ltd** logo (`assets/logo.png`) and ready for **GitHub Pages** hosting.

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment workflow
├── assets/
│   └── logo.png                   # Extracted CARTEL Mult • Engineering Ltd logo
├── css/
│   └── styles.css                 # Responsive styling
├── js/
│   └── main.js                    # Navigation, year, and form behavior
├── index.html                     # Main landing page
└── README.md
```

## How to Host on GitHub Pages

1. **Create a new repository** on GitHub (for example, `cartel-engineering-website`).
2. **Extract this ZIP** and push all files to the repository's `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: CARTEL Mult Engineering Ltd website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**:
   - Go to your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, select **GitHub Actions** (the included `.github/workflows/deploy.yml` will automatically deploy on pushes to `main`), **or** choose **Deploy from a branch** → select `main` and `/ (root)`.

## Customizing Content & Contact Form

- Update company contact details (email, phone, address) in `index.html`.
- To receive live quote submissions on a static site, connect the `<form id="quoteForm">` in `index.html` / `js/main.js` to a form service such as [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
